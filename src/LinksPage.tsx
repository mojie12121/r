import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from './components/Icons';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { linkGroups, linksUpdated } from './data/links';

const BASE = import.meta.env.BASE_URL;

/** "1 site" reads better than "1 sites" while the list is short. */
const siteCount = (n: number) => `${n} ${n === 1 ? 'site' : 'sites'}`;

export default function LinksPage() {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const q = query.trim().toLowerCase();

  const total = useMemo(
    () => linkGroups.reduce((count, group) => count + group.entries.length, 0),
    [],
  );

  /** Stable catalogue numbers, unaffected by filtering. */
  const indexOf = useMemo(() => {
    const map = new Map<string, number>();
    let n = 0;
    for (const group of linkGroups) {
      for (const entry of group.entries) {
        map.set(entry.href, (n += 1));
      }
    }
    return map;
  }, []);

  const groups = useMemo(() => {
    if (!q) return linkGroups;
    return linkGroups
      .map((group) => {
        // A group name match keeps the whole group: "reading" should list it all.
        if (group.title.toLowerCase().includes(q)) return group;
        return {
          ...group,
          entries: group.entries.filter((entry) =>
            [entry.label, entry.domain, entry.note ?? ''].join(' ').toLowerCase().includes(q),
          ),
        };
      })
      .filter((group) => group.entries.length > 0);
  }, [q]);

  const shown = groups.reduce((count, group) => count + group.entries.length, 0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const onFilterKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Escape') return;
    setQuery('');
    event.currentTarget.blur();
  };

  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="page">
        <SiteHeader />

        <main className="directory">
          <div className="directory-head">
            <p className="eyebrow">
              <span>Index</span>
              <span aria-hidden="true">/</span>
              <span>{siteCount(total)}</span>
              <span aria-hidden="true">/</span>
              <span>{linksUpdated}</span>
            </p>
            <a className="backlink" href={BASE}>
              <ArrowRightIcon />
              <span>Home</span>
            </a>
          </div>

          <h1 className="directory-title">Directory</h1>

          <p className="directory-lede">
            The sites I keep coming back to — tools, references, and a few corners of the web
            worth bookmarking.
          </p>

          <div className="filter">
            <label className="visually-hidden" htmlFor="site-filter">
              Filter sites
            </label>
            <input
              id="site-filter"
              ref={inputRef}
              className="filter-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onFilterKeyDown}
              placeholder="Filter sites"
              autoComplete="off"
              spellCheck={false}
            />
            <span className="filter-count" aria-live="polite">
              {q ? `${shown} / ${total}` : siteCount(total)}
            </span>
          </div>

          {groups.length === 0 ? (
            <p className="directory-empty">
              Nothing matches “{query.trim()}”.{' '}
              <button className="filter-reset" type="button" onClick={() => setQuery('')}>
                Clear
              </button>
            </p>
          ) : (
            <div className="directory-groups">
              {groups.map((group) => (
                <section className="group" key={group.id} aria-labelledby={`group-${group.id}`}>
                  <h2 className="group-title" id={`group-${group.id}`}>
                    {group.title}
                    <span>{group.entries.length}</span>
                  </h2>

                  <ul className="entry-list">
                    {group.entries.map((entry) => {
                      const index = indexOf.get(entry.href) ?? 0;
                      return (
                        <li
                          className="entry"
                          key={entry.href}
                          style={{ animationDelay: `${Math.min(index, 12) * 22}ms` } as CSSProperties}
                        >
                          <a
                            className="entry-link"
                            href={entry.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span className="entry-num">{String(index).padStart(2, '0')}</span>
                            <span className="entry-label">{entry.label}</span>
                            {entry.note ? <span className="entry-note">{entry.note}</span> : null}
                            <span className="entry-meta">
                              <span className="entry-domain">{entry.domain}</span>
                              <ArrowUpRightIcon className="entry-arrow" />
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
