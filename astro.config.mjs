import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://blutkompass.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: { defaultLocale:'de', locales:['de','en','es'],routing:{prefixDefaultLocale:false} },
  integrations:[sitemap({filter:(page)=>!page.endsWith('/404/')&&!page.includes('/privacy/')&&!page.includes('/impressum/')&&!page.includes('/datenschutz/')})],
  vite:{ plugins:[tailwindcss()],build:{assetsInlineLimit:0} },
});
