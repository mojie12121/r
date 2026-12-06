import { useEffect, useRef, useState } from 'react';
import { AsciiPortrait } from './components/AsciiPortrait';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MoonIcon,
  SunIcon,
} from './components/Icons';
import { portraitCompact, portraitWide } from './data/portrait';
import { copyText, toPlainText } from './lib/portrait';

type Theme = 'light' | 'dark';
type AsciiMode = 'ink' | 'color';
type CopyState = 'idle' | 'copied' | 'error';

const BASE = import.meta.env.BASE_URL;
const PFP_URL = `${BASE}PFP.jpeg`;
const GITHUB_URL = 'https://github.com/mojie12121';
const REPO_URL = 'https://github.com/mojie12121/r';

function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [mode, setMode] = useState<AsciiMode>('ink');
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const copyTimer = useRef<number | undefined>(undefined);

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

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  const copyPortrait = async () => {
    const data = window.matchMedia('(max-width: 480px)').matches
      ? portraitCompact
      : portraitWide;
    const ok = await copyText(toPlainText(data));
    setCopyState(ok ? 'copied' : 'error');
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 2000);
  };

  const copyLabel =
    copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy ASCII';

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
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              A small corner of the web
            </p>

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

          <figure className="art">
            <div className="art-frame">
              <div className="art-top">
                <span className="art-file">
                  <span className="art-file-dot" aria-hidden="true" />
                  PFP.jpeg
                </span>
                <span className="art-meta">
                  <span className="meta-wide">
                    ASCII — {portraitWide.cols} × {portraitWide.rows.length}
                  </span>
                  <span className="meta-compact">
                    ASCII — {portraitCompact.cols} × {portraitCompact.rows.length}
                  </span>
                </span>
              </div>

              <div className="art-stage">
                <AsciiPortrait data={portraitWide} mode={mode} className="ascii--wide" />
                <AsciiPortrait data={portraitCompact} mode={mode} className="ascii--compact" />
              </div>
            </div>

            <figcaption className="art-caption">
              <span className="art-note">
                <span className="meta-wide">
                  Rendered with {portraitWide.glyphs.toLocaleString('en-US')} glyphs.
                </span>
                <span className="meta-compact">
                  Rendered with {portraitCompact.glyphs.toLocaleString('en-US')} glyphs.
                </span>
              </span>

              <div className="art-actions">
                <div className="segmented" role="group" aria-label="ASCII color mode">
                  <button
                    type="button"
                    aria-pressed={mode === 'ink'}
                    onClick={() => setMode('ink')}
                  >
                    Ink
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === 'color'}
                    onClick={() => setMode('color')}
                  >
                    Color
                  </button>
                </div>

                <button
                  className={`copy-button${copyState === 'copied' ? ' is-copied' : ''}${
                    copyState === 'error' ? ' is-error' : ''
                  }`}
                  type="button"
                  onClick={copyPortrait}
                  aria-label="Copy the ASCII portrait to the clipboard"
                >
                  {copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
                  <span>{copyLabel}</span>
                </button>
              </div>
            </figcaption>
          </figure>

          <span className="sr-only" aria-live="polite">
            {copyState === 'copied'
              ? 'ASCII portrait copied to clipboard.'
              : copyState === 'error'
                ? 'Copy failed.'
                : ''}
          </span>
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
