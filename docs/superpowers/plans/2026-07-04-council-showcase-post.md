# Council Showcase Blog Post Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the blog's 3 generic essays with one long-form technical
case study of Council, and verify the site still builds cleanly.

**Architecture:** Delete the 5 obsolete MDX files (3 English + ru/pl of one
of them). Add one new English MDX post,
`src/content/blog/en/council-architecture.mdx`, satisfying the existing
`blog` content-collection schema in `src/content.config.ts`. No component,
routing, or schema changes — the existing `[...slug].astro` /
`getCollection('blog')` machinery picks the new post up automatically.

**Tech Stack:** Astro content collections (Zod schema), MDX (raw inline SVG
supported), no new dependencies.

## Global Constraints

- Schema (`src/content.config.ts`): `title` ≥ 8 chars, `description` 30-180
  chars, `language` one of `en|ru|pl`, `translationKey` ≥ 3 chars, `tags`
  non-empty array, `category` required string.
- English only for this post — no ru/pl translation yet (later pass).
- No fabricated code snippets — every code block in the post must trace to
  a real file in `council/` (paths cited below for anyone verifying).
- No new Mermaid/diagram tooling — diagram is inline SVG using the site's
  existing CSS custom properties (`#101317` ink, `#616871` muted, `#dfe3e8`
  line, `#efffc0` lime-soft, `#f4f1ea`/`#d9d4c8` for the dark synthesizer box).

---

### Task 1: Delete the obsolete posts

**Files:**
- Delete: `src/content/blog/en/typescript-boundaries.mdx`
- Delete: `src/content/blog/en/web3-ux.mdx`
- Delete: `src/content/blog/en/engineering-ai-products.mdx`
- Delete: `src/content/blog/ru/engineering-ai-products.mdx`
- Delete: `src/content/blog/pl/engineering-ai-products.mdx`

**Interfaces:**
- Produces: an empty `src/content/blog/{en,ru,pl}/` tree, ready for Task 2
  to add the new English post into.

- [ ] **Step 1: Delete the five files**

```bash
cd /Users/pavels/CODE/Business/pavelsmolin
rm src/content/blog/en/typescript-boundaries.mdx
rm src/content/blog/en/web3-ux.mdx
rm src/content/blog/en/engineering-ai-products.mdx
rm src/content/blog/ru/engineering-ai-products.mdx
rm src/content/blog/pl/engineering-ai-products.mdx
```

- [ ] **Step 2: Confirm no other file references the deleted slugs**

```bash
grep -rn "typescript-boundaries\|web3-ux\|engineering-ai-products" src/ || echo "no references found"
```

Expected: `no references found` (blog listing/detail pages read from
`getCollection('blog')` dynamically — already verified during design, this
step re-confirms after the delete).

- [ ] **Step 3: Verify the build survives zero posts**

```bash
npm run check
```

Expected: passes with no content-schema errors (an empty collection is
valid — the schema has no minimum post count).

- [ ] **Step 4: Commit**

```bash
git add -A src/content/blog
git commit -m "Remove placeholder blog posts ahead of Council case study"
```

---

### Task 2: Add the Council case-study post

**Files:**
- Create: `src/content/blog/en/council-architecture.mdx`

**Interfaces:**
- Consumes: nothing from Task 1 beyond an empty blog dir to add into.
- Produces: a `blog` collection entry with `translationKey:
  'council-architecture'`, `language: 'en'` — the key later ru/pl
  translations will reuse.

- [ ] **Step 1: Write the post**

Create `src/content/blog/en/council-architecture.mdx` with exactly this
content:

