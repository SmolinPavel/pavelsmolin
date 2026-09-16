// Cheap advisory PR review: sends the PR diff to Gemini and keeps one
// sticky comment on the PR up to date. Run by .github/workflows/ai-review.yml.
import { execFileSync } from 'node:child_process';

const { GEMINI_API_KEY, GH_TOKEN, PR_NUMBER } = process.env;
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash';
const MAX_DIFF_CHARS = 200_000;
const MARKER = '<!-- ai-review -->';

if (!GEMINI_API_KEY) {
  console.log('::notice::GEMINI_API_KEY is not set; skipping AI review.');
  process.exit(0);
}
if (!GH_TOKEN || !PR_NUMBER) throw new Error('GH_TOKEN and PR_NUMBER are required');

const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const pr = JSON.parse(gh('pr', 'view', PR_NUMBER, '--json', 'title,body,headRefOid'));
let diff = gh('pr', 'diff', PR_NUMBER);
const truncated = diff.length > MAX_DIFF_CHARS;
if (truncated) diff = diff.slice(0, MAX_DIFF_CHARS);

const prompt = `You review pull requests for pavelsmolin.com, a static Astro 7 site (MDX blog + Tailwind 4) published in English, Russian and Polish.

House rules to enforce:
- Every post exists as src/content/blog/{en,ru,pl}/<slug>.mdx with identical translationKey (= slug), pubDate, tags, heroImage and featured flag; only title, description, category, heroImageAlt and body are translated.
- description is 30–180 characters; title at least 8.
- The three language versions must say the same thing: flag facts, numbers, links or sections present in one language but missing or different in another.
- Russian and Polish must read as natural native prose, not literal translation; flag clear grammar errors.
- Internal links in ru/pl posts point to the /ru/ or /pl/ version of the page.
- Images referenced from MDX exist in the diff or already in the repo (you only see the diff; flag only obviously broken paths).
- For code changes: correctness bugs, broken i18n routes, SEO regressions (canonical, hreflang, sitemap, noindex), accessibility.

Output GitHub-flavoured markdown:
1. First line exactly one of: "**Verdict: looks good**" or "**Verdict: changes suggested**".
2. Then a numbered list of findings, most important first. Each: \`file:line\` (line in the new file), the problem, and a concrete fix. Skip praise, style nits and anything you are not reasonably sure about. At most 10 findings.
3. If there are no findings, write "No issues found." after the verdict.

PR title: ${pr.title}
PR description:
${pr.body || '(none)'}

Diff${truncated ? ` (truncated to the first ${MAX_DIFF_CHARS} characters)` : ''}:
\`\`\`diff
${diff}
\`\`\``;

const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
  {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2 },
    }),
  },
);
if (!response.ok) {
  throw new Error(`Gemini ${MODEL} returned ${response.status}: ${await response.text()}`);
}
const data = await response.json();
const review = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim();
if (!review) throw new Error(`Gemini returned no text: ${JSON.stringify(data).slice(0, 2000)}`);

const usage = data.usageMetadata ?? {};
const body = `${MARKER}
### 🤖 AI review (${MODEL})

${review}

<sub>Advisory review of ${pr.headRefOid.slice(0, 7)}${truncated ? ' · diff truncated' : ''} · ${usage.promptTokenCount ?? '?'} in / ${usage.candidatesTokenCount ?? '?'} out tokens · updated on every push</sub>`;

const repo = process.env.GITHUB_REPOSITORY;
const comments = JSON.parse(gh('api', '--paginate', '--slurp', `repos/${repo}/issues/${PR_NUMBER}/comments`)).flat();
const existing = comments.find((c) => c.body?.startsWith(MARKER));
if (existing) {
  gh('api', '--method', 'PATCH', `repos/${repo}/issues/comments/${existing.id}`, '-f', `body=${body}`);
} else {
  gh('api', '--method', 'POST', `repos/${repo}/issues/${PR_NUMBER}/comments`, '-f', `body=${body}`);
}
console.log(review);
