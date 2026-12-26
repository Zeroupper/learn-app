#!/bin/bash
# Draws header.png and search.png from art.html. Extra options go to the page: ./art.sh "&safe" /tmp
cd "$(dirname "$0")" || exit 1
for art in header:3840,1646 search:3840,2560; do
  out="${2:-$PWD}/${art%%:*}.png"
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
    --user-data-dir="$(mktemp -d)" --allow-file-access-from-files --virtual-time-budget=3000 \
    --window-size="${art#*:}" --screenshot="$out" "file://$PWD/art.html?${art%%:*}$1" 2>/dev/null
  # Apple takes no transparency.
  ffmpeg -v error -y -i "$out" -pix_fmt rgb24 -update 1 "$out.tmp.png" && mv "$out.tmp.png" "$out"
done
