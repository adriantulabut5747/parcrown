#!/bin/sh
# The three pictures that introduce an arena, cut from stills of the real game: sh tools/places.sh
cd "$(dirname "$0")/.."; mkdir -p work
for a in rootwater larchfall lanternrow; do W=1200 H=2502 LV=0 NOBAR=1 ARENA=$a PLAY="fox@4,10@.1" timeout 100 node --no-warnings tools/battle.mjs work/pl_$a.png 1.6 2>&1 | grep "error [1-9]" & done; wait
python3 -c "
from PIL import Image, ImageFilter
for a in ('rootwater','larchfall','lanternrow'):
  im=Image.open(f'work/pl_{a}.png').convert('RGB').crop((60,120,1140,964)).resize((800,625),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,50,2)); im.save(f'assets/ui/place_{a}.webp',quality=82,method=6)"
ls -la assets/ui/place_*.webp | awk '{print $5,$9}'
