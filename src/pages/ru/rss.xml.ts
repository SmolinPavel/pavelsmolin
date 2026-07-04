import { getCollection } from 'astro:content';
import { createBlogRss } from '../../lib/rss';

export async function GET(context: { site?: URL }) {
  return createBlogRss('ru', await getCollection('blog'), context.site);
}
