#!/bin/sh
# A rough look at an arena in half a minute: sh try.sh NAME scale samples out.png
cd "$(dirname "$0")/../.."; mkdir -p work/prev; PRE=prev python3 tools/art/arena.py $1 sky $2 $3 0 > work/prev/sky.log 2>&1 & PRE=prev python3 tools/art/arena.py $1 sun $2 $3 0 > work/prev/sun.log 2>&1 & wait; tail -n1 work/prev/sky.log work/prev/sun.log; python3 tools/art/peek.py $1 work/prev $4
