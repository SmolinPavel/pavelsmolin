# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: hiring managers, recruiters and engineering leaders** evaluating Pavel Smolin for a full-time Staff-level product or AI engineering role. They arrive from LinkedIn, a CV link, a referral or search, often scanning on a phone between other candidates. Their job: decide in a few minutes whether he operates at Staff level, and find proof fast.

**Secondary: consulting clients**, mostly teams running or building AI products, developer platforms or fintech, looking for an architecture/reliability review, hands-on AI product engineering, or a fractional Staff engineer.

**Tertiary: readers** of the blog, mostly engineers arriving from search, who may become either of the above.

When the audiences pull in different directions, the hiring manager wins.

## Product Purpose

A personal site for a Staff-level product engineer who specializes in production AI systems. It exists to turn visitors into conversations: first interview requests for full-time Staff roles, then consulting leads, while the writing builds reputation and search traffic.

Success means:
- interview requests from recruiters and hiring managers
- consulting enquiries through the contact form or email
- blog readership and search rankings

## Positioning

Evidence, not a portfolio. The claims are backed by systems he owned end to end and still runs: Council (a multi-model AI product shipped solo on web, iOS and Android), a production latency gate with measured results, and this site itself. The writing comes from production data on those systems, not from summaries of other people's work.

## Operating Context

- Visitors compare him with other candidates or vendors, often in several tabs, often on mobile.
- Entry points: LinkedIn, CV, referrals, Google (en/ru/pl), RSS, links to individual posts.
- Conversion paths: contact page and form, the email address, LinkedIn, GitHub.
- Content is published through the `new-post` workflow: every post exists in en, ru and pl.

## Capabilities and Constraints

- Static Astro 7 site with Tailwind 4 and MDX, deployed on Cloudflare Pages.
- Pages: home, services, about, writing (blog index and posts), contact, 404, in three locales (`/`, `/ru/`, `/pl/`), plus RSS, sitemap and `llms.txt`.
- **Trilingual is mandatory**: every page and post exists in English, Russian and Polish; Russian and Polish copy is read by native speakers. Layouts must hold the longer Russian and Polish strings.
- Internal links stay inside the locale.
- Any email address in rendered HTML is wrapped in `<!--email_off-->` (Cloudflare obfuscation otherwise creates 404s).
- The site publicly claims 100 in all four Lighthouse categories on PageSpeed mobile (case study and blog post). Design changes that regress it contradict a published claim.
- A light/dark theme toggle exists.
- **Open (not confirmed):** whether Lighthouse 4×100, both themes and real-photos-only imagery are binding constraints for future redesigns. Ask before trading any of them away.

## Brand Commitments

- Name: Pavel Smolin. Title: Staff Product Engineer · AI Systems.
- Voice, as in the current copy: first person, direct, specific, numbers over adjectives, candid about trade-offs ("Evidence, not a portfolio", "Measure, then decide").
- Status line: available now for full-time Staff-level roles; limited remote consulting.
- Logo and favicons in `public/logo/` and `public/favicon*`.

## Evidence on Hand

- Case studies with real metrics in `src/i18n/translations/*.ts`: Council (3 models per session, one backend for web and mobile, Stripe + RevenueCat reconciled), the AI gate (82% of runs skip the planner wait, ~300 ms median, 0.94/1.00 precision/recall), this site (4 × 100 Lighthouse, 3.5 MB → <200 KB images).
- Council live: trycouncil.app, App Store, Google Play.
- 12 blog posts in `src/content/blog/{en,ru,pl}/`.
- Real travel portraits (San Francisco, Las Vegas, New York, Los Angeles) in `src/assets/`.
- Referral links (RevenueCat, Wise) on the about page, disclosed as referrals.
- **Absent, do not fabricate:** testimonials, client logos, employer names beyond what the copy says, salary or rate figures, download or revenue numbers.

## Product Principles

1. **Proof before claims.** Every assertion of seniority should sit next to something verifiable: a shipped product, a metric, a post.
2. **The hiring manager's two minutes.** Role, level, availability and the strongest evidence must be reachable without scrolling far or reading long paragraphs.
3. **The site is a case study.** Speed, accessibility and craft on this site are themselves evidence; they are not traded for decoration.
4. **Three languages are equal.** No locale is an afterthought.
5. **Writing compounds.** Posts are a long-term asset for search and reputation; reading comfort matters.

## Accessibility & Inclusion

Currently scores 100 on Lighthouse Accessibility; keep keyboard access, contrast and screen-reader labels at that level in all three locales.
