#!/bin/bash
# Usage: render/publish_image.sh FILE [FILE...]
# Copies finished images into images/YYYY-MM/ in this repo, commits, pushes, and prints each public URL
# (https://raw.githubusercontent.com/kajahhill/queenmotherhood-images/main/images/YYYY-MM/NAME).
# Zapier "WordPress: Upload Media" (file = that URL) then copies it into the WordPress Media Library.
set -e
REPO="$(cd "$(dirname "$0")/.." && pwd)"
M=$(TZ=America/New_York date +%Y-%m)
mkdir -p "$REPO/images/$M"
for f in "$@"; do cp "$f" "$REPO/images/$M/"; done
cd "$REPO"
git add images
git -c user.name="Queen Motherhood" -c user.email="queenhillbooks@gmail.com" commit -qm "Images $(TZ=America/New_York date +%F)" || true
for i in 1 2 3; do git -c push.negotiate=true push -q origin HEAD:main && break || { sleep 5; git pull -q --rebase origin main || true; }; done
sleep 3
for f in "$@"; do
  u="https://raw.githubusercontent.com/kajahhill/queenmotherhood-images/main/images/$M/$(basename "$f")"
  code=$(curl -s -o /dev/null -w "%{http_code}" "$u")
  echo "$code $u"
done
