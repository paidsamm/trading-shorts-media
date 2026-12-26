import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000;r=np.random.default_rng(3);K=lambda d:np.arange(int(d*sr))/sr
N={0:None,2:('two','THE BAD CLICK'),3:('three','WHY LOSSES HIT HARDER'),4:('four','WHY YOU HOLD LOSERS'),5:('five','THE REVENGE LOOP'),7:('seven','ONE TRADE MEANS NOTHING'),8:('eight','THE LUCKY WIN TRAP'),10:('ten','IF-THEN PLANS')}
def say(t,sp):
    a,_=k.create(t,voice='am_adam',speed=sp,lang='en-us');q=np.where(np.abs(a)>.012)[0];a=a[max(0,q[0]-480):q[-1]+1400];return a/np.abs(a).max()*.85
for c,v in N.items():
    a=say("Comment, \"rules\", and I'll send you the free guide." if not v else f"This is chapter {v[0]} of the free guide. Comment, \"rules\".",1.15);L=len(a)/sr;sf.write(f'rv_{c}.wav',a,sr)
    x=np.concatenate([np.zeros(int(.1*sr)),a,np.zeros(int(.75*sr))]);b=np.zeros(len(x)+sr)
    def add(t,s):i=max(0,int(t*sr));b[i:i+len(s)]+=s[:len(b)-i]
    z=K(.4);add(0,np.sin(2*np.pi*(46*z+60*(1-np.exp(-z*24))/24))*np.exp(-z*11)*.5)
    for i in range(5):n=r.normal(size=int(.02*sr));add(.45+i*.07,np.diff(n,prepend=0)*np.exp(-K(.02)*200)*.10)
    z=K(.35);add(.1+L*.6,(np.sin(2*np.pi*740*z)+.5*np.sin(2*np.pi*1110*z))*np.exp(-z*12)*.16)
    sf.write(f'c_G{c}.wav',np.clip(x*.9+b[:len(x)],-1,1),sr);json.dump(dict(segs=[dict(n='card',s='RULES',t=.1,L=L,ch=f'CHAPTER {c}: {v[1]}' if v else '')],dur=len(x)/sr),open(f'tc_G{c}.json','w'));print(c,round(L,2),round(len(x)/sr,2))
