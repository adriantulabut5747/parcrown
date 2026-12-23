#!/bin/bash
# balance.sh matches level level2: four runs side by side, added up
N=${1:-40}; A=${2:-1}; B=${3:-$A}; T=$(mktemp -d)
for i in 1 2 3 4; do node tools/simtest.mjs $N $A $B $((i+${4:-0})) json > $T/$i & done; wait
cat $T/* | node -e 'let L=require("fs").readFileSync(0,"utf8").split("\n").filter(x=>x[0]=="@").map(x=>JSON.parse(x.slice(1)));let s={},w={},p={},W=[0,0,0],Y={},n=0,l=0,c=0;for(const r of L){for(const k in r.seen){s[k]=(s[k]||0)+r.seen[k];w[k]=(w[k]||0)+r.win[k];p[k]=(p[k]||0)+r.plays[k]}r.w.forEach((v,i)=>W[i]+=v);for(const k in r.why)Y[k]=(Y[k]||0)+r.why[k];n+=r.N;l+=r.len;c+=r.crowns}console.log(L.length,"runs",n,"matches wins",W,JSON.stringify(Y),"crowns",(c/n).toFixed(2),"len",(l/n/20).toFixed(0));console.log(Object.keys(s).sort((a,b)=>w[b]/s[b]-w[a]/s[a]).map(k=>`${k} ${Math.round(100*w[k]/s[k])}% (${s[k]}) ${(p[k]/s[k]).toFixed(1)}p`).join("  "))'
