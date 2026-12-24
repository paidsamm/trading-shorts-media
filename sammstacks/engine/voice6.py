import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D={'race':[('same',"Three traders. Same three hundred dollar loss.",1.18,.18),('mot',"Motivation is on fire. For about a week.",1.18,.2),('rev',"Revenge wants it all back today. And loses everything.",1.18,.25),('dis',"Discipline does the same boring thing. Every single day.",1.16,.25),('end',"One year later. Which one are you?",1.12,.45)],
'chain':[('a',"It was only a hundred bucks.",1.12,.3),('b',"So you moved your stop.",1.15,.15),('c',"Then you doubled your size.",1.18,.12),('d',"Then you took one more. And one more. And one more.",1.25,.75),('e',"It wasn't the last trade that blew your account.",1.14,.12),('f',"It was the first one.",1.05,.5)],
'press':[('q',"What breaks first under pressure?",1.15,.12),('stop',"No stop loss.",1.12,.62),('rev',"Revenge trading.",1.12,.62),('ego',"Your ego.",1.1,.62),('plan',"A boring plan you actually follow.",1.12,.95),('end',"Pressure doesn't break traders. It shows what they're made of.",1.16,.45)]}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000
for N,S in D.items():
    t=.12;out=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,g in S:
        a,_=k.create(s,voice='am_adam',speed=sp,lang='en-us');w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(g*sr))];t+=L+g
    x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
