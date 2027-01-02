import json,subprocess,sys
for n in sys.argv[1:]:
    S=json.load(open(n+'.json'))['segs'];ts=[.02]
    for s in S:ts+=[s['t']+s['L']*.45,s['t']+s['L']*.98]
    ts+=[S[-1]['t']+S[-1]['L']+.6];subprocess.run(['python3','r.py','still',n,','.join(f'{x:.2f}' for x in ts)])
