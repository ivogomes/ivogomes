#!/usr/bin/env bash
# Fits images of any shape into the site's 1600x1000 screenshot frame.
#   cover   – fill the frame, trimming whatever sticks out (for images already close to 16:10)
#   extend  – show the whole image against the bottom edge and fill the space above by
#             stretching its top row (for very wide images with a plain background on top)
# Run on macOS:  bash helpers/frame-shots.sh
# Uses Google Chrome (headless) and sips. Installs nothing.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$(cd "$HERE/../assets/projects" && pwd)"
TMP="$(mktemp -d)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

[ -x "$CHROME" ] || { echo "Google Chrome not found at: $CHROME" >&2; exit 1; }

# source (relative to helpers/) | output name | mode
FRAMES=(
  "talkdesk-src/call.webp|talkdesk-ax-call|cover"
  "talkdesk-src/channels.webp|talkdesk-ax-channels|extend"
  "talkdesk-src/ai-answer.webp|talkdesk-ax-ai-answer|cover"
  "talkdesk-src/copilot.webp|talkdesk-ax-copilot|cover"
)

for entry in "${FRAMES[@]}"; do
  IFS='|' read -r src name mode <<< "$entry"
  [ -f "$HERE/$src" ] || { echo "✕ $name skipped: $src not found"; continue; }
  echo "→ $name ($mode)"
  img="file://$HERE/$src"
  if [ "$mode" = "cover" ]; then
    body="<img src=\"$img\" style=\"width:1600px;height:1000px;object-fit:cover;display:block\">"
  else
    body="<canvas id=c width=1600 height=1000></canvas>
<script>
const i = new Image();
i.onload = () => {
  const x = document.getElementById('c').getContext('2d');
  const h = Math.round(1600 * i.naturalHeight / i.naturalWidth), top = 1000 - h;
  // Stretch the top rows upwards, blurred so the background's grain doesn't turn into streaks.
  // Drawn oversized so the blur doesn't fade at the edges.
  x.filter = 'blur(24px)';
  x.drawImage(i, 0, 0, i.naturalWidth, 4, -80, -80, 1760, top + 120);
  x.filter = 'none';
  x.drawImage(i, 0, top, 1600, h);                                  // the image, flush with the bottom
};
i.src = '$img';
</script>"
  fi
  cat > "$TMP/$name.html" <<HTML
<!doctype html><html><body style="margin:0;width:1600px;height:1000px;position:relative;overflow:hidden;background:#E9E0F7">
$body
</body></html>
HTML
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --user-data-dir="$TMP/profile" --window-size=1600,1000 --force-device-scale-factor=1 \
    --virtual-time-budget=3000 --screenshot="$TMP/$name.png" "file://$TMP/$name.html" >/dev/null 2>&1

  sips -s format jpeg -s formatOptions 88 "$TMP/$name.png" --out "$OUT/$name.jpg" >/dev/null
  sips -z 375 600 -s format jpeg -s formatOptions 82 "$TMP/$name.png" --out "$OUT/$name-thumb.jpg" >/dev/null
done

rm -rf "$TMP"
echo "Done."
