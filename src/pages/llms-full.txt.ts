import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../consts';
import { getPostAlternates, getPostPath, getPublishedPosts, toPlainMarkdown } from '../lib/blog';

// https://llmstxt.org — llms.txt is the map; this file is the full text of every English
// article, so an assistant can read the site in one request. Russian and Polish
// translations are linked per article instead of repeated.
const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const articles = getPublishedPosts(posts, 'en').map((post) => {
    const { title, description, pubDate, updatedDate, tags } = post.data;
    const translations = Object.entries(getPostAlternates(post, posts))
      .filter(([locale]) => locale !== 'en')
      .map(([locale, path]) => `${locale}: ${SITE_URL}${path}`);
    const meta = [
      `URL: ${SITE_URL}${getPostPath(post)}`,
      `Author: ${SITE_NAME}`,
      `Published: ${isoDate(pubDate)}${updatedDate ? ` · Updated: ${isoDate(updatedDate)}` : ''}`,
      `Tags: ${tags.join(', ')}`,
      ...(translations.length ? [`Translations: ${translations.join(' · ')}`] : []),
    ];
    return `# ${title}\n\n> ${description}\n\n${meta.join('\n')}\n\n${toPlainMarkdown(post.body).replace(/\]\(\//g, `](${SITE_URL}/`)}`;
  });
  const intro = [
    `# ${SITE_NAME} — full text of articles`,
    `> ${SITE_DESCRIPTION}`,
    `Index of the site, case studies and services: ${SITE_URL}/llms.txt`,
  ].join('\n\n');
  const body = [intro, ...articles].join('\n\n---\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
