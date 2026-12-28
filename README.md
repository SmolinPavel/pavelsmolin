# pavelsmolin.com

Source of [pavelsmolin.com](https://pavelsmolin.com), the personal site and blog of Pavel Smolin, Staff Product Engineer working on production AI systems.

The site is itself a case study. It scores 100 in all four Lighthouse categories on PageSpeed mobile, ships in English, Russian and Polish, and every change goes through CI and an AI code review before it reaches `main`.

## Stack

- **[Astro 7](https://astro.build)**, fully static, with MDX for posts and Tailwind CSS 4 for styling
- **Cloudflare Pages** for hosting, plus one Pages Function (`functions/api/contact.js`) that sends the contact form through [Resend](https://resend.com)
- No client-side framework: a few small inline scripts for the theme toggle, the contact form and analytics

## How it is built

**Three equal locales.** Every page and post exists in `en`, `ru` and `pl` (`/`, `/ru/`, `/pl/`), with hreflang alternates, per-locale RSS feeds and sitemaps. A post is three files with the same name in `src/content/blog/{en,ru,pl}/`. `scripts/check-content.mjs` fails the build if a locale is missing or the `translationKey` and `language` fields drift.

**SEO and discoverability.** Per-page metadata, canonical URLs, Open Graph cards and JSON-LD (`Person`, `WebSite`, `BlogPosting`, `BreadcrumbList`) come from `src/components/SEO.astro` and the page components. The build merges the sitemap chunks into `/sitemap.xml` and adds `<lastmod>` from each post's dates (`astro.config.mjs`). It also serves `/llms.txt`. `npm run indexnow` pushes changed URLs to Bing and other IndexNow engines; its key is public by design.

**Performance.** Stylesheets are inlined, images go through Astro's `<Image>` as AVIF/WebP with explicit sizes, and fonts are self-hosted. Together they keep the pages at 4 × 100 on Lighthouse.

**Review loop.** CI (`.github/workflows/ci.yml`) runs the content check, `astro check` and a full build on every PR. Codex reviews each PR, and the repo's Claude Code skills (`.claude/skills/`) define how an AI agent addresses that review (`address-review`) and writes a post in all three languages in its own worktree (`new-post`). `CLAUDE.md` holds the rules both the agent and the reviewer follow.

## Layout

```text
src/
  pages/            routes; ru/ and pl/ mirror the English tree
  content/blog/     posts, one folder per locale
  i18n/             UI strings, case studies and locale config
  components/       SEO, header, footer, contact form, CTAs
  layouts/          the single base layout
  lib/              blog, RSS and breadcrumb helpers
functions/api/      Cloudflare Pages Function for the contact form
scripts/            content invariants and IndexNow submission
.claude/            Claude Code skills and agents used to work on the repo
```

## Running it

Requires Node 22.12 or newer.

```sh
npm install
npm run dev            # http://localhost:4321
npm run check:content  # en/ru/pl invariants
npm test               # contact function
npm run check          # astro check (types)
npm run build          # static build into dist/
```

The contact form needs a `RESEND_API_KEY` binding in Cloudflare (optionally `CONTACT_TO` and `CONTACT_FROM`). Without it, the function answers `503` and the rest of the site still works.

To block bots, create a [Turnstile](https://developers.cloudflare.com/turnstile/) widget and set both `PUBLIC_TURNSTILE_SITE_KEY` (read at build time) and the secret `TURNSTILE_SECRET_KEY`. Set them together: with only the secret, every submission is refused. With neither, the check is off.

## License

The code is MIT; the posts, copy, photos and CV are all rights reserved. See [LICENSE](LICENSE). The vendored [Impeccable](https://github.com/pbakaus/impeccable) design skill is Apache 2.0.
