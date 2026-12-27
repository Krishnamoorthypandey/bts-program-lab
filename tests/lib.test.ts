import { describe, expect, it } from 'vitest';
import { budget, criticalPath, evm, liquidatedDamages, riskLevel, seriesReliability } from '../src/lib/calc';
import { inline, parse, parseLesson, toCsv, toWordHtml } from '../src/lib/markdown';
import { TASK_SAMPLE } from '../src/content/toolSamples';
import { EMPTY, readState } from '../src/store';

describe('calculations', () => {
  it('counts a started week as a full week of LD and stops at the maximum', () => {
    const base = { value: 80, ratePerWeek: 0.5, capPercent: 10 };
    expect(liquidatedDamages({ ...base, delayDays: 31 })).toMatchObject({ weeks: 5, amount: 2 });
    expect(liquidatedDamages({ ...base, delayDays: 0 }).amount).toBe(0);
    expect(liquidatedDamages({ ...base, delayDays: 900 }).amount).toBe(8);
  });
  it('calculates earned value', () => {
    const r = evm({ bac: 200, pv: 100, ev: 80, ac: 95 });
    expect(r.spi).toBeCloseTo(0.8);
    expect(r.cpi).toBeCloseTo(0.842, 3);
    expect(r.eac).toBeCloseTo(237.5);
    expect(evm({ bac: 0, pv: 0, ev: 0, ac: 0 }).cpi).toBeNull();
  });
  it('finds the critical path and the slack', () => {
    const r = criticalPath([
      { id: 'A', name: '', days: 5, preds: [] },
      { id: 'B', name: '', days: 10, preds: ['A'] },
      { id: 'C', name: '', days: 4, preds: ['A'] },
      { id: 'D', name: '', days: 1, preds: ['B', 'C'] },
    ]);
    if (!r.ok) throw new Error(r.error);
    expect(r.duration).toBe(16);
    expect(r.tasks.filter((t) => t.critical).map((t) => t.id)).toEqual(['A', 'B', 'D']);
    expect(r.tasks.find((t) => t.id === 'C')?.slack).toBe(6);
  });
  it('explains loops and unknown predecessors instead of hanging', () => {
    expect(criticalPath([{ id: 'A', name: '', days: 1, preds: ['B'] }]).ok).toBe(false);
    expect(
      criticalPath([
        { id: 'A', name: '', days: 1, preds: ['B'] },
        { id: 'B', name: '', days: 1, preds: ['A'] },
      ]).ok,
    ).toBe(false);
  });
  it('has a sample schedule that fits into 18 months', () => {
    const r = criticalPath(
      TASK_SAMPLE.map((t) => ({
        id: t.id ?? '',
        name: '',
        days: Number(t.days),
        preds: (t.preds ?? '').split(/[,\s]+/).filter(Boolean),
      })),
    );
    if (!r.ok) throw new Error(r.error);
    expect(r.duration).toBeLessThan(547);
  });
  it('adds budgets, failure rates and risk classes', () => {
    const b = budget([{ value: 2, contingency: 10 }], 2.5);
    expect(b.predicted).toBeCloseTo(2.2);
    expect(b.margin).toBeCloseTo(13.64, 1);
    const r = seriesReliability([{ qty: 2, fit: 500 }], 1000);
    expect(r.mtbf).toBeCloseTo(1_000_000);
    expect(r.reliability).toBeCloseTo(0.999);
    expect([riskLevel(5, 3), riskLevel(4, 2), riskLevel(1, 5)]).toEqual(['High', 'Medium', 'Low']);
  });
});

describe('text format', () => {
  it('parses all blocks and never loops on odd lines', () => {
    const blocks = parse(
      '## A\ntext\n\n- one\n- two\n\n| a | b |\n| --- | --- |\n| 1 | 2 |\n\n> Tip: hello\n\n[[evm]]\n|broken\n>x',
    );
    expect(blocks.map((b) => b.type).slice(0, 6)).toEqual(['h2', 'p', 'ul', 'table', 'note', 'figure']);
  });
  it('reads inline marks and quiz questions', () => {
    expect(inline('a **b** [c](#/d)').map((p) => p.kind)).toContain('link');
    const { quiz } = parseLesson('## A\nx\n\n## Quiz\n? Q\n+ yes\n- no\n= because');
    expect(quiz).toEqual([
      {
        q: 'Q',
        options: [
          { text: 'yes', correct: true },
          { text: 'no', correct: false },
        ],
        why: 'because',
      },
    ]);
  });
  it('escapes HTML for Word and formulas for Excel', () => {
    expect(toWordHtml('<x>', parse('a <b> & c'))).toContain('a &lt;b&gt; &amp; c');
    expect(toCsv([['=1+1', 'a"b']])).toContain("'=1+1,");
    expect(toCsv([['a"b']])).toContain('a""b');
  });
});

describe('backup file', () => {
  it('accepts its own data and refuses everything else', () => {
    expect(readState(JSON.parse(JSON.stringify(EMPTY)))).toEqual(EMPTY);
    for (const bad of [
      null,
      [],
      {},
      { version: 2 },
      { version: 1, done: 'x' },
      { version: 1, tables: { a: [{ b: 1 }] } },
      { version: 1, theme: 'pink' },
    ])
      expect(readState(bad)).toBeNull();
  });
});
