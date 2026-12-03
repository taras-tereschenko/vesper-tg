#!/usr/bin/env bash
# Builds the two Allo cuts the page uses, from the allo-font package (needs uv, which runs fonttools):
# - allo-latin.woff2: text. Roundness pinned at 30, weight and optical size kept, Latin only.
# - allo-display.woff2: the poster's #FFC799 and #99FFE4. Weight and roundness kept, optical size pinned at
#   display, and only those seven glyphs, so it stays small.
set -euo pipefail
cd "$(dirname "$0")/.."
src=node_modules/allo-font/fonts/webfonts/AlloVariable.woff2
tmp=$(mktemp -d)
ft() { uvx --from 'fonttools[woff]' "$@"; }
ft fonttools varLib.instancer "$src" ROND=30 -o "$tmp/text.ttf"
ft pyftsubset "$tmp/text.ttf" \
  --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215" \
  --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum,case,ss01,ss02,ss03,cv01,cv02,cv05,zero' \
  --flavor=woff2 --output-file=public/fonts/allo-latin.woff2
ft fonttools varLib.instancer "$src" opsz=32 -o "$tmp/display.ttf"
ft pyftsubset "$tmp/display.ttf" --text="#479CEF" --layout-features='kern,ss03' \
  --flavor=woff2 --output-file=public/fonts/allo-display.woff2
rm -rf "$tmp"
cp node_modules/allo-font/OFL.txt public/fonts/Allo-OFL.txt
ls -la public/fonts/*.woff2
