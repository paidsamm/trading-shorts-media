cd /home/claude/b; rm -f ren4.done
one2(){ n=$(python3 -c "import json;print(round(json.load(open('t16_$1.json'))['dur']*30))"); PG=$2 python3 shot17.py go $1 $3 0 $n Z; cp r16_$1_uZ.mp4 r16_$1_u.mp4; python3 mix17.py $1; }
(for m in offa offb offc resets hours bingo trans; do one2 $m data6.html 9841; done)& (for m in fingers letter graves review search years tier; do one2 $m data6.html 9842; done)& wait; touch ren4.done
