#!/usr/bin/env bash
# Single entry point for building the site and its search index.
# The CI workflow calls this script; all build logic lives here, never in YAML.
#
# Environment:
#   BASE_PATH - sub path the site is served from. Default: /hen+
set -euo pipefail

cd "$(dirname "$0")/.."

export BASE_PATH="${BASE_PATH:-/hen+}"

if [ ! -d node_modules ]; then
  npm ci
fi

npm run build

echo "Build complete with BASE_PATH=${BASE_PATH}"
