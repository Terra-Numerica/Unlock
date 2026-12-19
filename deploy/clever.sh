#!/usr/bin/env bash
# Deploy to Clever Cloud, pushing only what is needed at runtime:
#   - git subtree split of backend/ (server code + package.json)
#   - plus one commit adding the built frontend (backend/public, not versioned)
# The push is done by the Clever CLI (`clever deploy`) on the linked application (clever link).
# Usage: deploy/clever.sh
# Variables: CC_ALIAS=<app alias, if several apps are linked>  BASE_PATH=/
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ALIAS_OPT=(); [ -z "${CC_ALIAS:-}" ] || ALIAS_OPT=(--alias "$CC_ALIAS")
BASE_PATH="${BASE_PATH:-/}"
cd "$ROOT"

command -v clever >/dev/null || { echo "Clever CLI not found (npm i -g clever-tools)." >&2; exit 1; }
[ -f .clever.json ] || { echo "Application not linked: run 'clever link <app_id>' at the repo root." >&2; exit 1; }
[ -z "$(git status --porcelain -- backend frontend)" ] || {
  echo "Uncommitted changes in backend/ or frontend/: commit them first." >&2; exit 1; }

WORK="$(mktemp -d)"; SPLIT="deploy-split-$$"; DEPLOY="deploy-cc-$$"
cleanup() { git worktree remove --force "$WORK" 2>/dev/null || true; git branch -D "$SPLIT" "$DEPLOY" >/dev/null 2>&1 || true; }
trap cleanup EXIT

"$ROOT/deploy/build-frontend.sh" "$BASE_PATH" "$WORK-public"
git subtree split --prefix=backend -b "$SPLIT" >/dev/null
git worktree add --detach "$WORK" "$SPLIT" >/dev/null
rm -rf "$WORK/public"; mv "$WORK-public" "$WORK/public"
git -C "$WORK" add -f public
git -C "$WORK" commit -q -m "Frontend build $(git describe --always --dirty)"
echo "Content to push:"; git -C "$WORK" ls-files | grep -v '^public/' ; echo "public/ ($(git -C "$WORK" ls-files public | wc -l) files)"
# clever deploy pushes a local branch: point one at the deployment commit
git branch -f "$DEPLOY" "$(git -C "$WORK" rev-parse HEAD)"
clever deploy "${ALIAS_OPT[@]}" --branch "$DEPLOY" --force
