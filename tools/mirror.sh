#!/bin/sh
# Keeps a second copy of the work outside this machine.
cd "$(dirname "$0")/.." && tar --exclude=node_modules --exclude='work/tmp' --exclude=__pycache__ -czf /mnt/project-files/parcrown/parcrown.tgz . && ls -la /mnt/project-files/parcrown/parcrown.tgz | awk '{print $5}'
