import { useEffect, useState } from 'react';
import { AsciiPortrait } from './components/AsciiPortrait';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  MoonIcon,
  SunIcon,
} from './components/Icons';
import { portraitCompact, portraitWide } from './data/portrait';

type Theme = 'light' | 'dark';

const BASE = import.meta.env.BASE_URL;
const PFP_URL = `${BASE}PFP.jpeg`;
const GITHUB_URL = 'https://github.com/mojie12121';
const REPO_URL = 'https://github.com/mojie12121/r';

function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('mojie-theme', theme);
    } catch {
      // storage may be disabled; the site still works
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#100e0b' : '#f3eee3');
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="page">
        <header className="site-header">
          <a className="brand" href={BASE} aria-label="mojie12121 — home">
            <span className="brand-mark" aria-hidden="true">
              m
            </span>
            <span className="brand-text">mojie12121</span>
          </a>

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </header>

        <main className="hero">
          <section className="intro" aria-labelledby="site-title">
            <h1 className="name" id="site-title" aria-label="mojie12121">
              <span className="name-line">mojie</span>
              <span className="name-line">
                12121
                <span className="name-dot" aria-hidden="true">
                  .
                </span>
              </span>
            </h1>

            <p className="lede">
              Hi — I&apos;m <strong>mojie12121</strong>. This is my personal site: a quiet place
              for experiments, notes, and small things I build for the web. The portrait is my{' '}
              <em>PFP.jpeg</em>, drawn entirely in ASCII.
            </p>

            <nav className="links" aria-label="Links">
              <a className="link" href={GITHUB_URL} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRightIcon />
              </a>
              <a className="link" href={REPO_URL} target="_blank" rel="noreferrer">
                Source <ArrowUpRightIcon />
              </a>
              <a className="link" href={PFP_URL} download="PFP.jpeg">
                PFP.jpeg <ArrowDownIcon />
              </a>
            </nav>
          </section>

          <div className="art">
            <AsciiPortrait data={portraitWide} className="ascii--wide" />
            <AsciiPortrait data={portraitCompact} className="ascii--compact" />
          </div>
        </main>

        <footer className="site-footer">
          <span>© 2026 mojie12121</span>
          <span className="footer-meta">
            <span>React</span>
            <span aria-hidden="true">/</span>
            <span>Vite</span>
            <span aria-hidden="true">/</span>
            <span>GitHub Pages</span>
          </span>
        </footer>
      </div>
    </>
  );
}
