import { useEffect, useRef, useState } from 'react';
import {
  HashRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { Home } from './pages/Home';
import { Learn, Lesson } from './pages/Learn';
import { DrillPage, Practice, Simulator, TalkPage } from './pages/Practice';
import {
  Glossary,
  Plan,
  Reference,
  Rules,
  Search,
  Standards,
  TemplatePage,
  Templates,
} from './pages/Reference';
import { ToolPage, Tools } from './pages/Tools';
import { EMPTY, exportBackup, importBackup, update, useStore, type Theme } from './store';

const NAV = [
  ['/learn', 'Learn'],
  ['/practice', 'Practice'],
  ['/tools', 'Tools'],
  ['/templates', 'Templates'],
  ['/reference', 'Reference'],
  ['/plan', 'Plan'],
] as const;

function Settings({ close }: { close: () => void }) {
  const { theme } = useStore();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  return (
    <section className="settings" aria-label="Settings">
      <label className="field">
        <span>Colours</span>
        <select value={theme} onChange={(e) => update(() => ({ theme: e.target.value as Theme }))}>
          <option value="auto">Same as device</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      <p>
        Your progress and tables are saved only in this browser. Make a backup to move them to another device.
      </p>
      <div className="buttons">
        <button onClick={exportBackup}>Save a backup</button>
        <button onClick={() => file.current?.click()}>Load a backup</button>
        <button
          className="danger"
          onClick={() => {
            if (window.confirm('Delete your progress and all tables in this browser?')) {
              update(() => ({ ...EMPTY, theme }));
              setMessage('Everything is deleted.');
            }
          }}
        >
          Delete my data
        </button>
        <button className="quiet" onClick={close}>
          Close
        </button>
      </div>
      <input
        ref={file}
        type="file"
        accept=".json,application/json"
        hidden
        onChange={(e) => {
          const chosen = e.target.files?.[0];
          e.target.value = '';
          void chosen
            ?.text()
            .then((t) =>
              setMessage(
                importBackup(t)
                  ? 'The backup is loaded.'
                  : 'This file is not a backup of this lab. Nothing was changed.',
              ),
            );
        }}
      />
      <p role="status">{message}</p>
    </section>
  );
}

function Shell() {
  const { theme } = useStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [settings, setSettings] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    void window.scrollTo(0, 0);
    setSettings(false);
    document.title = `${document.querySelector('h1')?.textContent ?? 'Home'} – Build-to-Spec Program Lab`;
  }, [pathname]);
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <header>
        <Link to="/" className="brand">
          <img src="./favicon.svg" alt="" width="28" height="28" />
          <span>Build-to-Spec Program Lab</span>
        </Link>
        <nav aria-label="Main">
          {NAV.map(([to, text]) => (
            <NavLink key={to} to={to}>
              {text}
            </NavLink>
          ))}
        </nav>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (q.trim()) void navigate(`/search?q=${encodeURIComponent(q.trim())}`);
          }}
        >
          <input
            type="search"
            aria-label="Search lessons, terms and templates"
            placeholder="Search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>
        <button className="quiet" aria-expanded={settings} onClick={() => setSettings(!settings)}>
          Settings
        </button>
      </header>
      {settings ? <Settings close={() => setSettings(false)} /> : null}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:id" element={<Lesson />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/practice/simulator" element={<Simulator />} />
        <Route path="/practice/talk" element={<TalkPage />} />
        <Route path="/practice/:id" element={<DrillPage />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/:id" element={<ToolPage />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/templates/:id" element={<TemplatePage />} />
        <Route path="/reference" element={<Reference />} />
        <Route path="/reference/glossary" element={<Glossary />} />
        <Route path="/reference/standards" element={<Standards />} />
        <Route path="/reference/rules" element={<Rules />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/search" element={<Search />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer>
        Independent training material. Not connected with ISRO, DRDO, HAL or any government body. Your
        contract and the official documents always decide.
      </footer>
    </>
  );
}

export const App = () => (
  <HashRouter>
    <Shell />
  </HashRouter>
);
