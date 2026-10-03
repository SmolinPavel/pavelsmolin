import type { CollectionEntry } from 'astro:content';
import type { AlternateLinks, Locale } from '../i18n/config';
import { getLocalizedPath } from '../i18n/config';

export type BlogPost = CollectionEntry<'blog'>;

export const getPostSlug = (post: BlogPost): string => {
  const segments = post.id.split('/');
  return segments.length > 1 ? segments.slice(1).join('/') : segments[0];
};

export const getPostPath = (post: BlogPost): string =>
  getLocalizedPath(post.data.language, `/blog/${getPostSlug(post)}/`);

export const getPublishedPosts = (posts: BlogPost[], locale?: Locale): BlogPost[] =>
  posts
    .filter((post) => !post.data.draft && (!locale || post.data.language === locale))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

export const getPostAlternates = (post: BlogPost, posts: BlogPost[]): AlternateLinks =>
  Object.fromEntries(
    posts
      .filter((candidate) => !candidate.data.draft && candidate.data.translationKey === post.data.translationKey)
      .map((candidate) => [candidate.data.language, getPostPath(candidate)]),
  ) as AlternateLinks;

// Same-locale posts sharing the most tags; the stable sort keeps newest first among ties.
export const getRelatedPosts = (post: BlogPost, posts: BlogPost[], limit = 3): BlogPost[] => {
  const shared = (candidate: BlogPost) => candidate.data.tags.filter((tag) => post.data.tags.includes(tag)).length;
  return getPublishedPosts(posts, post.data.language)
    .filter((candidate) => candidate.id !== post.id)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
};

export const getReadingTime = (body = ''): number => {
  const plainText = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#_*`>\[\](){}|-]/g, ' ');
  const words = plainText.trim().split(/\s+/u).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
};

export const formatPostDate = (date: Date, locale: Locale): string =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
