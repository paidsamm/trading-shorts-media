cd /home/claude/b; M=$1; I=$2; NAME=$3; python3 epsnd.py $M || exit 1
rm -f rn_$M/*.mp4; F=30 python3 ren.py $M 8811 0 > rn_$M.0.log 2>&1 & F=30 python3 ren.py $M 8812 1 > rn_$M.1.log 2>&1 ; wait
n=$(python3 -c "import json;print(-(-round(json.load(open('t16_$M.json'))['dur']*30)//48))")
for c in $(seq 0 $((n-1))); do f=$(printf 'rn_%s/%02d.mp4' $M $c); [ -f $f ] || { echo MISSING $f; exit 1; }; echo "file '$(basename $f)'"; done > rn_$M/l.txt
ffmpeg -y -v error -f concat -safe 0 -i rn_$M/l.txt -i snd_$M.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest final/$I-$NAME-BOXED.mp4
python3 offer.py $I && echo DONE $M
