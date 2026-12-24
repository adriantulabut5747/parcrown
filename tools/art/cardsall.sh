#!/bin/sh
# Paints the given cards two at a time and finishes them: sh tools/art/cardsall.sh "a,b;c,d" samples scale
cd "$(dirname "$0")/../.."; node -e "import('./tools/art/cardspec.mjs').then(m=>require('fs').writeFileSync('work/cards/spec.json',JSON.stringify(m.SPEC)))"
IFS=';'; for g in $1; do python3 tools/art/cards.py $g $2 $3 > work/cards/$(echo $g | tr ',' '_' | cut -c1-20).log 2>&1 & done; wait
for g in $1; do python3 tools/art/cardpost.py $g & done; wait
