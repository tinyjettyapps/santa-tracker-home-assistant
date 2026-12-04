#!/usr/bin/env bash
# Downloads pinned Google Santa Tracker art (CC BY 4.0) and Natural Earth countries
# (public domain), then builds frontend/assets/world.svg and labels.json.
# Usage: scripts/fetch_assets.sh [simplify-percent]
set -euo pipefail

SANTA_SHA=2abbe519a55bd4d4a451e9281950d8642e1f6567
NE_SHA=ca96624a56bd078437bca8184e78163e5039ad19
SIMPLIFY=${1:-30%}

ROOT=$(cd "$(dirname "$0")/.." && pwd)
ASSETS="$ROOT/frontend/assets"
TMP="$ROOT/.tmp/assets"
SANTA="https://raw.githubusercontent.com/google/santa-tracker-web/$SANTA_SHA/static/img"
NE="https://raw.githubusercontent.com/nvkelso/natural-earth-vector/$NE_SHA/geojson/ne_50m_admin_0_countries.geojson"

mkdir -p "$ASSETS/sleigh" "$TMP"

fetch() { curl -fsSL --retry 3 -o "$2" "$1"; }

for dir in n ne e se s sw w nw; do
  for layer in back santa front; do
    fetch "$SANTA/sleigh/sleigh-$dir-$layer.svg" "$ASSETS/sleigh/sleigh-$dir-$layer.svg"
  done
done
for file in effects.svg chimney0.gif chimney1.gif; do
  fetch "$SANTA/sleigh/$file" "$ASSETS/sleigh/$file"
done
fetch "$SANTA/tracker/northpole.png" "$ASSETS/northpole.png"
fetch "$SANTA/tracker/marker.png" "$ASSETS/marker.png"

[ -s "$TMP/countries.geojson" ] || fetch "$NE" "$TMP/countries.geojson"
pnpm dlx mapshaper@0.6 "$TMP/countries.geojson" \
  -simplify "$SIMPLIFY" keep-shapes \
  -o format=geojson force "$TMP/simplified.geojson"

uv run python "$ROOT/scripts/build_map.py" "$TMP/simplified.geojson" "$ASSETS"
echo "world.svg gzip bytes: $(gzip -9c "$ASSETS/world.svg" | wc -c | tr -d ' ')"
