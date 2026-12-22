#!/bin/sh
# Regenerate site.min.css and site.min.js after editing site.css or site.js
cd "$(dirname "$0")"
npx -y csso-cli site.css -o site.min.css --no-restructure
npx -y terser site.js -c -m -o site.min.js
