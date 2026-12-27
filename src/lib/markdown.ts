/** A small Markdown dialect: enough for lessons and templates, and safe because it never emits raw HTML. */

export type Block =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'note'; label: string; text: string }
  | { type: 'figure'; name: string };

export interface Question {
  q: string;
  options: { text: string; correct: boolean }[];
  why: string;
}

const cells = (line: string): string[] =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

export function parse(source: string): Block[] {
  const out: Block[] = [];
  const lines = source.replace(/\r/g, '').split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i] ?? '';
    const grab = (test: RegExp): string[] => {
      const found: string[] = [];
      while (i < lines.length && test.test(lines[i] ?? '')) found.push(lines[i++] ?? '');
      return found;
    };
    if (!line.trim()) i++;
    else if (line.startsWith('### ')) out.push({ type: 'h3', text: (lines[i++] ?? '').slice(4) });
    else if (line.startsWith('## ')) out.push({ type: 'h2', text: (lines[i++] ?? '').slice(3) });
    else if (/^\[\[.+\]\]$/.test(line)) {
      out.push({ type: 'figure', name: line.slice(2, -2) });
      i++;
    } else if (line.startsWith('- ')) out.push({ type: 'ul', items: grab(/^- /).map((l) => l.slice(2)) });
    else if (/^\d+\. /.test(line))
      out.push({ type: 'ol', items: grab(/^\d+\. /).map((l) => l.replace(/^\d+\. /, '')) });
    else if (line.startsWith('|')) {
      const [head, , ...rows] = grab(/^\|/).map(cells);
      out.push({ type: 'table', head: head ?? [], rows });
    } else if (line.startsWith('> ')) {
      const text = grab(/^> /)
        .map((l) => l.slice(2))
        .join(' ');
      const at = text.indexOf(': ');
      out.push({ type: 'note', label: text.slice(0, at), text: text.slice(at + 2) });
    } else {
      const text = [lines[i++] ?? '', ...grab(/^(?!#|- |\||> |\d+\. |\[\[)\S/)];
      out.push({ type: 'p', text: text.join(' ') });
    }
  }
  return out;
}

/** Splits a lesson into its text and its quiz (the part after "## Quiz"). */
export function parseLesson(source: string): { blocks: Block[]; quiz: Question[] } {
  const [body = '', quizText = ''] = source.split(/^## Quiz\s*$/m);
  const quiz: Question[] = [];
  for (const raw of quizText.split('\n')) {
    const line = raw.trim();
    const last = quiz.at(-1);
    if (line.startsWith('? ')) quiz.push({ q: line.slice(2), options: [], why: '' });
    else if (last && /^[+-] /.test(line))
      last.options.push({ text: line.slice(2), correct: line.startsWith('+') });
    else if (last && line.startsWith('= ')) last.why = line.slice(2);
  }
  return { blocks: parse(body), quiz };
}

export type Inline =
  { kind: 'text' | 'bold' | 'code'; text: string } | { kind: 'link'; text: string; to: string };
export function inline(text: string): Inline[] {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((part): Inline => {
      if (part.startsWith('**')) return { kind: 'bold', text: part.slice(2, -2) };
      if (part.startsWith('`')) return { kind: 'code', text: part.slice(1, -1) };
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      return link ? { kind: 'link', text: link[1] ?? '', to: link[2] ?? '' } : { kind: 'text', text: part };
    });
}
export const plain = (text: string): string =>
  inline(text)
    .map((i) => i.text)
    .join('');

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s: string): string =>
  inline(s)
    .map((i) => (i.kind === 'bold' ? `<b>${esc(i.text)}</b>` : esc(i.text)))
    .join('');

/** HTML that Word opens as a normal document. */
export function toWordHtml(title: string, blocks: Block[]): string {
  const body = blocks.map((b) => {
    switch (b.type) {
      case 'h2':
      case 'h3':
      case 'p':
        return `<${b.type}>${rich(b.text)}</${b.type}>`;
      case 'ul':
      case 'ol':
        return `<${b.type}>${b.items.map((x) => `<li>${rich(x)}</li>`).join('')}</${b.type}>`;
      case 'table': {
        const row = (tag: string, r: string[]): string =>
          `<tr>${r.map((c) => `<${tag}>${rich(c) || '&nbsp;'}</${tag}>`).join('')}</tr>`;
        return `<table>${row('th', b.head)}${b.rows.map((r) => row('td', r)).join('')}</table><p></p>`;
      }
      case 'note':
        return `<p><b>${esc(b.label)}:</b> ${rich(b.text)}</p>`;
      case 'figure':
        return '';
    }
  });
  const css =
    'body{font:11pt Calibri,sans-serif}h1{font-size:18pt}h2{font-size:14pt}h3{font-size:12pt}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:4pt;text-align:left;vertical-align:top}th{background:#e6edf2}';
  return `<html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body><h1>${esc(title)}</h1>${body.join('')}</body></html>`;
}

/** The biggest table of a document as CSV, for Excel. */
export function toCsv(rows: string[][]): string {
  const cell = (c: string): string => {
    // A leading = + - @ would run as a formula in Excel.
    const safe = /^[=+@]|^-(?!\d)/.test(c) ? `'${c}` : c;
    return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  return '\ufeff' + rows.map((r) => r.map((c) => cell(plain(c))).join(',')).join('\r\n');
}
