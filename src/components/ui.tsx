import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export const Page = ({
  title,
  intro,
  back,
  children,
}: {
  title: string;
  intro?: ReactNode;
  back?: [string, string];
  children: ReactNode;
}) => (
  <main id="main" tabIndex={-1}>
    {back ? (
      <Link className="back" to={back[1]}>
        ← {back[0]}
      </Link>
    ) : null}
    <h1>{title}</h1>
    {intro ? <p className="intro">{intro}</p> : null}
    {children}
  </main>
);

export const Meter = ({ value, max, label }: { value: number; max: number; label: string }) => (
  <div
    className="meter"
    role="progressbar"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={max}
    aria-valuenow={value}
  >
    <i style={{ width: `${max ? (100 * value) / max : 0}%` }} />
  </div>
);

export const Stat = ({
  label,
  value,
  tone,
  note,
}: {
  label: string;
  value: ReactNode;
  tone?: 'good' | 'bad' | 'warn' | undefined;
  note?: ReactNode;
}) => (
  <div className={`stat ${tone ?? ''}`}>
    <span>{label}</span>
    <b>{value}</b>
    {note ? <small>{note}</small> : null}
  </div>
);
