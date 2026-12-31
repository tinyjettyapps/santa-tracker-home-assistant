#!/usr/bin/env bash
# Print release notes for a tag, grouped from Conventional Commit subjects since the previous tag.
set -euo pipefail

tag="$1"
repo="${GITHUB_REPOSITORY:-$(git remote get-url origin | sed -E 's#^(git@github\.com:|https://github\.com/)##; s#\.git$##')}"
prev=$(git describe --tags --abbrev=0 "$tag^" 2>/dev/null || true)
range="${prev:+$prev..}$tag"

section() {
  local lines
  lines=$(git log "$range" --no-merges --format=%s \
    | sed -nE "s/^$2(\(([^)]*)\))?!?: (.*)$/\2|\3/p" \
    | awk '{ i = index($0, "|"); scope = substr($0, 1, i - 1); desc = substr($0, i + 1);
             desc = toupper(substr(desc, 1, 1)) substr(desc, 2);
             print "- " (scope != "" ? "**" scope ":** " : "") desc }')
  if [ -n "$lines" ]; then
    printf '## %s\n%s\n\n' "$1" "$lines"
  fi
}

section "Features" feat
section "Fixes" fix
section "Performance" perf
section "Docs" docs

if [ -n "$prev" ]; then
  echo "**Full Changelog**: https://github.com/$repo/compare/$prev...$tag"
else
  echo "**Full Changelog**: https://github.com/$repo/commits/$tag"
fi
