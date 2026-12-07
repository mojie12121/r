import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/r/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        links: 'links/index.html',
      },
    },
  },
});