```mdx
---
title: 'How I Built Council: One Supabase Backend, Two Apps, Three AI Models'
description: 'A case study of Council: one Supabase backend behind a Next.js web app and an Expo mobile app, an SSE synthesis pipeline, and Stripe + RevenueCat reconciled into one subscription.'
language: 'en'
translationKey: 'council-architecture'
pubDate: 2026-07-04
author: 'Pavel Smolin'
category: 'Case Study'
tags: ['Next.js', 'TypeScript', 'React Native', 'Supabase', 'RevenueCat']
featured: true
---

Ask one AI model a hard question and you get an opinion. Ask three independent models the same question — without letting them see each other's answers — and reconcile the results, and you get something closer to a second-opinion panel. That's [Council](https://trycouncil.app): you type in a decision, three models each analyze it in isolation, and a synthesizer reconciles their takes into one recommendation, a consensus score, and an explicit breakdown of where the experts agree and where they split.

I built Council as a real product, not a demo. It's a Next.js 16 web app and a React Native mobile app — currently sitting in iOS and Android store review — with every account, session, and subscription reconciled through one Supabase backend. This is the architecture behind it: the parts that were genuinely interesting to build, and the ones that turned out to be quietly hard.

## What "council" means

By default, a council seats three free-tier models — GPT-5.5, Claude Opus 4.8, Gemini 3.1 Flash Lite — but three isn't a ceiling baked into the product, it's just the default bench size. The roster already includes Grok, DeepSeek, Llama, Mistral, and Qwen as selectable pro-tier models:

\`\`\`ts
export const SEAT_COUNT = 3;
export const MIN_SEATED = 2;

export const ROSTER: RosterModel[] = [
  { provider: "openai", model: "gpt-5.5", name: "GPT-5.5", tier: "free" },
  { provider: "anthropic", model: "claude-opus-4-8", name: "Claude Opus 4.8", tier: "free" },
  // ...
  { provider: "xai", model: "grok-4.3", name: "Grok 4.3", tier: "pro" },
  { provider: "deepseek", model: "deepseek-v4-pro", name: "DeepSeek V4 Pro", tier: "pro" },
];
\`\`\`

A council needs at least two takes to have anything to reconcile (\`MIN_SEATED\`), and the UI, validation, and synthesis all size themselves off \`SEAT_COUNT\` rather than a hardcoded "3" anywhere downstream. Adding a new provider is a matter of writing one runner function and adding roster entries — not touching the fan-out, the card grid, or the synthesis prompt. That's the groundwork for "more models soon" being a small change, not a rewrite.

## Architecture at a glance

<figure style="margin: 2.5rem 0;">
<svg viewBox="0 0 720 400" role="img" aria-labelledby="council-arch-title council-arch-desc" style="width: 100%; height: auto; font-family: inherit;">
  <title id="council-arch-title">Council system architecture</title>
  <desc id="council-arch-desc">A Next.js web app and an Expo React Native mobile app both call one Next.js API backed by a single Supabase project, which fans out to several LLM providers and reconciles their answers through a synthesizer.</desc>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#616871" />
    </marker>
  </defs>

  <rect x="30" y="20" width="290" height="60" rx="10" fill="#f6f7f8" stroke="#101317" stroke-width="1.5" />
  <text x="175" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="#101317">Next.js Web App</text>
  <text x="175" y="64" text-anchor="middle" font-size="12" fill="#616871">trycouncil.app</text>

  <rect x="400" y="20" width="290" height="60" rx="10" fill="#f6f7f8" stroke="#101317" stroke-width="1.5" />
  <text x="545" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="#101317">Expo / React Native</text>
  <text x="545" y="64" text-anchor="middle" font-size="12" fill="#616871">iOS + Android</text>

  <line x1="175" y1="80" x2="330" y2="110" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />
  <line x1="545" y1="80" x2="390" y2="110" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />

  <rect x="180" y="110" width="360" height="60" rx="10" fill="#efffc0" stroke="#101317" stroke-width="1.5" />
  <text x="360" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="#101317">Next.js API</text>
  <text x="360" y="154" text-anchor="middle" font-size="12" fill="#616871">Supabase — Auth · Postgres · RLS</text>

  <line x1="360" y1="170" x2="360" y2="200" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />

  <rect x="20" y="200" width="130" height="50" rx="8" fill="#fff" stroke="#dfe3e8" stroke-width="1.5" />
  <text x="85" y="230" text-anchor="middle" font-size="12.5" font-weight="600" fill="#101317">OpenAI</text>

  <rect x="165" y="200" width="130" height="50" rx="8" fill="#fff" stroke="#dfe3e8" stroke-width="1.5" />
  <text x="230" y="230" text-anchor="middle" font-size="12.5" font-weight="600" fill="#101317">Anthropic</text>

  <rect x="310" y="200" width="130" height="50" rx="8" fill="#fff" stroke="#dfe3e8" stroke-width="1.5" />
  <text x="375" y="230" text-anchor="middle" font-size="12.5" font-weight="600" fill="#101317">Google</text>

  <rect x="455" y="200" width="115" height="50" rx="8" fill="#fff" stroke="#dfe3e8" stroke-width="1.5" />
  <text x="512" y="230" text-anchor="middle" font-size="12.5" font-weight="600" fill="#101317">xAI</text>

  <rect x="585" y="200" width="115" height="50" rx="8" fill="#fff" stroke="#dfe3e8" stroke-width="1.5" />
  <text x="642" y="223" text-anchor="middle" font-size="12.5" font-weight="600" fill="#101317">DeepSeek</text>
  <text x="642" y="238" text-anchor="middle" font-size="10.5" fill="#616871">+ more</text>

  <line x1="85" y1="250" x2="330" y2="280" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />
  <line x1="230" y1="250" x2="345" y2="280" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />
  <line x1="375" y1="250" x2="375" y2="280" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />
  <line x1="512" y1="250" x2="405" y2="280" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />
  <line x1="642" y1="250" x2="420" y2="280" stroke="#616871" stroke-width="1.5" marker-end="url(#arrow)" />

  <rect x="200" y="280" width="320" height="65" rx="10" fill="#101317" />
  <text x="360" y="308" text-anchor="middle" font-size="14" font-weight="700" fill="#f4f1ea">Synthesizer (Claude)</text>
  <text x="360" y="328" text-anchor="middle" font-size="11.5" fill="#d9d4c8">consensus score · agreements · divergences</text>

  <text x="360" y="378" text-anchor="middle" font-size="12" fill="#616871">↓ streamed back to whichever client asked, as Server-Sent Events</text>
</svg>
<figcaption style="text-align: center; color: #616871; font-size: 0.85rem; margin-top: 0.75rem;">One Supabase-backed API serves both clients and fans out to every model on the board.</figcaption>
</figure>

One Supabase project is the single source of truth — auth, the Postgres tables, row-level security — for both clients. The Next.js app isn't just the web frontend; it's the API every client calls, including the mobile app. React Native never talks to Supabase or the model providers directly — it calls the same \`/api/council\` route the browser does.

## Streaming three experts into one answer

\`POST /api/council\` returns \`text/event-stream\`, not a single JSON blob. A council can take ten to twenty seconds — three model calls plus a synthesis pass — and a fake progress bar over a blocking request is a worse experience than showing what's actually happening:

\`\`\`ts
type CouncilEvent =
  | { type: "expert"; index: number; provider: string; name: string; status: "done" | "error"; error?: string }
  | { type: "stage"; index: number }        // 0-4, cumulative synthesis checklist
  | { type: "done"; result: CouncilResult } // final event
  | { type: "error"; message: string; details?: unknown };
\`\`\`

Each provider call is independently wrapped — one failing expert doesn't take down the run. Every provider runner returns an \`ExpertResult\` with \`answer: null\` and an \`error\` string instead of throwing, and the synthesizer proceeds from whichever subset actually responded. If Gemini times out, the client gets an \`expert\` event with \`status: "error"\` for that card, and the final result carries a \`warnings\` entry instead of a fatal failure.

This is also where TypeScript earns its keep. A provider SDK's response is \`unknown\` until it's been through a parser that validates the expected shape (\`{recommendation, confidence, reasoning}\`) and returns a narrow, trusted type. Nothing downstream — the SSE writer, the card grid, the synthesis prompt — touches a raw provider response. It touches a value that's already been checked once, at the one place a bad shape could actually get in.

## One identity, two apps

Both clients authenticate against the same Supabase project (Google and Apple OAuth), but Council doesn't require an account to try it — anonymous visitors get a UUID cookie that scopes their questions and quota. When someone signs in, their anonymous history gets reassigned to the new account in one query:

\`\`\`ts
export async function claimSessions(
  userId: string,
  anonId: string
): Promise<{ claimed: number }> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("sessions")
    .update({ user_id: userId })
    .eq("anon_id", anonId)
    .is("user_id", null)
    .select("id");

  if (error) throw error;
  return { claimed: data?.length ?? 0 };
}
\`\`\`

No merge UI, no "import your history" step — the browser that asked the questions is the identity, until a real account claims it.

## Share without an account

Every completed council is persisted to a \`sessions\` table with either a \`user_id\` or an \`anon_id\`, and is readable by anyone with the link — \`/s/[id]\` on web, a \`council://s/[id]\` deep link on mobile — with no sign-in required to view it. The privacy boundary isn't a permissions check scattered through the route; it's that the public read path only ever selects public columns:

\`\`\`ts
export async function getPublicSession(id: string): Promise<{
  question: string;
  result: CouncilResult;
  createdAt: string;
  discoverable: boolean;
} | null> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("sessions")
    .select("question, result, created_at, discoverable")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data
    ? { question: data.question, result: data.result as CouncilResult, createdAt: data.created_at, discoverable: data.discoverable }
    : null;
}
\`\`\`

\`user_id\` and \`anon_id\` simply never appear in the query, so there's no code path that can leak them to a public page. Sharing a result also grants a one-time bonus of a few extra free questions — enough to reward the action without turning it into a farmable loop. And a session owner can opt a result into \`discoverable\`, which feeds a background job that lists it in the sitemap — real user-generated conversations becoming indexable pages is a small piece of programmatic SEO growing out of a product feature rather than a separate content effort.

## Two payment providers, one truth

Council sells the same subscription through two stores: Stripe on web, RevenueCat on mobile (wrapping Apple's and Google's in-app purchases). Whichever store a person paid through, "is this account Pro" needs exactly one answer, so both webhooks write into the same table:

\`\`\`ts
export interface SubscriptionRow {
  userId: string;
  status: "active" | "expired";
  provider: "stripe" | "revenuecat";
  providerSubId: string | null;
  stripeCustomerId: string | null;
  currentPeriodEnd: string | null;
}
\`\`\`

The RevenueCat webhook is a small state machine over Apple/Google's purchase lifecycle events, mapped onto the same \`upsertSubscription\` call the Stripe webhook uses:

\`\`\`ts
const GRANT_ACCESS = new Set(["INITIAL_PURCHASE", "RENEWAL", "UNCANCELLATION"]);
const REVOKE_ACCESS = new Set(["EXPIRATION"]);

if (GRANT_ACCESS.has(type)) {
  await upsertSubscription({
    userId: app_user_id,
    status: "active",
    provider: "revenuecat",
    providerSubId: original_purchase_id ?? null,
    currentPeriodEnd: expiration_at_ms ? new Date(expiration_at_ms).toISOString() : null,
  });
}
\`\`\`

Every quota check and paywall decision in the app reads this one table — it never has to know or care which store a given user paid through. The one gotcha worth flagging for anyone doing the same: RevenueCat's native module isn't available in Expo Go, only in a real dev build, which means purchase testing can't happen in the fastest local loop — budget for that when planning a mobile subscription rollout. Crypto payments are next on the roadmap, as a third provider reconciled into this same table rather than a parallel system.

## One Supabase project, two independently-coded clients

It would be easy to overclaim here, so to be precise: the web app and the mobile app don't share a code package. There's no monorepo workspace linking them — \`mobile/\` has its own \`analytics.ts\`, its own API types, written independently rather than imported from the root \`lib/\`. What's actually shared is the Supabase project itself (schema, RLS policies, and the single Postgres source of truth) and the API contract: the mobile app is just another client hitting the same \`/api/council\`, the same session-claim endpoint, the same subscription state. The two codebases mirror each other's conventions — event names, quota rules, auth flow — by discipline, documented side by side in each app's own guidance file, not by a shared import. For a two-app product built solo, that turned out to be the right amount of coupling: one backend that can't drift, two clients that can evolve at their own pace.

## Shipping cross-platform, solo

The web app deploys to Vercel. The mobile app builds through Expo's EAS Build pipeline for both the iOS and Android binaries — as of this post, both are sitting in store review. CI runs lint, typecheck, and the test suite for the web app, plus a typecheck pass for the mobile app, on every push, so a change to the shared API contract can't silently break the client that isn't in front of you while you're working.

## Try it

Council is live at [trycouncil.app](https://trycouncil.app) — the iOS and Android apps are pending store review and should follow shortly. If you're building something that needs this same shape — a web app, a mobile app, one backend, real subscriptions, shipped end to end — that's the kind of project I take on. [Get in touch](/contact) if you want help taking a product from zero to production, full-cycle, across web and mobile.
```

