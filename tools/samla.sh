#!/bin/bash
# Samlar ihop den färdiga sidan i _site/, precis som den publiceras.
# Används både av testerna och av deploy-flödet, så att det som testas är det som läggs ut.
set -euo pipefail
cd "$(dirname "$0")/.."

# Bara spelet, Bippos röstfiler och det som behövs för att installera det publiceras.
rm -rf _site
mkdir _site
python3 tools/bygg.py _site/index.html
cp manifest.webmanifest sw.js _site/
cp -r voice icons _site/

# Version yyyy.m.v: år, månad och löpnummer för ändringar i main den månaden.
# Datumet är när den senaste ändringen kom in i main, i svensk tid.
export TZ=Europe/Stockholm
YEAR=$(git log -1 --format=%cd --date=format-local:%Y)
MONTH=$(git log -1 --format=%cd --date=format-local:%-m)
DATE=$(git log -1 --format=%cd --date=format-local:%Y-%m-%d)
START=$(git log -1 --format=%cd --date=format-local:%Y-%m-01)
N=$(git log --first-parent --since="$START 00:00" --format=%H HEAD | wc -l | tr -d ' ')
VERSION="$YEAR.$MONTH.$N"
sed -i.bak "s/__VERSION__/$VERSION/g; s/__UPDATED__/$DATE/g" _site/index.html
rm _site/index.html.bak
grep -q "data-v=\"$VERSION\"" _site/index.html
echo "Version $VERSION, senast ändrad $DATE"
if [ -n "${GITHUB_OUTPUT:-}" ]; then echo "version=$VERSION" >> "$GITHUB_OUTPUT"; fi
