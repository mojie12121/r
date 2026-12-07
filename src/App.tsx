import { AsciiPortrait } from './components/AsciiPortrait';
import { ArrowRightIcon, ArrowUpRightIcon } from './components/Icons';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { portraitCompact, portraitWide } from './data/portrait';

const BASE = import.meta.env.BASE_URL;
const GITHUB_URL = 'https://github.com/mojie12121';
const REPO_URL = 'https://github.com/mojie12121/r';

export default function App() {
  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="page">
        <SiteHeader />

        <main className="hero">
          <section className="intro" aria-labelledby="site-title">
            <h1 className="name" id="site-title" aria-label="mojie12121">
              <span className="name-line">mojie</span>
              <span className="name-line name-line--digits">
                12121
                <span className="name-dot" aria-hidden="true">
                  .
                </span>
              </span>
            </h1>

            <p className="lede">
              Hi — I&apos;m <strong>mojie12121</strong>. This is my personal site: a quiet place
              for experiments, notes, and small things I build for the web.
            </p>

            <nav className="links" aria-label="Links">
              <a className="link" href={GITHUB_URL} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRightIcon />
              </a>
              <a className="link" href={REPO_URL} target="_blank" rel="noreferrer">
                Source <ArrowUpRightIcon />
              </a>
              <a className="link" href={`${BASE}links/`}>
                Directory <ArrowRightIcon />
              </a>
            </nav>
          </section>

          <div className="art">
            <AsciiPortrait data={portraitWide} className="ascii--wide" />
            <AsciiPortrait data={portraitCompact} className="ascii--compact" />
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
