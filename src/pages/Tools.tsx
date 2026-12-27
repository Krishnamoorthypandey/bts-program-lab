import type { ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { EditTable, num, useRows } from '../components/EditTable';
import { Page, Stat } from '../components/ui';
import * as sample from '../content/toolSamples';
import { budget, criticalPath, evm, liquidatedDamages, riskLevel, seriesReliability } from '../lib/calc';
import { update, useStore } from '../store';

function useField(key: string, initial: string): [string, (v: string) => void] {
  const value = useStore().values[key] ?? initial;
  return [value, (v) => update((s) => ({ values: { ...s.values, [key]: v } }))];
}
function Field({ id, label, initial, unit }: { id: string; label: string; initial: string; unit?: string }) {
  const [value, set] = useField(id, initial);
  return (
    <label className="field">
      <span>
        {label}
        {unit ? <small> ({unit})</small> : null}
      </span>
      <input inputMode="decimal" value={value} onChange={(e) => set(e.target.value)} />
    </label>
  );
}
const fix = (n: number | null, digits = 2): string =>
  n === null
    ? '–'
    : n.toLocaleString('en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits });
const index = (n: number | null): 'good' | 'warn' | 'bad' | undefined =>
  n === null ? undefined : n >= 1 ? 'good' : n >= 0.9 ? 'warn' : 'bad';

function Matrix() {
  const rows = useRows('compliance-matrix', sample.MATRIX_SAMPLE);
  const count = (key: string, value: string): number => rows.filter((r) => r[key] === value).length;
  return (
    <>
      <div className="stats">
        <Stat label="Requirements" value={rows.length} />
        <Stat label="Closed with proof" value={count('status', 'Closed')} />
        <Stat
          label="Questions open"
          value={count('comply', 'Question')}
          tone={count('comply', 'Question') ? 'warn' : 'good'}
        />
        <Stat
          label="Without method"
          value={rows.filter((r) => !r.method).length}
          tone={rows.some((r) => !r.method) ? 'bad' : 'good'}
        />
      </div>
      <EditTable
        id="compliance-matrix"
        columns={sample.MATRIX_COLUMNS}
        sample={sample.MATRIX_SAMPLE}
        rowName="requirement"
      />
    </>
  );
}

function Risk() {
  const rows = useRows('risk-register', sample.RISK_SAMPLE);
  const clamp = (v: string | undefined): number => Math.max(1, Math.min(5, Math.round(num(v)) || 1));
  return (
    <>
      <figure>
        <div
          className="heat"
          role="img"
          aria-label="Risk matrix with likelihood from bottom to top and impact from left to right"
        >
          {[5, 4, 3, 2, 1].map((l) =>
            [1, 2, 3, 4, 5].map((i) => (
              <span key={`${l}${i}`} className={riskLevel(l, i).toLowerCase()}>
                {rows
                  .filter((r) => clamp(r.l) === l && clamp(r.i) === i)
                  .map((r) => r.id)
                  .join(' ')}
              </span>
            )),
          )}
        </div>
        <figcaption>Up: likelihood 1 to 5. Right: impact 1 to 5.</figcaption>
      </figure>
      <EditTable
        id="risk-register"
        columns={sample.RISK_COLUMNS}
        sample={sample.RISK_SAMPLE}
        rowName="risk"
        extra={[
          {
            label: 'Class',
            cell: (r) => {
              const level = riskLevel(clamp(r.l), clamp(r.i));
              return (
                <span className={`tag ${level.toLowerCase()}`}>
                  {clamp(r.l) * clamp(r.i)} {level}
                </span>
              );
            },
          },
        ]}
      />
    </>
  );
}

function Schedule() {
  const rows = useRows('schedule', sample.TASK_SAMPLE);
  const result = criticalPath(
    rows
      .filter((r) => r.id?.trim())
      .map((r) => ({
        id: r.id?.trim() ?? '',
        name: r.name ?? '',
        days: num(r.days),
        preds: (r.preds ?? '').split(/[,;\s]+/).filter(Boolean),
      })),
  );
  return (
    <>
      {result.ok ? (
        <>
          <div className="stats">
            <Stat
              label="Project duration"
              value={`${result.duration} days`}
              note={`about ${(result.duration / 30.4).toFixed(1)} months`}
            />
            <Stat
              label="Critical path"
              value={
                result.tasks
                  .filter((t) => t.critical)
                  .map((t) => t.id)
                  .join(' → ') || '–'
              }
            />
          </div>
          <div className="gantt" role="list" aria-label="Schedule">
            {result.tasks.map((t) => (
              <div key={t.id} role="listitem" className={t.critical ? 'critical' : ''}>
                <span>
                  {t.id}. {t.name}
                </span>
                <div>
                  <i
                    style={{
                      left: `${(100 * t.start) / (result.duration || 1)}%`,
                      width: `${(100 * t.days) / (result.duration || 1)}%`,
                    }}
                  />
                </div>
                <small>
                  Day {t.start} to {t.finish}
                  {t.critical ? ', critical' : `, ${t.slack} days of slack`}
                </small>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="error" role="alert">
          {result.error}
        </p>
      )}
      <EditTable id="schedule" columns={sample.TASK_COLUMNS} sample={sample.TASK_SAMPLE} rowName="task" />
    </>
  );
}

function Evm() {
  const v = useStore().values;
  const get = (k: string, d: string): number => num(v[k] ?? d);
  const r = evm({
    bac: get('evm-bac', '200'),
    pv: get('evm-pv', '100'),
    ev: get('evm-ev', '80'),
    ac: get('evm-ac', '95'),
  });
  const cost =
    r.cpi === null ? '' : r.cpi < 1 ? 'more expensive than planned' : 'within or below the planned cost';
  const time = r.spi === null ? '' : r.spi < 1 ? 'behind the plan' : 'on or ahead of the plan';
  return (
    <>
      <div className="fields">
        <Field id="evm-bac" label="Total budget, BAC" unit="₹ lakh" initial="200" />
        <Field id="evm-pv" label="Planned value today, PV" unit="₹ lakh" initial="100" />
        <Field id="evm-ev" label="Earned value today, EV" unit="₹ lakh" initial="80" />
        <Field id="evm-ac" label="Actual cost today, AC" unit="₹ lakh" initial="95" />
      </div>
      <div className="stats">
        <Stat label="CPI" value={fix(r.cpi)} tone={index(r.cpi)} />
        <Stat label="SPI" value={fix(r.spi)} tone={index(r.spi)} />
        <Stat label="Cost variance" value={fix(r.cv, 1)} tone={r.cv < 0 ? 'bad' : 'good'} />
        <Stat label="Schedule variance" value={fix(r.sv, 1)} tone={r.sv < 0 ? 'bad' : 'good'} />
        <Stat label="Forecast total, EAC" value={fix(r.eac, 1)} />
        <Stat label="Needed efficiency, TCPI" value={fix(r.tcpi)} />
      </div>
      {cost && time ? (
        <p>
          The work is {cost} and {time}.
          {r.tcpi !== null && r.cpi !== null && r.tcpi > r.cpi + 0.1
            ? ' The needed efficiency is much higher than what you reached until now, so the original budget is not realistic.'
            : ''}
        </p>
      ) : null}
    </>
  );
}

function Ld() {
  const v = useStore().values;
  const get = (k: string, d: string): number => num(v[k] ?? d);
  const r = liquidatedDamages({
    value: get('ld-value', '80'),
    ratePerWeek: get('ld-rate', '0.5'),
    capPercent: get('ld-cap', '10'),
    delayDays: get('ld-days', '31'),
  });
  return (
    <>
      <div className="fields">
        <Field id="ld-value" label="Value of the delayed goods" unit="₹ lakh" initial="80" />
        <Field id="ld-days" label="Delay" unit="days" initial="31" />
        <Field id="ld-rate" label="Rate for each week or part of a week" unit="%" initial="0.5" />
        <Field id="ld-cap" label="Maximum" unit="%" initial="10" />
      </div>
      <div className="stats">
        <Stat label="Weeks counted" value={r.weeks} />
        <Stat label="LD" value={`${fix(r.percent, 1)}%`} />
        <Stat label="Deduction" value={`₹${fix(r.amount)} lakh`} tone={r.amount ? 'bad' : 'good'} />
      </div>
      <p>
        Rate and maximum are examples. Take yours from the contract. Before you accept a deduction, check
        which days were caused by the customer, and whether you asked for an extension at that time.
      </p>
    </>
  );
}

function Budget() {
  const rows = useRows('budget', sample.BUDGET_SAMPLE);
  const limit = num(useStore().values['budget-limit'] ?? '2.5');
  const r = budget(
    rows.map((x) => ({ value: num(x.value), contingency: num(x.contingency) })),
    limit,
  );
  return (
    <>
      <div className="fields">
        <Field
          id="budget-limit"
          label="Limit from the specification"
          unit="same unit as the table, for example kg or W"
          initial="2.5"
        />
      </div>
      <div className="stats">
        <Stat label="Sum of estimates" value={fix(r.basic)} />
        <Stat label="Predicted with allowance" value={fix(r.predicted)} />
        <Stat
          label="Remaining margin"
          value={`${fix(r.margin, 1)}%`}
          tone={r.margin < 0 ? 'bad' : r.margin < 5 ? 'warn' : 'good'}
        />
      </div>
      <EditTable id="budget" columns={sample.BUDGET_COLUMNS} sample={sample.BUDGET_SAMPLE} rowName="item" />
    </>
  );
}

function Reliability() {
  const rows = useRows('reliability', sample.PART_SAMPLE);
  const hours = num(useStore().values['rel-hours'] ?? '10');
  const r = seriesReliability(
    rows.map((x) => ({ qty: num(x.qty), fit: num(x.fit) })),
    hours,
  );
  return (
    <>
      <div className="fields">
        <Field id="rel-hours" label="Mission time" unit="hours" initial="10" />
      </div>
      <div className="stats">
        <Stat label="Total failure rate" value={`${fix(r.fit, 0)} FIT`} />
        <Stat label="MTBF" value={r.mtbf === null ? '–' : `${fix(r.mtbf, 0)} h`} />
        <Stat label="Reliability for the mission" value={r.reliability.toFixed(5)} />
      </div>
      <EditTable
        id="reliability"
        columns={sample.PART_COLUMNS}
        sample={sample.PART_SAMPLE}
        rowName="part group"
        extra={[
          { label: 'Share', cell: (x) => `${fix(r.fit ? (100 * num(x.qty) * num(x.fit)) / r.fit : 0, 0)}%` },
        ]}
      />
      <p>
        All parts are in series, so any failure counts as a unit failure. The example rates are invented. Use
        rates from the agreed method.
      </p>
    </>
  );
}

function Actions() {
  const rows = useRows('actions', sample.ACTION_SAMPLE);
  const today = new Date().toLocaleDateString('en-CA');
  const open = rows.filter((r) => r.status !== 'Done');
  const late = (r: sample.Row): boolean => r.status !== 'Done' && Boolean(r.due) && (r.due ?? '') < today;
  return (
    <>
      <div className="stats">
        <Stat label="Open" value={open.length} />
        <Stat label="Overdue" value={rows.filter(late).length} tone={rows.some(late) ? 'bad' : 'good'} />
        <Stat
          label="Without owner or date"
          value={open.filter((r) => !r.owner || !r.due).length}
          tone={open.some((r) => !r.owner || !r.due) ? 'warn' : 'good'}
        />
      </div>
      <EditTable
        id="actions"
        columns={sample.ACTION_COLUMNS}
        sample={sample.ACTION_SAMPLE}
        rowName="action"
        extra={[{ label: 'Check', cell: (r) => (late(r) ? <span className="tag high">Overdue</span> : '') }]}
      />
    </>
  );
}

export interface Tool {
  id: string;
  title: string;
  text: string;
  lesson: [string, string];
  view: () => ReactNode;
}
export const TOOLS: Tool[] = [
  {
    id: 'matrix',
    title: 'Compliance and verification matrix',
    text: 'One line for each requirement: do we comply, how do we prove it, is it closed?',
    lesson: ['systems', 'Systems engineering'],
    view: Matrix,
  },
  {
    id: 'schedule',
    title: 'Schedule and critical path',
    text: 'Enter tasks and links. See the end date, the critical path and the slack.',
    lesson: ['planning', 'Kick-off and planning'],
    view: Schedule,
  },
  {
    id: 'risk',
    title: 'Risk register',
    text: 'Write risks, score them, and see them in the matrix.',
    lesson: ['risk', 'Risk management'],
    view: Risk,
  },
  {
    id: 'actions',
    title: 'Action and long-lead register',
    text: 'Actions from meetings and items with a latest order date.',
    lesson: ['supply', 'Suppliers and long-lead items'],
    view: Actions,
  },
  {
    id: 'evm',
    title: 'Earned value calculator',
    text: 'Four numbers show if the project is late, expensive or both.',
    lesson: ['control', 'Cost and schedule control'],
    view: Evm,
  },
  {
    id: 'ld',
    title: 'Liquidated damages calculator',
    text: 'What does a delay cost under your contract?',
    lesson: ['contract', 'Contract and commercial clauses'],
    view: Ld,
  },
  {
    id: 'budget',
    title: 'Mass and power budget',
    text: 'Estimates with growth allowance against the limit.',
    lesson: ['systems', 'Systems engineering'],
    view: Budget,
  },
  {
    id: 'reliability',
    title: 'Reliability calculator',
    text: 'From part failure rates to MTBF and mission reliability.',
    lesson: ['assurance', 'Reliability, safety and software'],
    view: Reliability,
  },
];

export const Tools = () => (
  <Page
    title="Tools"
    intro="Start with the example, then replace it with your own project. Everything stays in this browser. Do not enter classified data."
  >
    <ul className="rows">
      {TOOLS.map((t) => (
        <li key={t.id}>
          <Link to={`/tools/${t.id}`}>
            <span>
              <b>{t.title}</b>
              <small>{t.text}</small>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </Page>
);

export function ToolPage() {
  const { id } = useParams();
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool) return <Navigate to="/tools" replace />;
  const View = tool.view;
  return (
    <Page title={tool.title} intro={tool.text} back={['All tools', '/tools']}>
      <View />
      <p>
        Explained in the lesson <Link to={`/learn/${tool.lesson[0]}`}>{tool.lesson[1]}</Link>.
      </p>
    </Page>
  );
}
