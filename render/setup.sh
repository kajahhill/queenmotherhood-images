#!/bin/bash
# One-time setup in a fresh cloud session: installs node-canvas next to qm_draw.js.
set -e
cd "$(dirname "$0")"
if [ ! -d node_modules/canvas ]; then
  npm init -y >/dev/null 2>&1 || true
  npm install --no-audit --no-fund canvas@3 >/dev/null 2>&1
fi
node -e "require('./qm_draw.js'); console.log('qm renderer ready')"
