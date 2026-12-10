import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Inject preloads for the fonts each page paints with. The wordmark is the
 * largest element above the fold, so waiting for CSS to discover the font
 * causes a visible swap.
 */
function preloadFonts(): Plugin {
  let base = '/';

  return {
    name: 'preload-fonts',
    apply: 'build',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;

        const isLinks = ctx.path.startsWith('/links/');
        if (ctx.path !== '/index.html' && !isLinks) return html;

        const fonts = [
          'neo-euler',
          'jetbrains-mono-400',
          'jetbrains-mono-500',
          ...(isLinks ? ['gelasio-500'] : []),
        ];

        const tags = fonts
          .map((name) => Object.keys(ctx.bundle!).find((file) => file.includes(name)))
          .filter((file): file is string => Boolean(file))
          .map(
            (file) =>
              `<link rel="preload" href="${base}${file}" as="font" type="font/woff2" crossorigin>`,
          );

        return tags.length
          ? html.replace(
              '\n  </head>',
              `\n${tags.map((tag) => `    ${tag}`).join('\n')}\n  </head>`,
            )
          : html;
      },
    },
  };
}

export default defineConfig({
  base: '/r/',
  plugins: [react(), preloadFonts()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        links: 'links/index.html',
        notFound: '404.html',
      },
    },
  },
});