- [ ] **Step 2: Verify the schema accepts it and the site builds**

```bash
cd /Users/pavels/CODE/Business/pavelsmolin
npm run check
npm run build
```

Expected: both succeed with no Zod schema errors (title/description length,
required `category`/`tags`, valid `language` enum) and no MDX compile
errors (the inline SVG/figure must parse as valid MDX — if `astro check`
flags unclosed tags or invalid attribute syntax, fix the SVG markup and
re-run).

- [ ] **Step 3: Spot-check the rendered page**

```bash
npm run dev &
sleep 3
curl -s http://localhost:4321/blog/council-architecture/ | grep -o "How I Built Council[^<]*" | head -1
curl -s http://localhost:4321/blog/council-architecture/ | grep -c "<svg"
kill %1
```

Expected: first command prints the title text (confirms the route
resolves and renders); second prints `1` (confirms the diagram made it
into the HTML, not stripped by the MDX processor).

- [ ] **Step 4: Commit**

```bash
git add src/content/blog/en/council-architecture.mdx
git commit -m "Add Council architecture case study as the new showcase post"
```

---

### Task 3: Confirm the blog index and homepage reflect the change

**Files:**
- No file changes — verification only.

**Interfaces:**
- Consumes: the collection state left by Tasks 1-2 (exactly one post,
  English, `featured: true`).

- [ ] **Step 1: Check the blog index shows exactly the new post**

```bash
curl -s http://localhost:4321/blog/ | grep -o "How I Built Council[^<]*" | head -1
```

(Restart the dev server first if Task 2's was killed: `npm run dev &
sleep 3`.) Expected: the title appears; no leftover reference to
TypeScript/Web3/AI-engineering posts appears in the same output.

- [ ] **Step 2: Check the homepage's featured-post section, if any**

```bash
grep -n "getCollection\|featured" src/components/pages/HomePage.astro
```

If this shows the homepage pulling `featured` posts from the collection,
load `http://localhost:4321/` and confirm the new post's title renders
there too. If the homepage doesn't reference the blog collection at all,
this step is a no-op — note that and move on.

- [ ] **Step 3: Stop the dev server**

```bash
kill %1 2>/dev/null || pkill -f "astro dev" || true
```
