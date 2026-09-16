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
- An advisory Gemini review (`.github/workflows/ai-review.yml`) posts a sticky "🤖 AI review" comment on each PR. Verify each finding, fix the valid ones, and reply on the PR with what was fixed or rejected and why.
- For blog posts, use the `new-post` skill (`.claude/skills/new-post/`): one worktree per post, en/ru/pl versions, same review loop.
