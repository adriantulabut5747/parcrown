#!/bin/sh
# The whole bake of one arena, one step after another: sh bake.sh NAME samples. Broken towers go two or three patches at a time, so memory stays under 12 GB.
# Skips what is already there; delete work/arena/NAME_* to start over.
cd "$(dirname "$0")/../.."; n=$1; s=${2:-32}; export NUMBA_NUM_THREADS=4; L=work/arena/$n
python3 tools/art/boxes.py $n > /dev/null
one() { REG=$1; shift; REG=$REG python3 tools/art/arena.py $n "$@" > $L.log 2>&1; echo "$n $* [$REG]: $(tail -1 $L.log)" >> $L.done; }
[ -f ${L}_data2.exr ] || one 012345 data 1 1
[ -f ${L}_sky0.exr ] || one 012345 sky 1 $s 0
[ -f ${L}_sun0.exr ] || one 012345 sun 1 $s 0
for q in 1 2; do for k in sun sky; do for g in 01 23 45; do b=$(echo $g | cut -c2); [ -f ${L}_$k${q}_$b.exr ] || one $g $k 1 $s $q; done; done; done
echo "$n all" >> $L.done
