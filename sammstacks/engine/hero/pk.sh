cd /home/claude/b; python3 mkpc.py $1 "$2" 0 42.6 $1-${3:-1} "[[0,8.5],[8.5,17],[17,25.5],[25.5,34],[34,42.6]]"; python3 /tmp/chk.py 2>&1|tail -1 | cut -c1-200
