import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D={'vital':[('a',"This funded account has sixty dollars left.",1.15,.3),('b',"Rule one. Same size, every trade.",1.17,.45),('c',"Rule two. Two losses, you're done.",1.17,.45),('d',"Rule three. Never move your stop.",1.17,.45),('e',"Rule four. No setup, no trade.",1.15,.75),('f',"Now unplug one, and watch what happens.",1.14,1.35),('g',"Protect all four.",1.08,.5)]}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000
for N,S in D.items():
    t=.12;out=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,g in S:
        a,_=k.create(s,voice='am_adam',speed=sp,lang='en-us');w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(g*sr))];t+=L+g
    x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
