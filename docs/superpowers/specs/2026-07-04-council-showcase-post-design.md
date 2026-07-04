# Council showcase blog post — design

## Goal

Replace the blog's current generic essays with one long-form technical case
study about Council (https://trycouncil.app), Pavel's live multi-LLM
decision-making product (Next.js 16 web app + Expo/React Native mobile app,
shared Supabase backend). Purpose: SEO outreach + personal-brand proof of
depth across Next.js, TypeScript, React Native, Supabase, and RevenueCat.
English only for now; ru/pl translations come later.

## Cleanup (delete, all in `src/content/blog/`)

- `en/typescript-boundaries.mdx`
- `en/web3-ux.mdx`
- `en/engineering-ai-products.mdx`
- `ru/engineering-ai-products.mdx`
- `pl/engineering-ai-products.mdx`

After deletion, grep `src/pages/{,ru/,pl/}blog/` and the homepage for any
hardcoded slug references to these posts (unlikely — blog index/detail pages
use `getCollection('blog')` — but verify, since a stale reference would 404
in production) and check `rss.xml.ts` builds cleanly with zero posts in the
interim.

## New post

**File:** `src/content/blog/en/council-architecture.mdx`
(`translationKey: 'council-architecture'`)

**Frontmatter:**
- `title`: "How I Built Council: One Supabase Backend, Two Apps, Three AI Models"
  (working title — may tighten during writing, must stay 8-180 char per schema)
- `description`: ~150-170 chars, SEO-facing summary mentioning Next.js,
  Supabase, React Native
- `category`: "Case Study"
- `tags`: `['Next.js', 'TypeScript', 'React Native', 'Supabase', 'RevenueCat']`
- `pubDate`: 2026-07-04
- `featured: true`

**Length/format:** long-form, ~1800-2500 words, structured with `##`
headings, a handful of short real code snippets (pulled from actual files —
not fabricated), and one inline architecture diagram near the top.

**Diagram:** inline SVG (not Mermaid) — the site has no Mermaid rendering
pipeline set up and adding one is unwarranted scope for a single diagram;
raw SVG needs no new dependency, renders identically everywhere, and can
reuse the site's own design tokens (`--color-ink #101317`, `--color-muted
#616871`, `--color-line #dfe3e8`, `--color-violet #6d5dfc`) so it looks
native to the blog rather than pasted-in. Content: Next.js web + Expo/RN
mobile both pointing at one Supabase-backed API, fanning out to N LLM
providers, reconciled by a synthesizer back into one result.

### Section outline

1. **What Council does** — the hook: one model's answer is an opinion;
   three independent models (GPT/Claude/Gemini by default) reconciled by a
   synthesizer into a consensus score + agreements/divergences is closer to
   a second opinion panel. Note the roster already includes Grok, DeepSeek,
   Llama, Mistral, and Qwen as selectable pro-tier models today — the
   3-expert default isn't a ceiling, it's a starting bench — which is real
   groundwork for "soon: more providers" rather than a bare promise.

2. **Architecture at a glance** — the SVG diagram, plus a short paragraph:
   one Supabase project is the single source of truth (auth, Postgres,
   RLS) for both clients; the Next.js app is both the web frontend and the
   API every client (including mobile) calls.

3. **Streaming three experts into one answer** — `POST /api/council`
   returns `text/event-stream`, not one JSON blob, so the UI shows real
   progress (`expert` / `stage` / `done` events) instead of a fake timer.
   TypeScript's real job here: every provider SDK response is untrusted
   until `parseExpertAnswer` validates it into a strict `ExpertResult` at
   the boundary — a live example of parse-don't-trust, which is the one
   idea worth carrying over from the deleted `typescript-boundaries` post.

4. **One identity, two apps** — Supabase auth (Google/Apple OAuth) shared
   by both clients; anonymous UUID-cookie sessions that get claimed and
   reassigned to the account on sign-in, so someone can run a council
   before ever creating an account.

5. **Share without an account** — every run persists to `sessions` and is
   publicly readable by UUID (`/s/[id]` on web, `council://s/[id]` deep
   link on mobile) — link-based sharing that needs no auth on the reading
   side, plus the one-time share-bonus quota bump for the sharer. Called
   out as its own section per user request — sharing architecture is a
   common point of interest.

6. **Two payment providers, one truth** — Stripe webhooks (web) and
   RevenueCat webhooks (mobile) both upsert into one `subscriptions` row
   per user, so "is this account Pro" has a single answer regardless of
   which store took the payment. Mention crypto payments as a planned
   third provider on the roadmap (accurate framing: planned, not shipped).

7. **One Supabase project, two independently-coded clients** — corrected
   framing per user feedback: there is no shared code package/workspace
   between `/` and `mobile/` (verified: no npm workspaces, mobile has its
   own `analytics.ts`/`api/types.ts`, not imports from root `lib/`). What's
   shared is the backend, the DB schema/RLS, and the API contract; the two
   clients mirror each other's conventions by discipline, documented side
   by side in each app's CLAUDE.md. Framed honestly rather than overclaiming
   a monorepo-style shared package.

8. **Shipping cross-platform solo** — Next.js on Vercel (`npm run
   deploy:web`), Expo/EAS Build for the mobile binaries, CI running
   lint+typecheck+tests for web and typecheck for mobile on every push to
   main. Current status: both the iOS and Android builds are in store
   review.

9. **Close / CTA** — try trycouncil.app; note iOS/Android apps are pending
   store review; invite readers to the contact page, explicitly offering
   to help take a product from zero to production across web + mobile
   (full-cycle build, Pavel's own case study being the proof).

### Code snippets to pull from real source (not invented)

- SSE event union from `SPEC.md` (`expert` / `stage` / `done` / `error`)
- `lib/subscriptions.ts` — `SubscriptionRow` shape / provider union
  (`"stripe" | "revenuecat"`) and the upsert call
- `lib/roster.ts` — a trimmed excerpt showing a couple of `RosterModel`
  entries across providers (openai/anthropic/google plus one of
  xai/deepseek) to back the "already built for more providers" claim
- Sessions/sharing: the `/s/[id]` route contract from `SPEC.md`

## Out of scope

- ru/pl translations of the new post (later pass)
- Any changes to the Council app itself
- Mermaid/diagram tooling additions
