import type { Column, Row } from '../content/toolSamples';
import { toCsv } from '../lib/markdown';
import { download, update, useStore } from '../store';

/** Table rows saved in the browser. Shows the sample until the user changes something. */
export function useRows(id: string, sample: Row[]): Row[] {
  return useStore().tables[id] ?? sample;
}
const save = (id: string, rows: Row[]): void => update((s) => ({ tables: { ...s.tables, [id]: rows } }));

interface Props {
  id: string;
  columns: Column[];
  sample: Row[];
  /** Extra read-only cells for each row. */
  extra?: { label: string; cell: (row: Row, index: number) => React.ReactNode }[];
  rowName: string;
}

export function EditTable({ id, columns, sample, extra = [], rowName }: Props) {
  const rows = useRows(id, sample);
  const blank = (): Row => Object.fromEntries(columns.map((c) => [c.key, c.options?.[0] ?? '']));
  const set = (i: number, key: string, value: string): void =>
    save(
      id,
      rows.map((r, j) => (i === j ? { ...r, [key]: value } : r)),
    );
  return (
    <>
      <table className="edit">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col">
                {c.label}
              </th>
            ))}
            {extra.map((x) => (
              <th key={x.label} scope="col">
                {x.label}
              </th>
            ))}
            <th>
              <span className="sr">Delete</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {columns.map((c) => {
                const props = {
                  value: r[c.key] ?? '',
                  'aria-label': `${c.label}, ${rowName} ${i + 1}`,
                  onChange: (
                    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
                  ) => set(i, c.key, e.target.value),
                };
                return (
                  <td
                    key={c.key}
                    data-label={c.label}
                    className={c.wide ? 'wide' : c.key === 'id' ? 'number' : (c.type ?? 'short')}
                  >
                    {c.type === 'select' ? (
                      <select {...props}>
                        {c.options?.map((o) => (
                          <option key={o} value={o}>
                            {o || '–'}
                          </option>
                        ))}
                      </select>
                    ) : c.wide ? (
                      <textarea rows={2} {...props} />
                    ) : (
                      <input
                        type={c.type === 'date' ? 'date' : 'text'}
                        inputMode={c.type === 'number' ? 'decimal' : undefined}
                        {...props}
                      />
                    )}
                  </td>
                );
              })}
              {extra.map((x) => (
                <td key={x.label} data-label={x.label} className="out">
                  {x.cell(r, i)}
                </td>
              ))}
              <td className="del">
                <button
                  className="quiet"
                  aria-label={`Delete ${rowName} ${i + 1}`}
                  onClick={() =>
                    save(
                      id,
                      rows.filter((_, j) => j !== i),
                    )
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="buttons">
        <button onClick={() => save(id, [...rows, blank()])}>Add {rowName}</button>
        <button
          onClick={() =>
            download(
              `${id}.csv`,
              'text/csv',
              toCsv([columns.map((c) => c.label), ...rows.map((r) => columns.map((c) => r[c.key] ?? ''))]),
            )
          }
        >
          Download for Excel
        </button>
        <button
          className="quiet"
          onClick={() => {
            if (window.confirm('Delete all rows of this table? The example is removed too.')) save(id, []);
          }}
        >
          Empty the table
        </button>
        <button
          className="quiet"
          onClick={() => {
            if (window.confirm('Replace your rows with the example?')) save(id, sample);
          }}
        >
          Show the example again
        </button>
      </div>
    </>
  );
}

/** Reads "1,5" and "1.5" and ignores anything that is not a number. */
export const num = (text: string | undefined): number => {
  const n = Number((text ?? '').replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
};
