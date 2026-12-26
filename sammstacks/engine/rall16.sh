cd /home/claude/b
for m in lock green crash claw snow jump speed stairs bear mole; do [ -f r16_${m}_c.mp4 ] && continue
n=$(python3 -c "import json;print(round(json.load(open('t16_$m.json'))['dur']*30))")
python3 shot16.py go $m 9301 0 $((n/2)) A & python3 shot16.py go $m 9302 $((n/2)) $n B; wait
for v in u c; do printf "file 'r16_${m}_${v}A.mp4'\nfile 'r16_${m}_${v}B.mp4'\n" > l16_$v.txt; ffmpeg -nostdin -y -loglevel error -f concat -i l16_$v.txt -c copy r16_${m}_$v.mp4; done; echo $m >> rall16.ok; done; touch rall16.done
