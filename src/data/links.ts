export type LinkEntry = {
  /** Display name. */
  label: string;
  /** Destination URL. */
  href: string;
  /** Short host shown on the right, e.g. "github.com". */
  domain: string;
  /** One line of context. Keep it lowercase and short. */
  note?: string;
};

export type LinkGroup = {
  id: string;
  title: string;
  entries: LinkEntry[];
};

/** Shown in the page eyebrow. Update when the list changes. */
export const linksUpdated = 'Dec 2026';

/**
 * The directory. Order is curated, not alphabetical: put the sites you use
 * most at the top of each group. To add one, drop another object into a group.
 */
export const linkGroups: LinkGroup[] = [
  {
    id: 'development',
    title: 'Development',
    entries: [
      {
        label: 'GitHub',
        href: 'https://github.com/mojie12121',
        domain: 'github.com',
        note: 'code, issues, the usual',
      },
      {
        label: 'MDN',
        href: 'https://developer.mozilla.org',
        domain: 'developer.mozilla.org',
        note: 'web platform reference',
      },
      {
        label: 'npm',
        href: 'https://www.npmjs.com',
        domain: 'npmjs.com',
        note: 'packages and versions',
      },
      {
        label: 'Vercel',
        href: 'https://vercel.com',
        domain: 'vercel.com',
        note: 'deploys and previews',
      },
      {
        label: 'Cloudflare',
        href: 'https://dash.cloudflare.com',
        domain: 'dash.cloudflare.com',
        note: 'DNS, workers, cache',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    entries: [
      {
        label: 'Excalidraw',
        href: 'https://excalidraw.com',
        domain: 'excalidraw.com',
        note: 'quick diagrams',
      },
      {
        label: 'Regex101',
        href: 'https://regex101.com',
        domain: 'regex101.com',
        note: 'test and explain patterns',
      },
      {
        label: 'Squoosh',
        href: 'https://squoosh.app',
        domain: 'squoosh.app',
        note: 'image compression',
      },
      {
        label: 'TinyPNG',
        href: 'https://tinypng.com',
        domain: 'tinypng.com',
        note: 'shrink PNGs and JPEGs',
      },
      {
        label: 'CyberChef',
        href: 'https://gchq.github.io/CyberChef/',
        domain: 'gchq.github.io',
        note: 'data fiddling',
      },
      {
        label: 'Ray.so',
        href: 'https://ray.so',
        domain: 'ray.so',
        note: 'code screenshots',
      },
    ],
  },
  {
    id: 'reading',
    title: 'Reading',
    entries: [
      {
        label: 'Hacker News',
        href: 'https://news.ycombinator.com',
        domain: 'news.ycombinator.com',
        note: 'daily skim',
      },
      {
        label: 'Are.na',
        href: 'https://www.are.na',
        domain: 'are.na',
        note: 'visual research',
      },
      {
        label: 'Awwwards',
        href: 'https://www.awwwards.com',
        domain: 'awwwards.com',
        note: 'web design',
      },
      {
        label: 'Typewolf',
        href: 'https://www.typewolf.com',
        domain: 'typewolf.com',
        note: 'type pairings',
      },
      {
        label: 'Fonts In Use',
        href: 'https://fontsinuse.com',
        domain: 'fontsinuse.com',
        note: 'type in the wild',
      },
    ],
  },
  {
    id: 'daily',
    title: 'Daily',
    entries: [
      {
        label: 'YouTube',
        href: 'https://www.youtube.com',
        domain: 'youtube.com',
        note: 'videos and talks',
      },
      {
        label: 'Bilibili',
        href: 'https://www.bilibili.com',
        domain: 'bilibili.com',
        note: 'videos and streams',
      },
      {
        label: 'Douban',
        href: 'https://www.douban.com',
        domain: 'douban.com',
        note: 'books, films, music',
      },
      {
        label: 'Zhihu',
        href: 'https://www.zhihu.com',
        domain: 'zhihu.com',
        note: 'questions and answers',
      },
    ],
  },
];
