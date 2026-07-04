import rss from '@astrojs/rss';
import type { CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/config';
import { useTranslations } from '../i18n/translations';
import { getPostPath, getPublishedPosts } from './blog';

export const createBlogRss = (locale: Locale, posts: CollectionEntry<'blog'>[], site?: URL) => {
  const t = useTranslations(locale);
  return rss({
    title: t.seo.blogTitle,
    description: t.seo.blogDescription,
    site: site ?? new URL('https://pavelsmolin.com'),
    items: getPublishedPosts(posts, locale).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      author: post.data.author,
      link: getPostPath(post),
    })),
  });
};
