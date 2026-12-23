#!/bin/sh
# The whole bake of one arena, one step after another: sh bake.sh NAME samples
cd "$(dirname "$0")/../.."; n=$1; s=${2:-32}; export NUMBA_NUM_THREADS=4
for p in "sun 1 $s 0" "sky 1 $s 0" "data 1 1" "sun 1 $s 1" "sky 1 $s 1" "sun 1 $s 2" "sky 1 $s 2"; do python3 tools/art/arena.py $n $p > work/arena/$n.log 2>&1; echo "$n $p: $(tail -1 work/arena/$n.log)" >> work/arena/$n.done; done
