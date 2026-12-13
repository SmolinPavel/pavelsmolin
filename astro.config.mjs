// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Sitemap <lastmod> for blog posts, from each post's updatedDate ?? pubDate.
const postLastmod = new Map();
for (const locale of ['en', 'ru', 'pl']) {
  const dir = `./src/content/blog/${locale}`;
  for (const file of readdirSync(dir).filter((f) => /\.mdx?$/.test(f))) {
    const frontmatter = readFileSync(`${dir}/${file}`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const date = (/** @type {string} */ key) => frontmatter.match(new RegExp(`^${key}:\\s*['"]?([\\d-]+)`, 'm'))?.[1];
    const lastmod = date('updatedDate') ?? date('pubDate');
    const prefix = locale === 'en' ? '' : `/${locale}`;
    if (!lastmod) continue;
    postLastmod.set(`https://pavelsmolin.com${prefix}/blog/${file.replace(/\.mdx?$/, '')}/`, new Date(lastmod).toISOString());
    // A blog index changes whenever one of its posts does.
    const indexUrl = `https://pavelsmolin.com${prefix}/blog/`;
    const newest = new Date(lastmod).toISOString();
    if (!postLastmod.has(indexUrl) || postLastmod.get(indexUrl) < newest) postLastmod.set(indexUrl, newest);
  }
}

// @astrojs/sitemap only writes sitemap-index.xml + sitemap-N.xml chunks (the index stays,
// it is what Search Console has). Bing and IndexNow look for /sitemap.xml, so merge the
// chunks into one urlset there. Runs after the sitemap integration's own build:done hook.
/** @type {import('astro').AstroIntegration} */
const sitemapXml = {
  name: 'sitemap-xml',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      const chunks = readdirSync(out).filter((f) => /^sitemap-\d+\.xml$/.test(f)).sort();
      if (chunks.length === 0) throw new Error('sitemap-xml: no sitemap-N.xml chunks to merge');
      const bodies = chunks.map((f) => readFileSync(`${out}/${f}`, 'utf8'));
      const head = bodies[0].match(/^[\s\S]*?<urlset[^>]*>/)?.[0];
      if (!head) throw new Error('sitemap-xml: unexpected sitemap chunk format');
      const urls = bodies.map((b) => b.match(/<url>[\s\S]*<\/url>/)?.[0] ?? '').join('');
      writeFileSync(`${out}/sitemap.xml`, `${head}${urls}</urlset>`);
      logger.info(`sitemap.xml created from ${chunks.length} chunk(s)`);
    },
  },
};

export default defineConfig({
  site: 'https://pavelsmolin.com',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ru: 'ru', pl: 'pl' },
      },
      serialize(item) {
        const lastmod = postLastmod.get(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    sitemapXml,
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru', 'pl'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson',
      cssVariable: '--font-atkinson',
      fallbacks: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/atkinson-regular.woff'],
            weight: 400,
            style: 'normal',
            display: 'swap',
          },
          {
            src: ['./src/assets/fonts/atkinson-bold.woff'],
            weight: 700,
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      weights: [500],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
