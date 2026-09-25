// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// Sitemap <lastmod> for blog posts, from each post's updatedDate ?? pubDate.
const postLastmod = new Map();
for (const locale of ['en', 'ru', 'pl']) {
  const dir = `./src/content/blog/${locale}`;
  for (const file of readdirSync(dir).filter((f) => /\.mdx?$/.test(f))) {
    const frontmatter = readFileSync(`${dir}/${file}`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const date = (/** @type {string} */ key) => frontmatter.match(new RegExp(`^${key}:\\s*['"]?([\\d-]+)`, 'm'))?.[1];
    const lastmod = date('updatedDate') ?? date('pubDate');
    const prefix = locale === 'en' ? '' : `/${locale}`;
    if (lastmod) postLastmod.set(`https://pavelsmolin.com${prefix}/blog/${file.replace(/\.mdx?$/, '')}/`, new Date(lastmod).toISOString());
  }
}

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
