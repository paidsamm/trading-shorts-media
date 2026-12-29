# render one video: one.sh mode "Title"   (resumes finished parts)
cd /home/claude/b; grep -q "OK $1\$" chainA.done && exit
F=24 python3 ren.py $1 8891 0 > rnc_$1.0.log 2>&1 & F=24 python3 ren.py $1 8892 1 > rnc_$1.1.log 2>&1; wait; bash fin.sh $1 "$2" > fin_$1.log 2>&1 && echo "OK $1" >> chainA.done
