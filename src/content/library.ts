import { parse, type Block } from '../lib/markdown';
import glossaryText from './glossary.txt?raw';
import standardsText from './standards.txt?raw';
import templateText from './templates.md?raw';

const lines = (text: string): string[][] =>
  text
    .trim()
    .split('\n')
    .map((l) => l.split('|').map((c) => c.trim()));

export const GLOSSARY = lines(glossaryText).map(([term = '', text = '']) => ({ term, text }));
export const STANDARDS = lines(standardsText).map(([code = '', title = '', area = '', text = '']) => ({
  code,
  title,
  area,
  text,
}));

export interface Template {
  id: string;
  title: string;
  stage: string;
  summary: string;
  blocks: Block[];
}
export const TEMPLATES: Template[] = templateText
  .split(/^=== /m)
  .slice(1)
  .map((part) => {
    const [head = '', ...body] = part.split('\n');
    const [id = '', title = '', stage = '', summary = ''] = head.split('|').map((c) => c.trim());
    return { id, title, stage, summary, blocks: parse(body.join('\n')) };
  });
