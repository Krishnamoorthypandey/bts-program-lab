import { useSyncExternalStore } from 'react';
import type { Row } from './content/toolSamples';

const KEY = 'bts_lab_v1';
export type Theme = 'auto' | 'light' | 'dark';
export interface State {
  version: 1;
  /** Finished module ids. */
  done: string[];
  /** Chosen option for each question of a quiz. */
  quiz: Record<string, number[]>;
  drills: Record<string, string[]>;
  sim: number[];
  plan: string[];
  tables: Record<string, Row[]>;
  values: Record<string, string>;
  theme: Theme;
}
export const EMPTY: State = {
  version: 1,
  done: [],
  quiz: {},
  drills: {},
  sim: [],
  plan: [],
  tables: {},
  values: {},
  theme: 'auto',
};

const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);
const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((v) => typeof v === 'string');
const numbers = (x: unknown): x is number[] => Array.isArray(x) && x.every((v) => typeof v === 'number');
const every = (x: unknown, ok: (v: unknown) => boolean): boolean => isRecord(x) && Object.values(x).every(ok);

/** Accepts only data that this app wrote. Returns null for anything else. */
export function readState(x: unknown): State | null {
  if (!isRecord(x) || x.version !== 1) return null;
  const s = { ...EMPTY, ...x };
  const valid =
    strings(s.done) &&
    strings(s.plan) &&
    numbers(s.sim) &&
    every(s.quiz, numbers) &&
    every(s.drills, strings) &&
    every(s.values, (v) => typeof v === 'string') &&
    every(s.tables, (t) => Array.isArray(t) && t.every((r) => every(r, (v) => typeof v === 'string'))) &&
    ['auto', 'light', 'dark'].includes(s.theme);
  return valid ? s : null;
}

function load(): State {
  try {
    return readState(JSON.parse(localStorage.getItem(KEY) ?? 'null')) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}
let state = load();
const listeners = new Set<() => void>();

export function update(change: (s: State) => Partial<State>): void {
  state = { ...state, ...change(state) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private windows can refuse storage. The app still works until the tab is closed.
  }
  listeners.forEach((l) => l());
}
export const useStore = (): State =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );

export const toggle = (list: string[], id: string): string[] =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

export function download(name: string, type: string, content: string): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export const exportBackup = (): void =>
  download('program-lab-backup.json', 'application/json', JSON.stringify(state, null, 1));
export function importBackup(text: string): boolean {
  try {
    const next = readState(JSON.parse(text));
    if (next) update(() => next);
    return next !== null;
  } catch {
    return false;
  }
}
