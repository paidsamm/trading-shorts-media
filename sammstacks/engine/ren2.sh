cd /home/claude/b; rm -f ren2.done
one(){ n=$(python3 -c "import json;print(round(json.load(open('t16_$1.json'))['dur']*30))"); h=$((n/2)); PG=$2 python3 shot17.py go $1 $3 0 $h A & PG=$2 python3 shot17.py go $1 $(($3+1)) $h $n B; wait; printf "file 'r16_$1_uA.mp4'\nfile 'r16_$1_uB.mp4'\n" > l_$1.txt; ffmpeg -nostdin -y -loglevel error -f concat -i l_$1.txt -c copy r16_$1_u.mp4; python3 mix17.py $1; }
one lives data4.html 9711; one test data4.html 9713; one chat data4.html 9715; one tank v15.html 9717; one button v15.html 9719; one loss v15.html 9721; touch ren2.done
