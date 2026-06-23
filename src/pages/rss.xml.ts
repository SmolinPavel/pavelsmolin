import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getPostPath, getPublishedPosts } from '../lib/blog';

export async function GET(context: { site?: URL }) {
  const posts = getPublishedPosts(await getCollection('blog'), 'en');
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site ?? new URL('https://pavelsmolin.com'),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      author: post.data.author,
      link: getPostPath(post),
    })),
  });
}
