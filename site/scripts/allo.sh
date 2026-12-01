#!/usr/bin/env bash
# Builds public/fonts/allo-latin.woff2 from the allo-font package: roundness pinned at 30 (slightly rounded),
# weight and optical size kept as axes, Latin only. Needs uv (runs fonttools in a throwaway environment).
set -euo pipefail
cd "$(dirname "$0")/.."
src=node_modules/allo-font/fonts/webfonts/AlloVariable.woff2
tmp=$(mktemp -d)
uvx --from 'fonttools[woff]' fonttools varLib.instancer "$src" ROND=30 -o "$tmp/allo.ttf"
uvx --from 'fonttools[woff]' pyftsubset "$tmp/allo.ttf" \
  --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215" \
  --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum,case,ss01,ss02,cv01' \
  --flavor=woff2 --output-file=public/fonts/allo-latin.woff2
rm -rf "$tmp"
cp node_modules/allo-font/OFL.txt public/fonts/Allo-OFL.txt
ls -la public/fonts/allo-latin.woff2
