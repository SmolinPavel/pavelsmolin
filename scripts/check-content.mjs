// Content invariants the Astro schema can't express:
// every post exists in en/ru/pl under the same filename, and all three
// share the translationKey (which must match the filename).
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = 'src/content/blog';
const LOCALES = ['en', 'ru', 'pl'];
const errors = [];

const files = {};
for (const locale of LOCALES) {
  files[locale] = new Set((await readdir(join(ROOT, locale))).filter((f) => /\.mdx?$/.test(f)));
}

const all = new Set(LOCALES.flatMap((l) => [...files[l]]));
for (const file of [...all].sort()) {
  for (const locale of LOCALES) {
    if (!files[locale].has(file)) {
      errors.push(`${file}: missing ${locale} version`);
      continue;
    }
    const source = await readFile(join(ROOT, locale, file), 'utf8');
    const frontmatter = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const key = frontmatter.match(/^translationKey:\s*['"]?([^'"\n]+)['"]?/m)?.[1];
    const language = frontmatter.match(/^language:\s*['"]?([^'"\n]+)['"]?/m)?.[1];
    const slug = file.replace(/\.mdx?$/, '');
    if (key !== slug) errors.push(`${locale}/${file}: translationKey '${key}' should be '${slug}'`);
    if (language !== locale) errors.push(`${locale}/${file}: language '${language}' should be '${locale}'`);
  }
}

if (errors.length) {
  console.error(`Content check failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content check passed: ${all.size} posts × ${LOCALES.length} locales.`);
