import random,json
def ev(R,risk,rev=False):
    e=hi=0.;d=0
    while True:
        d+=1;fl=min(0,hi-2000);l=0
        for k in range(3):
            if R.random()<.4:e+=2*risk;l=0
            else:e-=risk;l+=1
            if e<=fl:return d,0
            if e>=3000:return d,1
        if rev and l==3:
            for k in range(2):
                e+=4*risk if R.random()<.25 else -2*risk
                if e<=fl:return d,0
                if e>=3000:return d,1
        hi=max(hi,e)
def pick(risk,rev,n,want):
    s=0
    while True:
        R=random.Random(s);L=[ev(R,risk,rev) for _ in range(n)]
        if sum(o for _,o in L)==want:return L
        s+=1
o={}
o['lanes']=[pick(r,False,100,w) for r,w in((100,93),(200,73),(500,54),(1000,49))]
o['A']=pick(200,False,1000,730);o['B']=pick(200,True,1000,478)
# streak: trade number where each of 1000 traders first hits 5 losses in a row, within 100 trades
s=0
while 1:
    R=random.Random(s);L=[]
    for _ in range(1000):
        l=0;h=0
        for k in range(1,101):
            l=l+1 if R.random()<.5 else 0
            if l==5:h=k;break
        L.append(h)
    if sum(h>0 for h in L)==810:break
    s+=1
o['streak']=L;json.dump(o,open('sim17.json','w'))
for L in o['lanes']+[o['A'],o['B']]:
    n=len(L);print(n,[(d,sum(1 for a,b in L if a<=d and b==0)) for d in(1,2,3,5,10,20,40,80,160)],max(a for a,b in L))
