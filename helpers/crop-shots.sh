#!/usr/bin/env bash
# Cuts the UI examples out of existing screenshots and centres each one on a plain
# 1600x1000 canvas, so the product UI stands on its own.
# Run on macOS:  bash helpers/crop-shots.sh
# Uses Google Chrome (headless) and sips. Installs nothing.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
IMG="$(cd "$HERE/../assets/projects" && pwd)"
TMP="$(mktemp -d)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
BG="#EFEDE8"   # warm light grey canvas
SCALE="1.35"   # enlarge the cut-out a little; it's ~690x600 in the source

[ -x "$CHROME" ] || { echo "Google Chrome not found at: $CHROME" >&2; exit 1; }

# Each crop: output name | width | height | one or more "source:x:y:h" slices stacked
# top to bottom (all slices share the same x and width). Coordinates are in the
# 1600x1000 source screenshots.
CROPS=(
  "grafly-ex-writing|692|600|grafly-writing.jpg:108:116:600"
  "grafly-ex-collab|673|600|grafly-collab.jpg:820:336:600"
  "grafly-ex-kpis|692|580|grafly-kpis.jpg:108:556:440 grafly-post-types.jpg:108:2:140"
  "grafly-ex-post-types|673|600|grafly-post-types.jpg:820:276:600"
)

for entry in "${CROPS[@]}"; do
  IFS='|' read -r name w h slices <<< "$entry"
  echo "→ $name"
  parts=""; overlap=""
  for slice in $slices; do
    IFS=':' read -r src x y sh <<< "$slice"
    # Stacked slices overlap by 1px so no hairline shows through at the join.
    parts+="<div style=\"width:${w}px;height:${sh}px;overflow:hidden;$overlap\"><img src=\"file://$IMG/$src\" style=\"display:block;margin:-${y}px 0 0 -${x}px\"></div>"
    overlap="margin-top:-1px"
  done
  cat > "$TMP/$name.html" <<HTML
<!doctype html><html><body style="margin:0;width:1600px;height:1000px;background:$BG;display:flex;align-items:center;justify-content:center;overflow:hidden">
<div style="transform:scale($SCALE);box-shadow:0 18px 40px rgba(0,0,0,.16);background:#fff;line-height:0">$parts</div>
</body></html>
HTML
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --user-data-dir="$TMP/profile" --window-size=1600,1000 --force-device-scale-factor=1 \
    --virtual-time-budget=3000 --screenshot="$TMP/$name.png" "file://$TMP/$name.html" >/dev/null 2>&1

  sips -s format jpeg -s formatOptions 88 "$TMP/$name.png" --out "$IMG/$name.jpg" >/dev/null
  sips -z 375 600 -s format jpeg -s formatOptions 82 "$TMP/$name.png" --out "$IMG/$name-thumb.jpg" >/dev/null
done

rm -rf "$TMP"
echo "Done."
