import { Link, Navigate, useParams } from 'react-router-dom';
import { Meter, Page, Stat } from '../components/ui';
import { DRILLS } from '../content/drills';
import { CONTRACT, STEPS, echoesOf, finalReport, replay, type Effect } from '../content/simulator';
import { TALKS } from '../content/talk';
import { update, useStore } from '../store';

export function Practice() {
  const { drills, sim } = useStore();
  return (
    <Page
      title="Practice"
      intro="You learn project management by deciding. Here a wrong decision costs nothing."
    >
      <ul className="rows">
        <li>
          <Link to="/practice/simulator">
            <span>
              <b>Project simulator: PCU-28</b>
              <small>One contract, {STEPS.length} decisions, from bid to closure. About 25 minutes.</small>
            </span>
            <span className="end">
              {sim.length ? `${Math.min(sim.length, STEPS.length)} of ${STEPS.length}` : 'Start'}
            </span>
          </Link>
        </li>
        {DRILLS.map((d) => (
          <li key={d.id}>
            <Link to={`/practice/${d.id}`}>
              <span>
                <b>{d.title}</b>
                <small>{d.intro}</small>
              </span>
              <span className="end">
                {(drills[d.id] ?? []).filter(Boolean).length} of {d.items.length}
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link to="/practice/talk">
            <span>
              <b>Difficult conversations</b>
              <small>What to say to customer, team, supplier, manager and in a job interview.</small>
            </span>
            <span className="end">{TALKS.length} cases</span>
          </Link>
        </li>
      </ul>
    </Page>
  );
}

export function DrillPage() {
  const { id = '' } = useParams();
  const { drills } = useStore();
  const drill = DRILLS.find((d) => d.id === id);
  if (!drill) return <Navigate to="/practice" replace />;
  const answers = drills[id] ?? [];
  const right = drill.items.filter((x, i) => answers[i] === x.answer).length;
  const pick = (i: number, value: string): void =>
    update((s) => ({
      drills: { ...s.drills, [id]: drill.items.map((_, j) => (i === j ? value : (s.drills[id]?.[j] ?? ''))) },
    }));
  return (
    <Page title={drill.title} intro={drill.intro} back={['Practice', '/practice']}>
      <ol className="drill">
        {drill.items.map((x, i) => {
          const a = answers[i];
          return (
            <li key={x.text}>
              <p className="quote">{x.text}</p>
              <div className="chips" role="group" aria-label={`Answer for sentence ${i + 1}`}>
                {drill.options.map((o) => (
                  <button
                    key={o}
                    disabled={Boolean(a)}
                    aria-pressed={a === o}
                    className={!a ? '' : o === x.answer ? 'right' : o === a ? 'wrong' : 'off'}
                    onClick={() => pick(i, o)}
                  >
                    {o}
                  </button>
                ))}
              </div>
              {a ? (
                <p className="why" role="status">
                  <b>{a === x.answer ? 'Right.' : `Better: ${x.answer}.`}</b> {x.why}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
      <p className="score">
        <b>
          {right} right of {answers.filter(Boolean).length} answered.
        </b>{' '}
        <button className="quiet" onClick={() => update((s) => ({ drills: { ...s.drills, [id]: [] } }))}>
          Start again
        </button>
      </p>
    </Page>
  );
}

const signed = (n: number, unit = ''): string => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}${unit}`;
const describe = (x: Effect): string =>
  [
    x.days ? `${signed(x.days)} days` : '',
    x.cost ? `${signed(x.cost)} lakh cost` : '',
    x.quality ? `${signed(x.quality)} quality` : '',
    x.trust ? `${signed(x.trust)} trust` : '',
  ]
    .filter(Boolean)
    .join(', ') || 'no direct effect';
const money = (n: number, digits = 0): string => `${n < 0 ? '−' : ''}₹${Math.abs(n).toFixed(digits)} lakh`;
const sentence = (text = ''): string => (/[.?!]$/.test(text) ? text : `${text}.`);
/** The good answer must not always stand in the same place. */
const ORDER = [
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

function Board({ picks }: { picks: number[] }) {
  const s = replay(picks);
  const left = CONTRACT.buffer - s.days;
  const reserve = CONTRACT.contingency - s.cost;
  return (
    <div className="stats sticky">
      <Stat
        label="Schedule buffer"
        value={left >= 0 ? `${left} days` : `${-left} days late`}
        tone={left < 0 ? 'bad' : left < 15 ? 'warn' : undefined}
      />
      <Stat
        label="Contingency"
        value={money(reserve)}
        tone={reserve < 0 ? 'bad' : reserve < 10 ? 'warn' : undefined}
      />
      <Stat
        label="Quality"
        value={s.quality}
        tone={s.quality < 50 ? 'bad' : s.quality < 65 ? 'warn' : undefined}
      />
      <Stat
        label="Customer trust"
        value={s.trust}
        tone={s.trust < 35 ? 'bad' : s.trust < 50 ? 'warn' : undefined}
      />
    </div>
  );
}

function Result({ picks }: { picks: number[] }) {
  const s = replay(picks, STEPS);
  const r = finalReport(s);
  return (
    <>
      <section className={`result ${r.grade.toLowerCase()}`}>
        <h2>Result: {r.grade}</h2>
        <p>{r.text}</p>
      </section>
      <div className="stats">
        <Stat
          label="Delivery"
          value={r.lateDays ? `${r.lateDays} days late` : 'On time'}
          tone={r.lateDays ? 'bad' : 'good'}
        />
        <Stat label="Liquidated damages" value={money(r.ld, 1)} tone={r.ld ? 'bad' : 'good'} />
        <Stat
          label="Profit"
          value={money(r.profit, 1)}
          tone={r.profit < 0 ? 'bad' : r.profit < 40 ? 'warn' : 'good'}
          note={`Planned: ₹${CONTRACT.margin} lakh`}
        />
        <Stat label="Quality" value={`${s.quality} / 100`} />
        <Stat label="Customer trust" value={`${s.trust} / 100`} />
      </div>
      <h2>Your decisions</h2>
      <ol className="review">
        {STEPS.map((step, i) => {
          const c = step.choices[picks[i] ?? 0];
          const echoes = echoesOf(step, replay(picks.slice(0, i)));
          return (
            <li key={step.id} className={c?.best ? 'good' : 'poor'}>
              <b>{step.title}</b>
              {echoes.map((x) => (
                <p key={x.flag} className="echo">
                  Consequence of an earlier decision: {describe(x.effect)}
                </p>
              ))}
              <p>
                {sentence(c?.text)} <span className="muted">{c ? describe(c.effect) : ''}</span>
              </p>
              {c?.best ? null : (
                <p className="why">Better: {sentence(step.choices.find((x) => x.best)?.text)}</p>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}

export function Simulator() {
  const { sim: picks, values } = useStore();
  /** While the result of a decision is shown, the step before the next one stays open. */
  const reading = values['sim-reading'] === 'yes';
  const setReading = (on: boolean): void =>
    update((s) => ({ values: { ...s.values, 'sim-reading': on ? 'yes' : '' } }));
  const at = reading ? picks.length - 1 : picks.length;
  const step = STEPS[at];
  const restart = (): void => {
    if (window.confirm('Start the project again from the bid?'))
      update((s) => ({ sim: [], values: { ...s.values, 'sim-reading': '' } }));
  };
  const chosen = reading && step ? step.choices[picks[at] ?? -1] : undefined;
  const echoes = step ? echoesOf(step, replay(picks.slice(0, at))) : [];
  return (
    <Page
      title="Project simulator: PCU-28"
      intro={
        picks.length === 0
          ? `You are the program engineer for a ${CONTRACT.product.split(',')[0]?.toLowerCase()}. Customer: ${CONTRACT.customer}. Value ₹4.8 crore, 18 months, one qualification unit and three flight units. The plan contains ${CONTRACT.buffer} days of buffer, ₹${CONTRACT.contingency} lakh of contingency and ₹${CONTRACT.margin} lakh of profit.`
          : undefined
      }
      back={['Practice', '/practice']}
    >
      {step ? (
        <>
          <Board picks={picks.length > at && !reading ? picks.slice(0, at) : picks} />
          <p className="muted">
            Decision {at + 1} of {STEPS.length}. Phase: {step.phase}
          </p>
          <Meter value={at + (reading ? 1 : 0)} max={STEPS.length} label="Decisions taken" />
          <h2>{step.title}</h2>
          {echoes.map((x) => (
            <aside key={x.flag} className="note warn">
              <b>An earlier decision comes back</b>
              <p>
                {x.text} <span className="muted">({describe(x.effect)})</span>
              </p>
            </aside>
          ))}
          <p className="story">{step.story}</p>
          {chosen ? (
            <div className="outcome" role="status">
              <p>
                <b>You decided:</b> {sentence(chosen.text)}
              </p>
              <p>{chosen.result}</p>
              <p className="effect">{describe(chosen.effect)}</p>
              {chosen.best ? null : (
                <p>
                  <b>Stronger option:</b> {sentence(step.choices.find((c) => c.best)?.text)}
                </p>
              )}
              <p>
                <b>Learn:</b> {step.learn}
              </p>
              <button className="primary" onClick={() => setReading(false)}>
                {at + 1 < STEPS.length ? 'Next decision' : 'See the result'}
              </button>
            </div>
          ) : (
            <div className="choices" role="group" aria-label="Your decision">
              {(ORDER[at % ORDER.length] ?? []).map((i) => {
                const c = step.choices[i];
                return c ? (
                  <button
                    key={i}
                    className="option"
                    onClick={() =>
                      update((s) => ({ sim: [...s.sim, i], values: { ...s.values, 'sim-reading': 'yes' } }))
                    }
                  >
                    {c.text}
                  </button>
                ) : null;
              })}
            </div>
          )}
        </>
      ) : (
        <Result picks={picks} />
      )}
      {picks.length ? (
        <button className="quiet" onClick={restart}>
          Start the project again
        </button>
      ) : null}
    </Page>
  );
}

export function TalkPage() {
  const groups = [...new Set(TALKS.map((t) => t.group))];
  return (
    <Page
      title="Difficult conversations"
      intro="Read the question, say your own answer aloud, then compare. The words are examples. Use your own style."
      back={['Practice', '/practice']}
    >
      {groups.map((g) => (
        <section key={g}>
          <h2>{g}</h2>
          {TALKS.filter((t) => t.group === g).map((t) => (
            <details key={t.q}>
              <summary>{t.q}</summary>
              <p className="muted">{t.think}</p>
              <p className="quote">{t.say}</p>
            </details>
          ))}
        </section>
      ))}
    </Page>
  );
}
