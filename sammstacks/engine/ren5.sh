cd /home/claude/b; rm -f ren5.done
one2(){ n=$(python3 -c "import json;print(round(json.load(open('t16_$1.json'))['dur']*30))"); PG=$2 python3 shot17.py go $1 $3 0 $n Z; cp r16_$1_uZ.mp4 r16_$1_u.mp4; python3 mix17.py $1; }
(for m in tread chain mirror hole train cage; do case $m in cage) one2 $m v16.html 9871;; *) one2 $m v17.html 9871;; esac; done)& (for m in stone wall twoyou boat nail chair; do case $m in chair) one2 $m v16.html 9872;; *) one2 $m v17.html 9872;; esac; done; one2 copy data5.html 9872)& wait; touch ren5.done
