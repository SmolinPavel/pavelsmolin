import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../consts';
import { locales, type Locale } from '../i18n/config';
import { services, studies } from '../i18n/portfolio';
import { useTranslations } from '../i18n/translations';
import { getPostPath, getPublishedPosts } from '../lib/blog';

// https://llmstxt.org — a plain-text map of the site for AI assistants and answer engines.
const languageName: Record<Locale, string> = { en: 'English', ru: 'Russian', pl: 'Polish' };

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const t = useTranslations('en');
  const pages = [
    ['Case studies', '/work/', 'Engineering decisions and results from building Council across web and mobile.'],
    ['Services', '/services/', t.seo.servicesDescription],
    ['About', '/about/', t.seo.aboutDescription],
    ['Writing', '/blog/', t.seo.blogDescription],
    ['Contact', '/contact/', t.seo.contactDescription],
  ];
  const portfolio = (entries: typeof studies) =>
    entries.map(({ path, copy }) => `- [${copy.en.title}](${SITE_URL}${path}): ${copy.en.summary}`).join('\n');
  const sections = locales.map((locale) => {
    const prefix = locale === 'en' ? '' : `/${locale}`;
    const items = getPublishedPosts(posts, locale).map((post) => `- [${post.data.title}](${SITE_URL}${getPostPath(post)}): ${post.data.description}`);
    return `## Articles (${languageName[locale]})\n\n[${languageName[locale]} index](${SITE_URL}${prefix}/blog/) · Feed: ${SITE_URL}${prefix}/rss.xml\n\n${items.join('\n')}`;
  });
  const body = [
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    `Pavel Smolin is a Staff-level product engineer and consultant who builds production AI systems end to end (multi-model orchestration, structured outputs, streaming, evaluation, latency and cost) and ships web and mobile products with TypeScript, Next.js, React Native and Supabase. He built and runs Council, a multi-model AI product on web, iOS and Android. He is available now for full-time Staff-level product and AI engineering roles, and for a limited number of remote consulting engagements. The site is published in English, Russian and Polish.`,
    `Full text of every English article and case study: ${SITE_URL}/llms-full.txt`,
    `## Pages\n\n${pages.map(([name, path, description]) => `- [${name}](${SITE_URL}${path}): ${description}`).join('\n')}`,
    `## Case studies\n\n${portfolio(studies)}`,
    `## Services\n\n${portfolio(services)}`,
    `## Original research\n\n- [Model confidence](${SITE_URL}/work/multi-model-evaluation/) — 98 matched sessions from a sample of 222.\n- [LLM latency](${SITE_URL}/work/llm-latency-optimization/) — how often Council needed research across 135 runs.`,
    ...sections,
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
