#!/bin/bash
cd /home/claude/site-assets && git add -A && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "${1:-WCG update}" ; git push -q 2>&1|tail -1
for f in site.css site.js search.json; do curl -s -o /dev/null "https://purge.jsdelivr.net/gh/morabitoig/site-assets@main/wcg/$f"; done; git rev-parse HEAD
