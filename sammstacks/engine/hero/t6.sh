r=$(bash bl6.sh $1); [ -n "$r" ] && { echo "$r"; exit; }
timeout 280 python3 dbg2.py $1 $2 $3 $4 2>&1 | cut -c1-400 | grep -v "^[0-9.]* [0-9.]*$" | head -20
