// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://quinsdev.github.io',
  base: '/cda-girardota',
  vite: { plugins: [tailwindcss()] },
});
