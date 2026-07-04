import { getCollection } from 'astro:content';
import { createBlogRss } from '../../lib/rss';

export async function GET(context: { site?: URL }) {
  return createBlogRss('pl', await getCollection('blog'), context.site);
}
