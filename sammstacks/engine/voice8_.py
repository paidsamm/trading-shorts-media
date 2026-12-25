import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D={'newyear':[('a',"Midnight's coming. And you're still carrying all of this.",1.17,.2),('b',"Drop revenge trading.",1.14,.5),('c',"Drop moving your stop.",1.14,.5),('d',"Drop the next new strategy.",1.14,.55),('e',"Happy New Year. Now trade like it's a new one.",1.12,.5)],
'balloon':[('a',"Two traders. Same losing trade.",1.15,.25),('b',"One cut it at fifty bucks.",1.15,.5),('c',"The other one said, it'll come back.",1.16,.95),('d',"It did not come back.",1.08,.4),('e',"Small losses only stay small if you cut them.",1.14,.45)],
'fomo':[('a',"Huge green candle. And you're not in it.",1.16,.25),('b',"So you jump in. Right at the top.",1.18,1.15),('c',"That wasn't a setup. That was fomo.",1.13,.35),('d',"There's always another trade.",1.12,.2),('e',"Wait for yours.",1.06,.5)],
'tower':[('a',"Fifty dollars is boring.",1.13,.2),('b',"So he swung for five thousand.",1.17,.4),('c',"Boring just kept stacking.",1.13,.35),('d',"Exciting started over. Again.",1.13,.7),('e',"Which tower are you building?",1.12,.5)]}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000
for N,S in D.items():
    t=.12;out=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,g in S:
        a,_=k.create(s,voice='am_adam',speed=sp,lang='en-us');w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(g*sr))];t+=L+g
    x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
