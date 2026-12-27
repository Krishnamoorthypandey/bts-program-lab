import { describe, expect, it } from 'vitest';
import { DRILLS } from '../src/content/drills';
import { GLOSSARY, STANDARDS, TEMPLATES } from '../src/content/library';
import { MODULES, STAGES } from '../src/content/modules';
import { PLAN } from '../src/content/plan';
import { RULES } from '../src/content/rules';
import { CONTRACT, START, STEPS, echoesOf, finalReport, replay } from '../src/content/simulator';
import { TOOLS } from '../src/pages/Tools';

const unique = (list: string[]): void => expect(new Set(list).size).toBe(list.length);
const ROUTES = new Set([
  ...MODULES.map((m) => `/learn/${m.id}`),
  ...TOOLS.map((t) => `/tools/${t.id}`),
  ...TEMPLATES.map((t) => `/templates/${t.id}`),
  ...DRILLS.map((d) => `/practice/${d.id}`),
  '/practice/simulator',
  '/practice/talk',
  '/reference/glossary',
  '/reference/standards',
  '/reference/rules',
  '/plan',
]);

describe('lessons', () => {
  it('has 20 complete lessons in known stages', () => {
    expect(MODULES).toHaveLength(20);
    unique(MODULES.map((m) => m.id));
    for (const m of MODULES) {
      expect(STAGES.map((s) => s.id)).toContain(m.stage);
      expect(m.blocks.length, m.id).toBeGreaterThan(15);
      expect(m.quiz.length, m.id).toBeGreaterThanOrEqual(3);
      const heads = m.blocks.flatMap((b) => (b.type === 'h2' ? [b.text] : []));
      unique(heads);
    }
  });
  it('has exactly one right answer and an explanation for each question', () => {
    for (const m of MODULES)
      for (const q of m.quiz) {
        expect(
          q.options.filter((o) => o.correct),
          `${m.id}: ${q.q}`,
        ).toHaveLength(1);
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.why.length).toBeGreaterThan(10);
      }
  });
  it('does not put the right answer always in the same place', () => {
    const places = MODULES.flatMap((m) => m.quiz.map((q) => q.options.findIndex((o) => o.correct)));
    for (const p of [0, 1, 2]) expect(places.filter((x) => x === p).length / places.length).toBeLessThan(0.6);
  });
  it('has no broken internal link and no unread markup', () => {
    const all = JSON.stringify([MODULES, TEMPLATES]);
    const links = [...all.matchAll(/\]\(#(\/[^)]+)\)/g)].map((x) => x[1] ?? '');
    expect(links.length).toBeGreaterThan(10);
    for (const l of [...links, ...PLAN.flatMap((w) => w.tasks.flatMap((t) => t.to ?? []))])
      expect(ROUTES, l).toContain(l);
    for (const f of MODULES.flatMap((m) => m.blocks).filter((b) => b.type === 'figure'))
      expect(['v-model', 'reviews', 'change', 'evm']).toContain(f.name);
    for (const b of MODULES.flatMap((m) => m.blocks))
      if (b.type === 'p') expect(b.text).not.toMatch(/^[|>#+?=-]/);
  });
  it('has tables with equal columns', () => {
    for (const x of [...MODULES, ...TEMPLATES])
      for (const b of x.blocks)
        if (b.type === 'table')
          for (const r of b.rows) expect(r.length, `${x.id}: ${r.join('|')}`).toBe(b.head.length);
  });
});

describe('library', () => {
  it('has unique, complete entries', () => {
    unique(TEMPLATES.map((t) => t.id));
    unique(GLOSSARY.map((g) => g.term));
    unique(STANDARDS.map((s) => s.code));
    unique(PLAN.flatMap((w) => w.tasks.map((t) => t.id)));
    expect(TEMPLATES).toHaveLength(22);
    for (const g of GLOSSARY) expect(g.text, g.term).not.toBe('');
    for (const s of STANDARDS) expect(s.text, s.code).not.toBe('');
    for (const r of RULES) expect(Boolean(r.link), r.topic).toBe(r.sure !== 'Verify in your contract');
  });
  it('has drill answers that can be chosen', () => {
    for (const d of DRILLS) for (const x of d.items) expect(d.options, x.text).toContain(x.answer);
  });
});

describe('simulator', () => {
  const best = STEPS.map((s) => s.choices.findIndex((c) => c.best));
  const damage = (i: number, c: number): number => {
    const e = STEPS[i]?.choices[c]?.effect;
    return e ? e.days + e.cost * 1.5 - e.quality - e.trust : 0;
  };
  const worst = STEPS.map((s, i) =>
    s.choices.map((_, c) => c).reduce((a, b) => (damage(i, b) > damage(i, a) ? b : a), 0),
  );

  it('has three choices and one best choice in each step', () => {
    unique(STEPS.map((s) => s.id));
    for (const s of STEPS) {
      expect(s.choices).toHaveLength(3);
      expect(s.choices.filter((c) => c.best)).toHaveLength(1);
    }
  });
  it('rewards good decisions and punishes bad ones', () => {
    const good = finalReport(replay(best));
    const bad = finalReport(replay(worst));
    expect(good.grade).toBe('Excellent');
    expect(good.lateDays).toBe(0);
    expect(bad.grade).toBe('Failed');
  });
  it('gives the middle grades too', () => {
    const grades = new Set<string>();
    for (let wrong = 0; wrong <= STEPS.length; wrong++)
      grades.add(finalReport(replay(best.map((b, i) => (i < wrong ? (b + 1) % 3 : b)))).grade);
    for (let wrong = 0; wrong < STEPS.length; wrong++)
      grades.add(finalReport(replay(best.map((b, i) => (i % 5 === wrong % 5 ? (b + 1) % 3 : b)))).grade);
    expect([...grades].sort()).toEqual(['Difficult', 'Excellent', 'Failed', 'Good']);
  });
  it('is better with the best choice in every single step', () => {
    const value = (picks: number[]): number => {
      const s = replay(picks);
      return finalReport(s).profit - s.days + s.quality + s.trust;
    };
    STEPS.forEach((s, i) =>
      s.choices.forEach((c, j) => {
        if (!c.best)
          expect(value(best.map((b, k) => (k === i ? j : b))), `${s.id} ${j}`).toBeLessThan(value(best));
      }),
    );
  });
  it('brings every early mistake back that promises to come back', () => {
    const echoed = new Set(STEPS.flatMap((s) => (s.echoes ?? []).map((x) => x.flag)));
    for (const flag of [
      'emiOpen',
      'emiAssumed',
      'noBaseline',
      'partsLate',
      'hiddenMass',
      'latentFault',
    ] as const)
      expect(echoed).toContain(flag);
    const emi = STEPS.find((s) => s.id === 'emi');
    expect(emi && echoesOf(emi, { ...START, flags: ['emiOpen'] })).toHaveLength(1);
    expect(CONTRACT.buffer).toBeGreaterThan(replay(best).days);
  });
});
