import { Link } from 'react-router-dom';
import { MODULES, STAGES } from '../content/modules';
import { PLAN } from '../content/plan';
import { STEPS } from '../content/simulator';
import { Meter, Page } from '../components/ui';
import { useStore } from '../store';

export function Home() {
  const { done, plan, sim } = useStore();
  const next = MODULES.find((m) => !done.includes(m.id));
  const week = PLAN.find((w) => w.tasks.some((t) => !plan.includes(t.id)));
  return (
    <Page
      title="Learn to run a build-to-spec project"
      intro="For program engineers who deliver to ISRO, DRDO and HAL. Read a lesson, practise the decision, then use the same tool in your real project."
    >
      <section className="next">
        <div>
          <h2>{next ? `Next: ${next.title}` : 'All lessons are finished'}</h2>
          <p>{next ? next.summary : 'Play the project simulator again and try to reach “Excellent”.'}</p>
          <Link className="button" to={next ? `/learn/${next.id}` : '/practice/simulator'}>
            {next ? (done.length ? 'Continue' : 'Start with lesson 1') : 'Open the simulator'}
          </Link>
        </div>
        <div className="progress">
          <b>
            {done.length} of {MODULES.length}
          </b>
          <span>lessons finished</span>
          <Meter value={done.length} max={MODULES.length} label="Lessons finished" />
        </div>
      </section>

      <h2>The project, from first call to last payment</h2>
      <ol className="line">
        {STAGES.map((s) => (
          <li key={s.id}>
            <h3>{s.title}</h3>
            <ul>
              {MODULES.filter((m) => m.stage === s.id).map((m) => (
                <li key={m.id} className={done.includes(m.id) ? 'done' : ''}>
                  <Link to={`/learn/${m.id}`}>
                    <span className="no">{m.no}</span>
                    {m.title}
                    {done.includes(m.id) ? <span className="sr"> (finished)</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="two">
        <section>
          <h2>Practise a complete project</h2>
          <p>
            {STEPS.length} decisions from bid to closure. Early mistakes come back later, as they do in real
            life. You see the delay, the cost and what the customer thinks of you.
          </p>
          <Link to="/practice/simulator">
            {sim.length === 0
              ? 'Start the simulator'
              : sim.length < STEPS.length
                ? `Continue at decision ${sim.length + 1}`
                : 'See your result'}
          </Link>
        </section>
        <section>
          <h2>{week ? `Your plan, week ${week.week}: ${week.title}` : 'Your 12-week plan is complete'}</h2>
          <ul>
            {week?.tasks.map((t) => (
              <li key={t.id}>{t.text}</li>
            ))}
          </ul>
          <Link to="/plan">Open the 12-week plan</Link>
        </section>
      </div>
    </Page>
  );
}
