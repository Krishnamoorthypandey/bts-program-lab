/** Project calculations. No UI in here, so every formula is unit-tested. */

export interface EvmInput {
  bac: number;
  pv: number;
  ev: number;
  ac: number;
}
export interface EvmResult {
  cv: number;
  sv: number;
  cpi: number | null;
  spi: number | null;
  eac: number | null;
  vac: number | null;
  tcpi: number | null;
}
const ratio = (a: number, b: number): number | null => (b === 0 ? null : a / b);

export function evm({ bac, pv, ev, ac }: EvmInput): EvmResult {
  const cpi = ratio(ev, ac);
  const eac = cpi ? bac / cpi : null;
  return {
    cv: ev - ac,
    sv: ev - pv,
    cpi,
    spi: ratio(ev, pv),
    eac,
    vac: eac === null ? null : bac - eac,
    tcpi: bac - ac > 0 ? (bac - ev) / (bac - ac) : null,
  };
}

export interface LdInput {
  /** Value of the delayed goods. */
  value: number;
  ratePerWeek: number;
  capPercent: number;
  delayDays: number;
}
export function liquidatedDamages(i: LdInput): { weeks: number; percent: number; amount: number } {
  const weeks = Math.ceil(Math.max(0, i.delayDays) / 7);
  const percent = Math.min(weeks * i.ratePerWeek, i.capPercent);
  return { weeks, percent, amount: (i.value * percent) / 100 };
}

export interface Task {
  id: string;
  name: string;
  days: number;
  preds: string[];
}
export interface PlannedTask extends Task {
  start: number;
  finish: number;
  slack: number;
  critical: boolean;
}
export type CpmResult = { ok: true; duration: number; tasks: PlannedTask[] } | { ok: false; error: string };

/** Critical path method: forward pass, backward pass, slack. */
export function criticalPath(tasks: Task[]): CpmResult {
  const byId = new Map(tasks.map((t) => [t.id, t]));
  if (byId.size !== tasks.length) return { ok: false, error: 'Two tasks have the same ID.' };
  for (const t of tasks)
    for (const p of t.preds)
      if (!byId.has(p)) return { ok: false, error: `Task ${t.id}: predecessor ${p} does not exist.` };
  const order: Task[] = [];
  const state = new Map<string, 'open' | 'done'>();
  const visit = (t: Task): boolean => {
    if (state.get(t.id) === 'done') return true;
    if (state.get(t.id) === 'open') return false;
    state.set(t.id, 'open');
    for (const p of t.preds) {
      const next = byId.get(p);
      if (next && !visit(next)) return false;
    }
    state.set(t.id, 'done');
    order.push(t);
    return true;
  };
  for (const t of tasks) if (!visit(t)) return { ok: false, error: `Task ${t.id} is part of a loop.` };

  const finish = new Map<string, number>();
  for (const t of order)
    finish.set(t.id, Math.max(0, ...t.preds.map((p) => finish.get(p) ?? 0)) + Math.max(0, t.days));
  const duration = Math.max(0, ...finish.values());
  const late = new Map<string, number>(tasks.map((t) => [t.id, duration]));
  for (const t of [...order].reverse())
    for (const p of t.preds)
      late.set(p, Math.min(late.get(p) ?? duration, (late.get(t.id) ?? 0) - Math.max(0, t.days)));
  return {
    ok: true,
    duration,
    tasks: tasks.map((t) => {
      const end = finish.get(t.id) ?? 0;
      const slack = (late.get(t.id) ?? 0) - end;
      return { ...t, start: end - Math.max(0, t.days), finish: end, slack, critical: slack === 0 };
    }),
  };
}

export interface PartRate {
  qty: number;
  /** Failures per 10⁹ hours. */
  fit: number;
}
export function seriesReliability(
  parts: PartRate[],
  hours: number,
): { fit: number; mtbf: number | null; reliability: number } {
  const fit = parts.reduce((s, p) => s + p.qty * p.fit, 0);
  return { fit, mtbf: fit > 0 ? 1e9 / fit : null, reliability: Math.exp((-fit * hours) / 1e9) };
}

export interface BudgetItem {
  value: number;
  contingency: number;
}
export function budget(
  items: BudgetItem[],
  limit: number,
): { basic: number; predicted: number; margin: number } {
  const basic = items.reduce((s, i) => s + i.value, 0);
  const predicted = items.reduce((s, i) => s + i.value * (1 + i.contingency / 100), 0);
  return { basic, predicted, margin: predicted > 0 ? ((limit - predicted) / predicted) * 100 : 0 };
}

export type RiskLevel = 'Low' | 'Medium' | 'High';
export function riskLevel(likelihood: number, impact: number): RiskLevel {
  const score = likelihood * impact;
  return score >= 15 ? 'High' : score >= 8 ? 'Medium' : 'Low';
}
