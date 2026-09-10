import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Single global entry: src/styles/theme.css (imported once per Layout).
export default defineConfig({
  // Build output goes to ./build: ./dist holds generated tokens.css
  // (imported by theme.css) and the default outDir would wipe it.
  outDir: './build',
  vite: {
    plugins: [tailwindcss()],
  },
});
