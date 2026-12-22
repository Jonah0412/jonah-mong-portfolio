import { defineConfig } from 'vite';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [tailwind()],
  build: { rollupOptions: { input: ['index.html', 'about.html', 'contact.html'] } },
  esbuild: { jsx: 'automatic' },
});
