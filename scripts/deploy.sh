#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

mode="${1:-deploy}"
worker_name="${WORKER_NAME:-$(node -p "require('./package.json').name")}"
compatibility_date="${COMPATIBILITY_DATE:-2026-12-28}"

if [[ ! "$worker_name" =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
  echo "Invalid worker name: '$worker_name'" >&2
  exit 1
fi

if [[ ! -d dist ]]; then
  echo "dist/ not found — run 'npm run build' first" >&2
  exit 1
fi

cat > wrangler.jsonc <<EOF
{
  "name": "$worker_name",
  "compatibility_date": "$compatibility_date",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
EOF

echo "--- generated wrangler.jsonc ---"
cat wrangler.jsonc

case "$mode" in
  deploy)  exec npx wrangler deploy ;;
  preview) exec npx wrangler preview ;;
  validate)
    node -e "JSON.parse(require('fs').readFileSync('wrangler.jsonc', 'utf8')); console.log('wrangler.jsonc is valid JSON')"
    ;;
  *) echo "Usage: $0 [deploy|preview|validate]" >&2; exit 2 ;;
esac
