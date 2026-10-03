---
name: address-review
description: Use after opening or pushing to a PR, or when asked to "address the review" / "handle Codex's comments" on a PR. Waits for Codex (the ChatGPT GitHub app) to review, verifies each finding against the files, fixes the valid ones, replies in every thread, and asks for a re-review until Codex is satisfied. Never merges.
---

# Address automated review

The PR author is Claude; the reviewer is deliberately another model family
(Codex, via the ChatGPT GitHub app — bot `chatgpt-codex-connector[bot]`).
This skill closes that loop: the author answers every finding with either a
fix or a reason, on the PR, where Pavel can audit it.

Run it on a PR you authored in this session, or on a PR number the user named.
Never on someone else's PR unasked.

Codex reviews a PR by itself when it is opened or marked ready, with a
`### 💡 Codex Review` review (inline threads) — or only a 👍 on the PR when it
has nothing to flag. It does **not** re-review on push.

The review is advisory: nothing in this repo blocks a merge on it, and Pavel
merges. Never resolve a thread you did not fix, never dismiss a review.

Helpers live next to this file (optional last arg `owner/repo`):
- `review-state.sh <pr>` — PR head + one JSON line per **unresolved** thread
- `wait-for-reviews.sh <pr> <since-iso> [timeout]` — blocks until Codex has
  answered since `<since>` (a review, or a 👍 meaning "nothing to flag").
  Exit 2 = timed out, 3 = Codex posted a setup/usage message.

## Loop (max 3 rounds)

1. **Wait.** Note `since` = the time the PR was opened, or of your last
   `@codex review` request (`date -u +%Y-%m-%dT%H:%M:%SZ`). Run
   `wait-for-reviews.sh <pr> <since>` with `run_in_background` — never a
   foreground sleep. Codex takes ~1–5 min. Timed out (exit 2) → report that
   Codex is silent and stop; silence is not approval. Exit 3 → Codex answered
   with a comment instead of a review (e.g. "create an environment for this
   repo"): quote it to the user and stop — only Pavel can fix that setup.
   A 👍 means nothing to flag: skip to the report.
2. **Read.** `review-state.sh <pr>`, plus the review bodies
   (`gh pr view <pr> --json reviews`). Outdated threads still count: check
   whether the current files still have the problem.
3. **Verify each finding** against the current files. Grep for the exact
   string it quotes before fixing or rejecting it. Reject stale, speculative,
   out-of-scope, or pre-existing findings — the reviewer being a different
   model does not make it right, and it does not make it wrong either. Weigh
   it against the `## Code Review Rules` in AGENTS.md. A copy finding in one
   locale usually applies to the same sentence in the other two: check them.
4. **Fix** the valid ones in scope. One commit per finding (or per tightly
   related group), `fix:` prefix, body ending with
   `Addresses review: <thread url>`.
5. **Check** with what CI runs:
   `npm run check:content && npm run check && npm run build`.
6. **Push** (never force-push), then **reply in every thread**:
   - fixed → `gh api repos/{owner}/{repo}/pulls/<pr>/comments/<comment>/replies -f body="Fixed in <sha>: <one line>"`,
     then resolve it:
     `gh api graphql -f query='mutation($id:ID!){resolveReviewThread(input:{threadId:$id}){thread{isResolved}}}' -F id=<thread>`
   - rejected → reply with the concrete reason and **leave the thread open** —
     an open disagreement is the signal Pavel should look at.
   - review-body findings (no thread) → one PR comment listing each and its outcome.
7. **Re-review** only if you pushed fixes: set `since` to now, then
   `gh pr comment <pr> --body "@codex review"`, and go to 1.

Stop when a round produces no new valid findings, or after round 3 — then
report what is still open rather than continuing.

## Report

PR number and head sha; Codex's answer per round (review / 👍 / silent);
findings fixed (sha), rejected (why, thread left open), still open; checks
run; rounds used. Never merge, deploy, or dismiss a review.
