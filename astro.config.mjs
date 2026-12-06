import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';

const site = process.env.SITE_URL || undefined;
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    mdx(),
    ...(site ? [sitemap({ filter: (page) => !new URL(page).pathname.endsWith('/404/') })] : []),
  ],
  vite: {
    plugins: [tailwind()],
    define: { 'import.meta.env.PORTFOLIO_LOCAL_REVIEW': JSON.stringify(!site) },
  },
});
