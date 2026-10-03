# SEO Improvements — Status & Next Steps

_Last updated: 2026-10-03_

A living reference for pavelsmolin.com's SEO/launch work. Update this file as items get done or new ones come up — it's meant to be picked back up in a future session without re-deriving context.

## GA4 + GSC snapshot — 2026-10-03 (5 Jul – 2 Oct)

- GA4: 97 users · 232 sessions · 955 views · 0 key events. Sessions by channel: Direct 145, Referral 47 (mostly `trycouncil.app`), Organic Search 20, AI Assistant 6. Views per user is 9.85 (13.7 on `/blog/`), so own visits likely inflate these — no internal-traffic filter confirmed yet.
- GSC: 14 clicks · 647 impressions · 2.2% CTR · avg position 14.8 (data through 29 Sep, so the 25 Sep title rewrites are not measurable yet)
- Localized posts outrank English: MCP post pos 18.4 (EN, 133 impr) vs 6.1 (RU) / 4.7 (PL); Google Play post pos 7.6 (PL, 54 impr, 2 clicks) / 7.2 (RU), EN version outside the top 30 pages
- `claude revenuecat mcp` / `revenuecat claude` at pos 2–3 from a section of the MCP post; Supabase MCP queries still at pos 34–53
- `address poisoning scam` still pos ~73 in EN, 0 clicks on 31 impressions — stop chasing the EN head term; PL version sits at pos 9.6
- Acted on: RU/PL titles of the MCP post made query-shaped (EN was done 25 Sep); its three setup H2s renamed to "How to add the X MCP server to Claude Code" in all locales, plus a one-line `claude mcp add` for Supabase; Google Play post retitled around "12 testers for 14 days" in all locales; related-articles block added to every post page (6 of 10 EN posts had no links to other posts). Re-check these positions in early November.

## GSC snapshot — 2026-09-25 (last 3 months, web)

