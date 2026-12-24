#!/bin/sh
# Keeps a second copy outside this machine: the repo in one file, the working files (without the huge renders) in another.
cd "$(dirname "$0")/.." && O=/mnt/project-files/parcrown && tar --exclude=node_modules --exclude=./work --exclude=./.git --exclude=__pycache__ -czf $O/parcrown.tgz . && tar --exclude='*.exr' --exclude='work/tmp' --exclude='*.v' --exclude='*.npy' -czf $O/work.tgz work; ls -la $O | awk '{print $5,$9}'
