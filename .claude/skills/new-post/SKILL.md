---
name: new-post
description: Use when writing, adding or substantially revising a blog post on pavelsmolin.com — "write a post about X", "new article", "draft a post from these notes", "update the X post". Runs the post in its own git worktree so several posts can be written in parallel, produces the en/ru/pl versions, verifies locally, opens a PR and addresses the CI + AI review before handing over.
---

# New post

One post = one worktree = one branch = one PR. Never commit posts to `main`
directly and never merge a post branch locally — the PR is where CI and the
AI review run, and Pavel merges.

Argument: the topic, notes, or source material. If the angle or audience is
unclear, ask once before writing; otherwise go.

## 1. Isolate

Pick a kebab-case slug (it becomes the URL, filename and `translationKey`).

```bash
git fetch origin main
git worktree add ../pavelsmolin-<slug> -b blog/<slug> origin/main
cd ../pavelsmolin-<slug> && npm ci
```

Work only inside that worktree from here on (use `EnterWorktree` if
available). Other posts may be in progress in sibling worktrees — don't touch
them.

## 2. Write — match the house pattern

Read one or two recent posts in `src/content/blog/en/` first for voice and
structure (first person, concrete numbers, no hype, short paragraphs, a
contact CTA at the end when it fits).

Create all three files with the same filename:
`src/content/blog/{en,ru,pl}/<slug>.mdx`.

Frontmatter (schema in `src/content.config.ts`):

- Identical across languages: `translationKey: '<slug>'`, `pubDate`, `tags`,
  `featured`, `heroImage`, `socialImageFit`.
- Per language: `language`, `title` (≥ 8 chars), `description` (30–180
  chars — count them), `category` (en `Guide` → ru `Руководство`; copy the
  translation from an existing post in that category), `heroImageAlt`.
- `pubDate`: ask if the publish date isn't given; don't default to today
  silently.

Russian and Polish are rewritten as native prose, not translated line by
line. Internal links point to the localised route (`/ru/blog/<slug>/`,
`/pl/contact/`); English has no prefix.

Hero image: `src/assets/blog/<slug>/hero.png`, referenced as
`../../../assets/blog/<slug>/hero.png`. Look at existing heroes for the
style (site palette, Atkinson font). If you can't produce a good one, ask
Pavel rather than shipping a placeholder.

## 3. Verify before pushing

All three must pass:

```bash
npm run check:content && npm run check && npm run build
```

Then look at it: `astro dev --background`, open `/blog/<slug>/`,
`/ru/blog/<slug>/`, `/pl/blog/<slug>/` (Playwright or curl for status + a
screenshot of the en page), confirm the hero renders and the language
switcher links resolve. `astro dev stop` when done.

## 4. PR

Commit (message: `feat: add post on <topic>` with a body summarising the
angle), push, and open a PR against `main` with a short summary, the three
URLs, and the publish date.

## 5. Close the review loop — this is the part that earns trust

Wait for both checks (`gh pr checks <n> --watch`):

- **CI** red → fix, push, repeat.
- **AI review** (sticky comment "🤖 AI review", updated on every push):
  for each finding, verify it against the files. Fix the valid ones in a
  commit that references the finding (`fix: ... (AI review #2)`). For ones
  you reject, say why. Then reply once on the PR with a short
  fixed / rejected-because list. Don't blindly apply suggestions — the
  reviewer is a cheap model and sees only the diff.

Hand over when CI is green and every finding is answered. Report the PR URL.
Don't merge. After Pavel merges, the `merged` skill cleans up the worktree.
