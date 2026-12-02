#!/bin/sh
cd "$(dirname "$0")"
for i in "$@"; do
  [ -s ch$i.wav ] && { echo "ch$i exists"; continue; }
  GEMINI_API_KEY=x python3 ../tts.py ch$i.txt ch$i.wav > ch$i.log 2>&1; tail -1 ch$i.log
  sleep 22
done
