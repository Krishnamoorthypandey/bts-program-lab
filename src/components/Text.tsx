import { Link } from 'react-router-dom';
import { inline, type Block } from '../lib/markdown';
import { Figure } from './Figures';

export function Rich({ text }: { text: string }) {
  return inline(text).map((part, i) => {
    if (part.kind === 'bold') return <strong key={i}>{part.text}</strong>;
    if (part.kind === 'code') return <code key={i}>{part.text}</code>;
    if (part.kind === 'link')
      return (
        <Link key={i} to={part.to.replace(/^#/, '')}>
          {part.text}
        </Link>
      );
    return part.text;
  });
}

const TONE: Record<string, string> = {
  'Watch out': 'warn',
  Example: 'example',
  'Say it': 'say',
  'Do it': 'do',
};

function OneBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2>
          <Rich text={block.text} />
        </h2>
      );
    case 'h3':
      return (
        <h3>
          <Rich text={block.text} />
        </h3>
      );
    case 'p':
      return (
        <p>
          <Rich text={block.text} />
        </p>
      );
    case 'ul':
    case 'ol': {
      const items = block.items.map((x, i) => (
        <li key={i}>
          <Rich text={x} />
        </li>
      ));
      return block.type === 'ul' ? <ul>{items}</ul> : <ol>{items}</ol>;
    }
    case 'table':
      return (
        <div className="scroll" tabIndex={0} role="region" aria-label="Table, scrolls sideways">
          <table>
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col">
                    <Rich text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'note':
      return (
        <aside className={`note ${TONE[block.label] ?? 'tip'}`}>
          <b>{block.label}</b>
          <p>
            <Rich text={block.text} />
          </p>
        </aside>
      );
    case 'figure':
      return <Figure name={block.name} />;
  }
}

export const Blocks = ({ blocks }: { blocks: Block[] }) =>
  blocks.map((b, i) => <OneBlock key={i} block={b} />);
