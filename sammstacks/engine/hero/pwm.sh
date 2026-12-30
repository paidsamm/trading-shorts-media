cd /home/claude/b; M=$1; (cat eng_head.js kit.js sc3h.js hero3.js world.js $([ -n "$MB" ] && echo smooth.js) $(grep -q '^// @suits' ep_$M.js && echo suits.js) ep_$M.js $([ -n "$MB" ] && echo "tailmb.js" || echo tailx.js)) > vw_$M.html; i=1; shift
for ts in "$@";do rm -f s16_$M.png i$i.png; PG=vw_$M.html timeout 170 python3 shot17.py sheet $M $((9100+RANDOM%700)) $ts && cp s16_$M.png i$i.png;i=$((i+1));done
python3 - $# $M <<'P'
import sys
from PIL import Image
I=[Image.open(f'i{k}.png') for k in range(1,int(sys.argv[1])+1)];S=Image.new('RGB',(max(i.width for i in I),533*len(I)))
for k,i in enumerate(I):S.paste(i,(0,533*k))
S.save(f'sheet_{sys.argv[2]}.png')
P
