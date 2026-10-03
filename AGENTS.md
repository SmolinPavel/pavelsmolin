## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Workflow

- Every change lands through a PR against `main` — don't merge branches locally. CI (`.github/workflows/ci.yml`) runs `npm run check:content`, `npm run check` and `npm run build`; run the same three before pushing.
- **Code review**: Codex (the ChatGPT GitHub app, configured in Codex settings, not Actions) reviews every PR when it is opened or marked ready — a `### 💡 Codex Review` with inline threads, or just a 👍 when it has nothing to flag. It does **not** re-review on push; comment `@codex review` to ask again. **After opening a PR, run the `address-review` skill** (`.claude/skills/address-review/`): it waits for Codex, fixes or answers every finding in its thread, and requests the re-review.
- For blog posts, use the `new-post` skill (`.claude/skills/new-post/`): one worktree per post, en/ru/pl versions, same review loop.

## Code Review Rules

Types and the build are CI's job; flag only these repo-specific risks.

- **Every post exists in en, ru and pl** under the same filename, and a content change to one locale needs the matching change in the other two. A fix applied to one language only is a bug.
- **Russian and Polish copy is read by native speakers.** Flag grammar, case and agreement errors and calques from English, quoting the exact string.
- **Internal links stay inside the locale**: `/ru/...` and `/pl/...` in those files, no prefix in English.
- **Any email address in rendered HTML is wrapped in `<!--email_off-->`**; Cloudflare's obfuscation otherwise creates a `/cdn-cgi/l/email-protection` link that Search Console reports as a 404.
- **Frontmatter `description` is 30–180 characters**, and `translationKey` equals the filename.
