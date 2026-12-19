#!/usr/bin/env bash
# Build the Vite frontend.
# Usage: deploy/build-frontend.sh [BASE_PATH=/] [OUTDIR=backend/public]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BASE_PATH="${1:-/}"
OUTDIR="$(realpath -m "${2:-$ROOT/backend/public}")"

cd "$ROOT/frontend"
npm ci
BASE_PATH="$BASE_PATH" npm run build -- --outDir "$OUTDIR" --emptyOutDir
echo "Frontend built (base=$BASE_PATH) in $OUTDIR"
