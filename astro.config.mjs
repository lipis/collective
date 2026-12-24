import { defineConfig } from 'astro/config';

// The deploy workflow passes the real GitHub Pages address in SITE and BASE.
export default defineConfig({
  site: process.env.SITE || 'https://lipis.github.io',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'el', locales: ['el', 'en'] },
});
