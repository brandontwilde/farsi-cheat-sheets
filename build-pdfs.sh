#!/usr/bin/env bash
# Print each page to pdf/<page>.pdf with headless Chrome, using the print stylesheet.
# Override the browser with CHROME=/path/to/chrome.
set -euo pipefail
cd "$(dirname "$0")"

chrome=${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)}
if [[ -z $chrome ]]; then
  echo "Chrome/Chromium not found; set CHROME=/path/to/chrome" >&2
  exit 1
fi

mkdir -p pdf
for page in essentials reference verbs vocabulary tips; do
  "$chrome" --headless --no-pdf-header-footer --print-to-pdf="pdf/$page.pdf" "file://$PWD/$page.html" 2>/dev/null
  echo "pdf/$page.pdf"
done
