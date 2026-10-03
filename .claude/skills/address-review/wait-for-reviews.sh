#!/usr/bin/env bash
# Usage: wait-for-reviews.sh <pr-number> <since-iso8601> [timeout-seconds, default 1200] [owner/repo]
# Blocks until Codex (chatgpt-codex-connector[bot]) has answered for work
# requested at/after <since>:
#   - a Codex review submitted >= since, or
#   - a Codex 👍 ("nothing to flag") created >= since on the PR or on any
#     "@codex review" comment.
# Any other Codex comment >= since (e.g. "create an environment for this
# repo") is a blocker, not an answer: it is printed and the wait ends.
# Exit 0 = answered, 2 = timed out, 3 = Codex replied with a comment instead
# of reviewing (setup/usage problem).
set -uo pipefail
pr=${1:?pr}; since=${2:?since}; timeout=${3:-1200}
repo=${4:-$(gh repo view --json nameWithOwner --jq .nameWithOwner)}
# GitHub timestamps are UTC "…Z" and are compared as strings below, which is
# only chronological when <since> has the same shape. Refuse anything else.
if ! [[ $since =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$ ]]; then
  echo "since must be UTC like 2026-09-17T12:33:05Z (date -u +%Y-%m-%dT%H:%M:%SZ), got: $since" >&2
  exit 64
fi
bot='chatgpt-codex-connector[bot]'
end=$((SECONDS + timeout))
while :; do
  codex=$( { gh api "repos/$repo/pulls/$pr/reviews" --paginate \
               --jq ".[] | select(.user.login == \"$bot\" and .submitted_at >= \"$since\") | \"review of \(.commit_id)\"";
             gh api "repos/$repo/issues/$pr/reactions" --paginate \
               --jq ".[] | select(.user.login == \"$bot\" and .content == \"+1\" and .created_at >= \"$since\") | \"+1 on the PR\"";
             for c in $(gh api "repos/$repo/issues/$pr/comments" --paginate \
                          --jq '.[] | select(.body|test("@codex review")) | .id'); do
               gh api "repos/$repo/issues/comments/$c/reactions" \
                 --jq ".[] | select(.user.login == \"$bot\" and .content == \"+1\" and .created_at >= \"$since\") | \"+1 on comment $c\"";
             done; } 2>/dev/null | head -1)
  if [ -n "$codex" ]; then echo "codex answered: $codex"; exit 0; fi
  blocker=$(gh api "repos/$repo/issues/$pr/comments" --paginate \
              --jq ".[] | select(.user.login == \"$bot\" and .created_at >= \"$since\") | .body" 2>/dev/null | head -5)
  if [ -n "$blocker" ]; then echo "CODEX BLOCKED: $blocker"; exit 3; fi
  if [ $SECONDS -ge $end ]; then echo "TIMEOUT: Codex has not answered since $since"; exit 2; fi
  sleep 30
done
