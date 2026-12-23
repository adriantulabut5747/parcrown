#!/bin/sh
# Builds units side by side: sh all.sh "people:masked people:fans beasts:fox" [quick]
cd "$(dirname "$0")"; q=$2; export OMP_NUM_THREADS=1 NUMBA_NUM_THREADS=1
echo $1 | tr ' ' '\n' | xargs -P4 -I{} sh -c 'f=${1%%:*}; n=${1##*:}; python3 $f.py $n '"$q"' 2>&1 | grep -v "^$" | tail -4' _ {}
