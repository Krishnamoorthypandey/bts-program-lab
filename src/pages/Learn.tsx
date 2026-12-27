import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Page } from '../components/ui';
import { Blocks } from '../components/Text';
import { MODULES, STAGES, type Module } from '../content/modules';
import { toggle, update, useStore } from '../store';

export function Learn() {
  const { done } = useStore();
  return (
    <Page
      title="Lessons"
      intro="Twenty lessons in the order of a real project. If something is urgent in your job today, start there."
    >
      {STAGES.map((s) => (
        <section key={s.id}>
          <h2>{s.title}</h2>
          <p className="muted">{s.text}</p>
          <ul className="rows">
            {MODULES.filter((m) => m.stage === s.id).map((m) => (
              <li key={m.id}>
                <Link to={`/learn/${m.id}`}>
                  <span className="no">{m.no}</span>
                  <span>
                    <b>{m.title}</b>
                    <small>{m.summary}</small>
                  </span>
                  <span className="end">{done.includes(m.id) ? 'Finished' : `${m.minutes} min`}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}

function Quiz({ module }: { module: Module }) {
  const answers = useStore().quiz[module.id] ?? [];
  const pick = (q: number, o: number): void =>
    update((s) => {
      const next = module.quiz.map((_, i) => (i === q ? o : (s.quiz[module.id]?.[i] ?? -1)));
      return { quiz: { ...s.quiz, [module.id]: next } };
    });
  const answered = answers.filter((a) => a >= 0).length;
  const right = module.quiz.filter((q, i) => q.options[answers[i] ?? -1]?.correct).length;
  return (
    <section className="quiz" aria-label="Quiz">
      <h2>Check yourself</h2>
      {module.quiz.map((q, i) => {
        const chosen = answers[i] ?? -1;
        return (
          <fieldset key={i}>
            <legend>{q.q}</legend>
            {q.options.map((o, j) => (
              <button
                key={j}
                className={`option ${chosen < 0 ? '' : o.correct ? 'right' : j === chosen ? 'wrong' : 'off'}`}
                aria-pressed={j === chosen}
                disabled={chosen >= 0}
                onClick={() => pick(i, j)}
              >
                {o.text}
                {chosen >= 0 && o.correct ? <em>Right answer</em> : null}
                {chosen === j && !o.correct ? <em>Your answer</em> : null}
              </button>
            ))}
            {chosen >= 0 ? (
              <p className="why" role="status">
                {q.why}
              </p>
            ) : null}
          </fieldset>
        );
      })}
      {answered === module.quiz.length ? (
        <p className="score">
          <b>
            {right} of {module.quiz.length} right.
          </b>{' '}
          <button className="quiet" onClick={() => update((s) => ({ quiz: { ...s.quiz, [module.id]: [] } }))}>
            Answer again
          </button>
        </p>
      ) : null}
    </section>
  );
}

export function Lesson() {
  const { id } = useParams();
  const { done } = useStore();
  const [heading, setHeading] = useState('');
  const module = MODULES.find((m) => m.id === id);
  useEffect(() => setHeading(''), [id]);
  if (!module) return <Navigate to="/learn" replace />;
  const finished = done.includes(module.id);
  const next = MODULES[module.no];
  const heads = module.blocks.flatMap((b) => (b.type === 'h2' ? [b.text] : []));
  const jump = (text: string): void => {
    setHeading(text);
    const target = [...document.querySelectorAll('.lesson h2')].find((h) => h.textContent === text);
    target?.scrollIntoView({ block: 'start' });
  };
  return (
    <Page title={`${module.no}. ${module.title}`} intro={module.summary} back={['All lessons', '/learn']}>
      <div className="withtoc">
        <nav className="toc" aria-label="In this lesson">
          <b>In this lesson</b>
          {heads.map((h) => (
            <button key={h} className={h === heading ? 'quiet here' : 'quiet'} onClick={() => jump(h)}>
              {h}
            </button>
          ))}
        </nav>
        <article className="lesson">
          <Blocks blocks={module.blocks} />
          <Quiz key={module.id} module={module} />
          <div className="buttons finish">
            <button
              className={finished ? '' : 'primary'}
              onClick={() => update((s) => ({ done: toggle(s.done, module.id) }))}
            >
              {finished ? 'Mark as not finished' : 'Mark lesson as finished'}
            </button>
            {next ? <Link to={`/learn/${next.id}`}>Next lesson: {next.title}</Link> : null}
          </div>
        </article>
      </div>
    </Page>
  );
}
