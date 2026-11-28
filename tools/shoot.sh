#!/bin/sh
# Capture the static Dealcheck site with Chrome, lowering JPEG quality when needed.
set -eu
cd "$(dirname "$0")/.."
for required in node google-chrome convert; do
  command -v "$required" >/dev/null 2>&1 || { printf 'Missing command: %s\n' "$required" >&2; exit 1; }
done
capture_directory=$(mktemp -d "${TMPDIR:-/tmp}/dealcheck-shots.XXXXXX")
server_pid=''
cleanup() {
  if [ -n "$server_pid" ]; then
    kill "$server_pid" 2>/dev/null || true
    wait "$server_pid" 2>/dev/null || true
  fi
  rm -rf "$capture_directory"
}
trap cleanup 0
trap 'exit 129' HUP
trap 'exit 130' INT
trap 'exit 143' TERM
port=${DEALCHECK_PORT:-8098}
node serve.ts --port "$port" >"$capture_directory/server.log" 2>&1 &
server_pid=$!
sleep 1
kill -0 "$server_pid" 2>/dev/null || { cat "$capture_directory/server.log"; exit 1; }
mkdir -p screenshots
capture_view() {
  name=$1
  viewport=$2
  route=$3
  google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --no-first-run --no-default-browser-check --force-device-scale-factor=1 \
    --user-data-dir="$capture_directory/profile-$name" --window-size="$viewport" \
    --virtual-time-budget=3000 --screenshot="$capture_directory/frame.png" \
    "http://127.0.0.1:$port$route" >"$capture_directory/chrome.log" 2>&1
  quality=80
  convert "$capture_directory/frame.png" -quality "$quality" "screenshots/$name"
  bytes=$(wc -c <"screenshots/$name")
  while [ "$bytes" -gt 262144 ] && [ "$quality" -gt 65 ]; do
    quality=$((quality - 5))
    convert "$capture_directory/frame.png" -quality "$quality" "screenshots/$name"
    bytes=$(wc -c <"screenshots/$name")
  done
  [ "$bytes" -le 262144 ] || { printf '%s exceeds 256 KiB at quality %s\n' "$name" "$quality" >&2; exit 1; }
  printf 'Captured %s (%s bytes, quality %s)\n' "$name" "$bytes" "$quality"
}
capture_view 1-deals.jpg 1280,1600 '/'
capture_view 2-kitchen-filter.jpg 1280,1600 '/#category=Kitchen&min=25'
capture_view 3-phone.jpg 390,1500 '/'
# Retire the replaced view after the new set has been captured successfully.
find screenshots -maxdepth 1 -type f -name '2-record-lows.jpg' -delete
