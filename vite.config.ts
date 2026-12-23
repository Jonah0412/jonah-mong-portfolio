import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: ['index.html', 'work.html', 'about.html', 'contact.html'] } },
  esbuild: { jsx: 'automatic' },
});
