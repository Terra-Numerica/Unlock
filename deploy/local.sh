#!/usr/bin/env bash
# Deploy to the internal server (lighttpd + systemd --user).
# Usage: deploy/local.sh user@host     Variables: APP_DIR=apps/unlock BASE_PATH=/unlock/
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${1:?usage: deploy/local.sh user@host}"
APP_DIR="${APP_DIR:-apps/unlock}"
BASE_PATH="${BASE_PATH:-/unlock/}"

STAGE="$(mktemp -d)"; trap 'rm -rf "$STAGE"' EXIT
git -C "$ROOT" archive HEAD backend | tar -x -C "$STAGE"        # runtime: versioned sources of backend/
"$ROOT/deploy/build-frontend.sh" "$BASE_PATH" "$STAGE/backend/public"

rsync -az --delete --exclude data/ --exclude node_modules/ "$STAGE/backend/" "$TARGET:$APP_DIR/"
ssh "$TARGET" "cd $APP_DIR && npm ci --omit=dev && systemctl --user restart unlock.service"
