#!/usr/bin/env bash
# Usage: review-state.sh <pr-number> [owner/repo]   (repo defaults to the current one)
# Prints the PR head and every UNRESOLVED review thread as JSON lines:
#   {"thread":"PRRT_…","comment":123,"author":"…","path":"…","line":12,"outdated":false,"url":"…","body":"…","replies":[…]}
# `comment` is the thread's first comment id; reply to it via
#   gh api repos/{owner}/{repo}/pulls/<pr>/comments/<comment>/replies -f body=…
# Codex's threads have author "chatgpt-codex-connector".
set -euo pipefail
pr=${1:?usage: review-state.sh <pr-number> [owner/repo]}
repo=${2:-$(gh repo view --json nameWithOwner --jq .nameWithOwner)}
# --paginate walks every page of review threads via $endCursor; the head line
# repeats once per page, hence the dedupe at the end.
gh api graphql --paginate -F owner="${repo%/*}" -F repo="${repo#*/}" -F pr="$pr" -f query='
query($owner:String!,$repo:String!,$pr:Int!,$endCursor:String){repository(owner:$owner,name:$repo){pullRequest(number:$pr){
  headRefOid
  reviewThreads(first:100,after:$endCursor){pageInfo{hasNextPage endCursor} nodes{id isResolved isOutdated path line originalLine
    comments(first:50){nodes{databaseId author{login} url body}}}}}}}' \
  --jq '.data.repository.pullRequest as $p
    | "head \($p.headRefOid)",
      ($p.reviewThreads.nodes[] | select(.isResolved | not)
        | {thread: .id, comment: .comments.nodes[0].databaseId,
           author: .comments.nodes[0].author.login, path, line: (.line // .originalLine),
           outdated: .isOutdated, url: .comments.nodes[0].url,
           body: .comments.nodes[0].body,
           replies: [.comments.nodes[1:][] | "\(.author.login): \(.body)"]}
        | tojson)' \
  | awk '!seen[$0]++'
