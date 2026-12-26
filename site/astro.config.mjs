// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Blog post dates for sitemap lastmod. Posts live in ../content/blog (English)
// and ../content/blog/es (Spanish); frontmatter carries slug, date and updated.
// Without lastmod, search engines get no recrawl priority signal and new post
// pairs wait on manual indexing requests.
function blogLastmod() {
  const map = new Map();
  const root = fileURLToPath(new URL('../content/blog', import.meta.url));
  for (const [dir, prefix] of [[root, '/blog/'], [path.join(root, 'es'), '/es/blog/']]) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const head = fs.readFileSync(path.join(dir, file), 'utf8').split('---')[1] ?? '';
      const slug = head.match(/^slug:\s*'?([^'\n]+)'?/m)?.[1]?.trim();
      const updated = head.match(/^updated:\s*'?(\d{4}-\d{2}-\d{2})'?/m)?.[1];
      const date = head.match(/^date:\s*'?(\d{4}-\d{2}-\d{2})'?/m)?.[1];
      if (slug && (updated || date)) map.set(`${prefix}${slug}/`, updated || date);
    }
  }
  return map;
}
const lastmodByPath = blogLastmod();

// qa (default) builds carry noindex, a closed robots.txt and the review banner.
// Set PUBLIC_DEPLOY_ENV=production only for the www.dipriva.com build.
const isProduction = process.env.PUBLIC_DEPLOY_ENV === 'production';

export default defineConfig({
  site: 'https://www.dipriva.com',
  // One URL form everywhere: canonicals, sitemap, hreflang and internal links
  // all end in a slash, which is what the static host serves without a redirect.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline the stylesheet so first paint never waits on a CSS request.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      // Keep noindexed pages (404, private intake forms, social profile pages) out of the sitemap.
      filter: (page) => !['/404', '/client_form/', '/es/formulario-de-cliente/', '/instagram/', '/facebook/'].some((p) => page.includes(p)),
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
      // Real lastmod for blog posts from frontmatter; other pages stay unset
      // rather than claiming a change date the build cannot prove.
      serialize: (item) => {
        const lastmod = lastmodByPath.get(new URL(item.url).pathname);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2'],
            weight: '400 900',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2'],
            weight: '400 900',
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
    define: {
      'import.meta.env.PUBLIC_IS_PRODUCTION': JSON.stringify(isProduction),
    },
  },
});
