import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xn--80aaokakccdecijs2f.xn--p1ai',
  trailingSlash: 'always',
  integrations: [sitemap()], // <-- ДОБАВИЛИ ЭТУ СТРОКУ
  vite: {
    plugins: [tailwindcss()],
  },
});