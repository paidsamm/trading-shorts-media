cd /home/claude/b
r(){ grep -q "OK $1\$" chainA.done 2>/dev/null && return; F=24 python3 ren.py $1 8881 0 > rnc_$1.0.log 2>&1 & F=24 python3 ren.py $1 8882 1 > rnc_$1.1.log 2>&1; wait; bash fin.sh $1 "$2" > fin_$1.log 2>&1; echo "OK $1" >> chainA.done; }
r light "The Green Light"; r esc "The Escalator"; r hole "The Hole"; r ball "The Snowball"; r ledge "The Ledge"; r oil "Ten Nights of Oil"; r line "The Water Line"; r lap "The Footprints"; r storm "The Storm"; r wolfc "The Wolf - Candle Man"; r gatec "The Locked Gate - Candle Man"; echo ALLDONE >> chainA.done