- 11 clicks · 531 impressions · 2.1% CTR · avg position 16.3; 33 pages indexed
- Top pages by impressions: `/` 147 (pos 8.7), `/blog/claude-code-mcps-council/` 122 (pos 19.2), `/about/` 72, `/contact/` 42 (0 clicks)
- Queries: `pavel smolin` 27 impr at pos 3.0 but 0 clicks (likely searchers looking for the namesake writer, see `павел смолин писатель`); `address poisoning scam(s)` 19 impr at pos ~73; `claude code supabase mcp` / `how to add supabase mcp to claude code` at pos 34–53
- Not indexed: 3 × noindex (the RSS feeds, intentional), 1 × redirect (expected), 1 × 404 `/cdn-cgi/l/email-protection` (fixed in PR #3 — click "Validate fix" in GSC)
- Acted on: EN titles of the address-poisoning and Council-MCP posts rewritten to match those queries; `BlogPosting` gained `image` + named `author`; sitemap gained `<lastmod>` for posts. Re-check positions for those two queries around mid-October.

## Done — technical SEO foundation

- [x] Dynamic per-page title/description, canonical URLs, OG/Twitter cards, JSON-LD (`Person` + `WebSite`) — `src/components/SEO.astro`
- [x] Full hreflang/x-default alternates across `en`/`ru`/`pl` — `src/i18n/config.ts`, `src/lib/blog.ts`
- [x] `@astrojs/sitemap` with i18n locale map, generates `sitemap-index.xml` + per-locale sitemaps with correct hreflang
- [x] `robots.txt` present and correct
- [x] Blog inline images converted from raw 456KB–1.3MB PNGs to Astro `<Image>` WebP (30-48KB) with explicit width/height (no CLS)
- [x] `heroImage` wired end-to-end: `BaseLayout` → `SEO.astro` `image` prop; Council post uses a purpose-built 1200×630 `opengraph-image.png`
- [x] JSON-LD `Person.sameAs` → LinkedIn + GitHub
- [x] `BreadcrumbList` structured data on About/Services/Contact/Blog-index/Blog-post
- [x] `site.webmanifest` using previously-unused icon assets, linked from `SEO.astro`
- [x] Locale-specific RSS feeds (`/rss.xml`, `/ru/rss.xml`, `/pl/rss.xml`), RSS `<link>` tag is locale-aware
- [x] Render-blocking CSS eliminated — `astro.config.mjs` `build.inlineStylesheets: 'always'`
- [x] Hero image `sizes` attributes corrected to account for `Container`'s padding (were claiming `100vw`, actual render width is narrower); added smaller responsive breakpoints; since then further tuned (AVIF format, lower quality, `min()`-based sizes) independently — current state is good, don't re-touch without re-measuring first

## Done — reach & infra

- [x] Internal linking: "Field notes" section on `/services` linking to `/blog/`, reusing Home's existing pattern
- [x] "Recent work" (E-E-A-T) section on `/services` using concrete facts from the Council case study, linking to the post
- [x] GA4 wired via `src/components/Analytics.astro`, gated on `PUBLIC_GA_MEASUREMENT_ID` env var (currently `G-7J7E3D8GCV`); since further optimized to defer loading `gtag.js` until first user interaction or a few seconds after load, so it no longer competes with initial render
- [x] GA4 property created, Measurement ID set in Cloudflare Pages env vars, confirmed live
- [x] Google Search Console: `pavelsmolin.com` domain property verified
- [x] Cloudflare "Managed robots.txt" (AI Crawl Control) toggle turned **off** — confirmed via `curl` that `GPTBot`/`ClaudeBot`/`Google-Extended`/etc. are no longer disallowed
- [x] Live PageSpeed check run on blog post: Performance 92, Accessibility 96, Best Practices 100, SEO 100 (pre-CSS-inlining and pre-image-sizing fixes — worth re-running now)

## Next steps (roughly in priority order)

- [ ] **Re-run PageSpeed Insights** on Home and the blog post now that CSS inlining + hero image `sizes`/format fixes are deployed — confirm the render-blocking and oversized-image flags are actually gone in production, not just in the local build
- [ ] **Submit sitemap in Google Search Console** — Sitemaps section, submit `sitemap-index.xml` (confirm this was actually done — instructions were given but not verified as completed)
- [ ] **Bing Webmaster Tools** — verify (can import directly from GSC in one click), near-zero effort
- [ ] **Google Rich Results Test** on the live blog post URL — confirm `BlogPosting` + `BreadcrumbList` parse cleanly with no errors
- [ ] **Distribution push** — the biggest remaining lever. Now that analytics + Search Console are live, push the Council case study out:
  - Show HN (title + link, optional first comment) — ask for drafts when ready
  - dev.to / Hashnode cross-post with `canonical_url` pointing back to `pavelsmolin.com` (avoids duplicate-content issues, keeps link equity)
  - Relevant subreddits / X threads, respecting each community's self-promo norms
- [ ] **Content cadence** — publish on a regular rhythm; freshness and depth compound more than any further on-page tweak at this point
- [ ] **Multilingual content** — `ru`/`pl` infrastructure is solid but only the one post is translated; translate future posts too if there's real audience intent in those markets
- [ ] **Cookie consent decision for GA4** — flagged, not resolved. If EU traffic is meaningful, revisit whether a consent banner is needed given your GA4 configuration
- [ ] **README.md cleanup** — still unmodified `create-astro` boilerplate; cosmetic, not SEO, but worth doing before the repo is more publicly visible
- [ ] **Core Web Vitals field data** — GSC's Core Web Vitals report and PageSpeed's "real user experience" panel both need real traffic volume (~28 days) before they populate; nothing to action, just check back once there's traffic

## Explicitly decided against (don't re-litigate without new information)

- `Organization`/`ProfessionalService` JSON-LD — redundant with the existing `Person` node for a solo-consultant site, no rich-result payoff
- Fabricated testimonials — the "recent work" section deliberately uses only verifiable facts from the Council post instead

## Reference

- Live domain: `https://pavelsmolin.com`
- GA4 Measurement ID: `G-7J7E3D8GCV` (in `.env` locally, gitignored; in Cloudflare Pages env vars for production)
- Deploy target: Cloudflare Pages (dashboard/Git-integration based, no `wrangler.toml` in repo)
- Blog post used as the current growth/distribution asset: `/blog/council-architecture/`
