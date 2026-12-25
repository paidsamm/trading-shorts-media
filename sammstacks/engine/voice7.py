import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D={'marble':[('a',"A hundred traders start the year.",1.15,.35),('b',"No stop loss takes out the first wave.",1.18,.45),('c',"Revenge trading gets the next one.",1.18,.45),('d',"Oversizing gets almost everybody else.",1.16,.5),('e',"You don't have to be the best. You have to be the one still here.",1.14,.4)],
'boat':[('a',"It's just one little hole.",1.1,.35),('b',"You moved your stop. Once. And it worked.",1.16,.25),('c',"So you did it again. And again. And again.",1.2,.35),('d',"The market didn't sink you.",1.12,.3),('e',"The rule you kept breaking did.",1.08,.5)],
'bridge':[('a',"Every rule you have is a plank.",1.14,.2),('b',"Skip your stop loss.",1.16,.35),('c',"Skip your daily max.",1.16,.35),('d',"Skip your trading plan.",1.16,.45),('e',"Then act surprised when you fall.",1.12,.95),('f',"Which plank did you pull out today?",1.12,.4)],
'miner':[('a',"Two traders. Digging for the same gold.",1.14,.25),('b',"This one switches strategies every single week.",1.17,.3),('c',"This one picked one. And kept digging.",1.14,.4),('d',"Guess who quit three inches away.",1.12,.4),('e',"Stop switching. Start digging.",1.1,.45)]}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000
for N,S in D.items():
    t=.12;out=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,g in S:
        a,_=k.create(s,voice='am_adam',speed=sp,lang='en-us');w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(g*sr))];t+=L+g
    x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
