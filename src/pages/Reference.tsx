import { useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { Blocks } from '../components/Text';
import { Page } from '../components/ui';
import { DRILLS } from '../content/drills';
import { GLOSSARY, STANDARDS, TEMPLATES } from '../content/library';
import { MODULES } from '../content/modules';
import { PLAN } from '../content/plan';
import { CHECKED_ON, RULES } from '../content/rules';
import { TALKS } from '../content/talk';
import { plain, toCsv, toWordHtml, type Block } from '../lib/markdown';
import { download, toggle, update, useStore } from '../store';
import { TOOLS } from './Tools';

export function Templates() {
  const stages = [...new Set(TEMPLATES.map((t) => t.stage))];
  return (
    <Page
      title="Templates"
      intro="Twenty-two working documents. Download them for Word, fill them in, and adapt them to your company."
    >
      {stages.map((s) => (
        <section key={s}>
          <h2>{s}</h2>
          <ul className="rows">
            {TEMPLATES.filter((t) => t.stage === s).map((t) => (
              <li key={t.id}>
                <Link to={`/templates/${t.id}`}>
                  <span>
                    <b>{t.title}</b>
                    <small>{t.summary}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}

export function TemplatePage() {
  const { id } = useParams();
  const t = TEMPLATES.find((x) => x.id === id);
  if (!t) return <Navigate to="/templates" replace />;
  const tables = t.blocks.filter((b): b is Extract<Block, { type: 'table' }> => b.type === 'table');
  const biggest = tables.sort((a, b) => b.head.length - a.head.length)[0];
  return (
    <Page title={t.title} intro={t.summary} back={['All templates', '/templates']}>
      <div className="buttons">
        <button
          className="primary"
          onClick={() => download(`${t.id}.doc`, 'application/msword', toWordHtml(t.title, t.blocks))}
        >
          Download for Word
        </button>
        {biggest ? (
          <button onClick={() => download(`${t.id}.csv`, 'text/csv', toCsv([biggest.head, ...biggest.rows]))}>
            Download table for Excel
          </button>
        ) : null}
        <button onClick={() => window.print()}>Print</button>
      </div>
      <article className="sheet">
        <Blocks blocks={t.blocks} />
      </article>
    </Page>
  );
}

export const Reference = () => (
  <Page title="Reference" intro="Look up a word, a standard, or the source of a rule.">
    <ul className="rows">
      {(
        [
          ['glossary', 'Glossary', `${GLOSSARY.length} terms and abbreviations in simple words`],
          [
            'standards',
            'Standards',
            `${STANDARDS.length} standards and rules: what they are for and when you need them`,
          ],
          [
            'rules',
            'Rules and sources',
            `What was checked on ${CHECKED_ON}, how sure it is, and where to read the original`,
          ],
        ] as const
      ).map(([to, title, text]) => (
        <li key={to}>
          <Link to={`/reference/${to}`}>
            <span>
              <b>{title}</b>
              <small>{text}</small>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </Page>
);

const Filter = ({ value, set, label }: { value: string; set: (v: string) => void; label: string }) => (
  <label className="field filter">
    <span>{label}</span>
    <input type="search" value={value} onChange={(e) => set(e.target.value)} />
  </label>
);
const has = (q: string, ...texts: string[]): boolean =>
  texts.some((t) => t.toLowerCase().includes(q.trim().toLowerCase()));

export function Glossary() {
  const [q, setQ] = useState('');
  const found = GLOSSARY.filter((g) => has(q, g.term, g.text));
  return (
    <Page title="Glossary" back={['Reference', '/reference']}>
      <Filter value={q} set={setQ} label="Find a term" />
      <dl className="glossary">
        {found.map((g) => (
          <div key={g.term}>
            <dt>{g.term}</dt>
            <dd>{g.text}</dd>
          </div>
        ))}
      </dl>
      {found.length ? null : <p>No term contains “{q}”. Try a shorter word.</p>}
    </Page>
  );
}

export function Standards() {
  const [q, setQ] = useState('');
  const found = STANDARDS.filter((s) => has(q, s.code, s.title, s.area, s.text));
  return (
    <Page
      title="Standards"
      intro={
        <>
          The contract decides which revision applies. Buy or request the original text before you design.
          Status of new revisions: see <Link to="/reference/rules">rules and sources</Link>.
        </>
      }
      back={['Reference', '/reference']}
    >
      <Filter value={q} set={setQ} label="Find a standard, for example EMI or solder" />
      <dl className="glossary">
        {found.map((s) => (
          <div key={s.code}>
            <dt>{s.code}</dt>
            <dd>
              <b>{s.title}.</b> {s.text}. <span className="muted">{s.area}</span>
            </dd>
          </div>
        ))}
      </dl>
      {found.length ? null : <p>No standard contains “{q}”. Try a shorter word.</p>}
    </Page>
  );
}

export const Rules = () => (
  <Page
    title="Rules and sources"
    intro={`Checked on ${CHECKED_ON}. Procurement and airworthiness rules change. Always use your signed contract and the current official document.`}
    back={['Reference', '/reference']}
  >
    <ul className="rules">
      {RULES.map((r) => (
        <li key={r.topic}>
          <h2>{r.topic}</h2>
          <p>{r.text}</p>
          <p>
            <span
              className={`tag ${r.sure === 'Official source' ? 'low' : r.sure.startsWith('Press') ? 'medium' : 'high'}`}
            >
              {r.sure}
            </span>{' '}
            {r.link ? (
              <a href={r.link.href} target="_blank" rel="noreferrer">
                {r.link.label}
              </a>
            ) : null}
          </p>
        </li>
      ))}
    </ul>
  </Page>
);

export function Plan() {
  const { plan } = useStore();
  const total = PLAN.reduce((n, w) => n + w.tasks.length, 0);
  return (
    <Page
      title="Your first 12 weeks"
      intro={`About three hours of study each week, and one real task in your project. ${plan.length} of ${total} done.`}
    >
      <ol className="weeks">
        {PLAN.map((w) => (
          <li key={w.week}>
            <h2>
              Week {w.week}: {w.title}
            </h2>
            {w.tasks.map((t) => (
              <div key={t.id} className="check">
                <label>
                  <input
                    type="checkbox"
                    checked={plan.includes(t.id)}
                    onChange={() => update((s) => ({ plan: toggle(s.plan, t.id) }))}
                  />
                  <span>{t.text}</span>
                </label>
                {t.to ? (
                  <Link to={t.to} aria-label={`Open: ${t.text}`}>
                    Open
                  </Link>
                ) : null}
              </div>
            ))}
          </li>
        ))}
      </ol>
    </Page>
  );
}

const textOf = (blocks: Block[]): string =>
  blocks
    .map((b) =>
      'text' in b
        ? b.text
        : 'items' in b
          ? b.items.join(' ')
          : b.type === 'table'
            ? [b.head, ...b.rows].flat().join(' ')
            : '',
    )
    .map(plain)
    .join(' ');
const INDEX: { kind: string; title: string; to: string; text: string }[] = [
  ...MODULES.map((m) => ({
    kind: 'Lesson',
    title: m.title,
    to: `/learn/${m.id}`,
    text: `${m.summary} ${textOf(m.blocks)}`,
  })),
  ...TOOLS.map((t) => ({ kind: 'Tool', title: t.title, to: `/tools/${t.id}`, text: t.text })),
  ...TEMPLATES.map((t) => ({
    kind: 'Template',
    title: t.title,
    to: `/templates/${t.id}`,
    text: `${t.summary} ${textOf(t.blocks)}`,
  })),
  ...DRILLS.map((d) => ({ kind: 'Drill', title: d.title, to: `/practice/${d.id}`, text: d.intro })),
  ...GLOSSARY.map((g) => ({ kind: 'Term', title: g.term, to: '/reference/glossary', text: g.text })),
  ...STANDARDS.map((s) => ({
    kind: 'Standard',
    title: s.code,
    to: '/reference/standards',
    text: `${s.title}. ${s.text}`,
  })),
  ...TALKS.map((t) => ({ kind: 'Conversation', title: t.q, to: '/practice/talk', text: t.say })),
];

export function Search() {
  const q = (useSearchParams()[0].get('q') ?? '').trim();
  const needle = q.toLowerCase();
  const found = needle
    ? INDEX.flatMap((x) => {
        const title = x.title.toLowerCase();
        const at = x.text.toLowerCase().indexOf(needle);
        const score = title === needle ? 3 : title.includes(needle) ? 2 : at >= 0 ? 1 : 0;
        const from = Math.max(0, at - 50);
        const snippet = `${from ? '…' : ''}${x.text.slice(from, from + 150)}${x.text.length > from + 150 ? '…' : ''}`;
        return score ? [{ ...x, score, snippet }] : [];
      })
        .sort((a, b) => b.score - a.score)
        .slice(0, 40)
    : [];
  return (
    <Page title={q ? `Results for “${q}”` : 'Search'}>
      {found.length ? (
        <ul className="rows">
          {found.map((x) => (
            <li key={x.kind + x.title}>
              <Link to={x.to}>
                <span>
                  <b>{x.title}</b>
                  <small>{x.snippet}</small>
                </span>
                <span className="end">{x.kind}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          {q
            ? 'Nothing found. Try one word, for example “waiver”, “EMI” or “guarantee”.'
            : 'Type a word in the search field.'}
        </p>
      )}
    </Page>
  );
}
