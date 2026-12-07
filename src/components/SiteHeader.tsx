import { useTheme } from '../lib/theme';
import { MoonIcon, SunIcon } from './Icons';

const BASE = import.meta.env.BASE_URL;

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();

  return (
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
  );
}
