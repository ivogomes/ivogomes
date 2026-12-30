#!/usr/bin/env bash
# Screenshots for the portfolio project pages.
# Run on macOS from anywhere:
#   bash helpers/project-screenshots.sh            # every set
#   bash helpers/project-screenshots.sh sapo       # one set: mytvshows | sapo | sapoux | grafly
# Uses Google Chrome (headless) and sips, both already on the Mac. Installs nothing.
#
# Output (same sizes as the other project shots):
#   assets/projects/<name>.jpg        1600x1000
#   assets/projects/<name>-thumb.jpg  600x375
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../assets/projects"
TMP="$(mktemp -d)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
ONLY="${1:-}"

[ -x "$CHROME" ] || { echo "Google Chrome not found at: $CHROME" >&2; exit 1; }

MYTVSHOWS="file://$HERE/mytvshows2_design"
# Wayback Machine. "if_" hides the archive toolbar; a bare year jumps to the nearest snapshot.
WB="https://web.archive.org/web"

# set|output name|url|wait in ms|viewport height (optional)
# Wait: pages built with JavaScript, or archived, need longer.
# Height: anything over 800 captures a tall page and cuts it into 1600x1000 frames (name-1, name-2, ...).
SHOTS=(
  "mytvshows|mytvshows-unseen|$MYTVSHOWS/unseen.html|5000"
  "mytvshows|mytvshows-shows|$MYTVSHOWS/all-shows_loggedin.html|5000"
  "mytvshows|mytvshows-show|$MYTVSHOWS/show_logged_following.html|5000"
  "mytvshows|mytvshows-episodes|$MYTVSHOWS/season_loggedin_following.html|5000"
  "sapo|sapo-homepage-2015|$WB/20150302000438if_/http://www.sapo.pt:80/|20000"
  "sapoux|sapo-ux-2014|$WB/20140712062113if_/http://ux.sapo.pt/|20000"
  "sapoux|sapo-ux-2019|$WB/2019if_/https://ux.sapo.pt/|20000"
  "grafly|grafly-hero|$WB/20171021023453if_/https://graf.ly/|25000"
)

save() { # png, output name
  sips -z 1000 1600 -s format jpeg -s formatOptions 85 "$1" --out "$OUT/$2.jpg" >/dev/null
  sips -z 375 600   -s format jpeg -s formatOptions 80 "$1" --out "$OUT/$2-thumb.jpg" >/dev/null
}

for entry in "${SHOTS[@]}"; do
  IFS='|' read -r set name url wait height <<< "$entry"
  height="${height:-800}"
  [ -n "$ONLY" ] && [ "$ONLY" != "$set" ] && continue
  if [[ "$url" == file://* && ! -f "${url#file://}" ]]; then
    echo "✕ $name skipped: ${url#file://} not found"; continue
  fi
  png="$TMP/$name.png"
  echo "→ $name"
  # Local pages: virtual time (fast, deterministic). Web pages: real time, because archived
  # pages often never finish loading and virtual time then waits forever. --timeout stops
  # loading after $wait ms and takes the screenshot anyway.
  if [[ "$url" == file://* ]]; then timing="--virtual-time-budget=$wait"; else timing="--timeout=$wait"; fi

  # 1280x800 viewport at 1.25x = a 1600x1000 image.
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --mute-audio \
    --user-data-dir="$TMP/profile" \
    --window-size=1280,$height --force-device-scale-factor=1.25 \
    $timing --screenshot="$png" \
    "$url" >/dev/null 2>&1 &
  pid=$!
  # Watchdog: if Chrome is still running 30s after the timeout, stop it and move on.
  ( sleep $(( wait / 1000 + 30 )); kill "$pid" 2>/dev/null ) &
  watchdog=$!
  wait "$pid" 2>/dev/null || true
  kill "$watchdog" 2>/dev/null || true
  wait "$watchdog" 2>/dev/null || true

  if [ ! -s "$png" ]; then echo "✕ $name failed: no screenshot (page didn't load in time)"; continue; fi
  if [ "$height" -le 800 ]; then
    save "$png" "$name"
  else
    # Cut the tall capture (height x 1.25 px) into 1000px frames.
    frames=$(( height * 125 / 100 / 1000 ))
    for (( i = 0; i < frames; i++ )); do
      sips -c 1000 1600 --cropOffset $(( i * 1000 )) 0 "$png" --out "$TMP/$name-frame.png" >/dev/null
      save "$TMP/$name-frame.png" "$name-$(( i + 1 ))"
    done
  fi
done

rm -rf "$TMP"
echo "Done."
