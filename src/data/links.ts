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
    id: 'websites',
    title: 'Websites',
    entries: [
      {
        label: 'HARDWOOD',
        href: 'https://mojie12121.github.io/nba/',
        domain: 'mojie12121.github.io',
        note: 'NBA player database',
      },
      {
        label: '箱根駅伝',
        href: 'https://mojie12121.github.io/hakone-ekiden/',
        domain: 'mojie12121.github.io',
        note: '10 stages, 217.1 km',
      },
      {
        label: 'StyleKit',
        href: 'https://www.stylekit.top/zh',
        domain: 'stylekit.top',
        note: 'design styles and UI prompts',
      },
      {
        label: 'Protocol Explorer',
        href: 'https://protocol-explorer-alpha.vercel.app/',
        domain: 'protocol-explorer-alpha.vercel.app',
        note: 'packets decoded byte by byte',
      },
      {
        label: '江山时序',
        href: 'https://deanchen.me/jiangshan-map/',
        domain: 'deanchen.me',
        note: 'dynasties on a timeline map',
      },
      {
        label: 'DesignBookmark',
        href: 'https://designbookmark.com/',
        domain: 'designbookmark.com',
        note: 'animated UI + Claude prompts',
      },
      {
        label: 'scrolltide',
        href: 'https://scrolltide.co',
        domain: 'scrolltide.co',
        note: '600+ scroll and 3D snippets',
      },
      {
        label: 'snapblocks',
        href: 'https://snapblocks.site',
        domain: 'snapblocks.site',
        note: 'drop-in UI blocks',
      },
      {
        label: 'scrollshaders',
        href: 'https://scrollshaders.com',
        domain: 'scrollshaders.com',
        note: 'animated hero backgrounds',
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
        note: 'hand-drawn whiteboard',
      },
      {
        label: 'Astryx',
        href: 'https://github.com/meta/astryx',
        domain: 'github.com',
        note: "Meta's design system, agent ready",
      },
      {
        label: 'Cult UI',
        href: 'https://github.com/nolly-studio/cult-ui',
        domain: 'github.com',
        note: '150+ animated shadcn components',
      },
      {
        label: 'Lenso UI',
        href: 'https://ui.lenso.dev',
        domain: 'ui.lenso.dev',
        note: 'Apple-style React components',
      },
      {
        label: 'Diagram Design',
        href: 'https://github.com/cathrynlavery/diagram-design',
        domain: 'github.com',
        note: 'agent skill that draws diagrams',
      },
      {
        label: 'Obsidian Skills',
        href: 'https://github.com/kepano/obsidian-skills',
        domain: 'github.com',
        note: 'teach agents .md / .canvas / .base',
      },
      {
        label: 'Modern Web Guidance',
        href: 'https://github.com/GoogleChrome/modern-web-guidance',
        domain: 'github.com',
        note: 'keep agents on modern web APIs',
      },
      {
        label: 'Trazo',
        href: 'https://trazo.akoder.xyz',
        domain: 'trazo.akoder.xyz',
        note: 'crayon sticker SVG components',
      },
      {
        label: 'KOReader SimpleUI',
        href: 'https://github.com/joeseesun/qiaomu-simpleui',
        domain: 'github.com',
        note: 'cleaner KOReader shelf UI',
      },
      {
        label: 'Kiri',
        href: 'https://github.com/libracoder/kiri',
        domain: 'github.com',
        note: 'tiny Rust container runtime',
      },
    ],
  },
  {
    id: 'books',
    title: 'Books',
    entries: [
      {
        label: '深入理解 AI Agent',
        href: 'https://github.com/bojieli/ai-agent-book',
        domain: 'github.com',
        note: 'model + context + tools, in full',
      },
      {
        label: '深入理解 AI Infra',
        href: 'https://github.com/bojieli/ai-infra-book',
        domain: 'github.com',
        note: 'compute, memory and power costs',
      },
      {
        label: '神经网络与深度学习',
        href: 'https://github.com/nndl/nndl',
        domain: 'github.com',
        note: 'Qiu Xipeng, the dandelion book',
      },
      {
        label: 'Agentic Design Patterns',
        href: 'https://github.com/xindoo/agentic-design-patterns',
        domain: 'github.com',
        note: '21 agent patterns, CN translation',
      },
      {
        label: '强化学习的数学原理',
        href: 'https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning',
        domain: 'github.com',
        note: 'RL maths, all in a grid world',
      },
      {
        label: 'Hands-On Modern RL',
        href: 'https://github.com/walkinglabs/hands-on-modern-rl',
        domain: 'github.com',
        note: 'course: cart-pole to LLM alignment',
      },
    ],
  },
  {
    id: 'collections',
    title: 'Collections',
    entries: [
      {
        label: 'Awesome Beamer',
        href: 'https://github.com/lemoxiao/Awesome-Beamer-Collection',
        domain: 'github.com',
        note: '180 Beamer themes, CN + EN',
      },
      {
        label: 'LaTeX Part2',
        href: 'https://github.com/lemoxiao/Latex-Part2',
        domain: 'github.com',
        note: '105 templates, sorted by use',
      },
      {
        label: '数学书籍中译本',
        href: 'https://github.com/siqiliu-tsinghua/fan',
        domain: 'github.com',
        note: '10 maths books as LaTeX source',
      },
      {
        label: '鸟类贴纸库',
        href: 'https://github.com/alchaincyf/huashu-bird-sticker',
        domain: 'github.com',
        note: '11,064 bird stickers, CC BY 4.0',
      },
    ],
  },
];
