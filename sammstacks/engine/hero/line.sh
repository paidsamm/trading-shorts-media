cd /home/claude/b
while pgrep -f "ren.py bridge" >/dev/null;do sleep 4;done; touch done_bridge
for M in sled fire wolf gate;do
 while [ ! -f ready_$M ];do [ -f stopline ] && exit; sleep 5;done
 python3 ren.py $M 9871 0 >> rn_$M.a.log 2>&1 & python3 ren.py $M 9872 1 >> rn_$M.b.log 2>&1 & wait; touch done_$M
done
