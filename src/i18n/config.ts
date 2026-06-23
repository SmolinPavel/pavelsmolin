export const locales = ['en', 'ru', 'pl'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  pl: 'Polski',
};

export const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale);

export const getLocaleFromUrl = (url: URL): Locale => {
  const [, segment] = url.pathname.split('/');
  return isLocale(segment) ? segment : defaultLocale;
};

export const stripLocale = (pathname: string): string => {
  const segments = pathname.split('/').filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  return `/${segments.join('/')}${pathname.endsWith('/') && segments.length ? '/' : ''}`;
};

export const getLocalizedPath = (locale: Locale, pathname = '/'): string => {
  const basePath = stripLocale(pathname);
  const normalized = basePath === '' ? '/' : basePath;
  if (locale === defaultLocale) return normalized;
  return normalized === '/' ? `/${locale}/` : `/${locale}${normalized}`;
};

export type AlternateLinks = Partial<Record<Locale, string>>;

export const getPageAlternates = (pathname: string): AlternateLinks =>
  Object.fromEntries(locales.map((locale) => [locale, getLocalizedPath(locale, pathname)])) as AlternateLinks;
