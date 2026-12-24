import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
import sys;W=sys.argv[1:] or ['STUCK']
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000;r=np.random.default_rng(3)
K=lambda d:np.arange(int(d*sr))/sr
for w in W:
    a,_=k.create(f'Comment, "{w.lower()}", and I\'ll send you the Discord.',voice='am_adam',speed=1.15,lang='en-us');q=np.where(np.abs(a)>.012)[0];a=a[max(0,q[0]-480):q[-1]+1400];L=len(a)/sr
    x=np.concatenate([np.zeros(int(.1*sr)),a/np.abs(a).max()*.85,np.zeros(int(.85*sr))]);b=np.zeros(len(x)+sr)
    def add(t,s):i=max(0,int(t*sr));b[i:i+len(s)]+=s[:len(b)-i]
    z=K(.4);boom=np.sin(2*np.pi*(46*z+60*(1-np.exp(-z*24))/24))*np.exp(-z*11)
    add(0,boom*.5)
    for i in range(len(w)):n=r.normal(size=int(.02*sr));add(.45+i*.07,np.diff(n,prepend=0)*np.exp(-K(.02)*200)*.10)
    z=K(.35);add(.1+L*.6,(np.sin(2*np.pi*740*z)+.5*np.sin(2*np.pi*1110*z))*np.exp(-z*12)*.16)
    sf.write(f'c_{w}.wav',np.clip(x*.9+b[:len(x)],-1,1),sr);json.dump(dict(segs=[dict(n='card',s=w,t=.1,L=L)],dur=len(x)/sr),open(f'tc_{w}.json','w'));print(w,round(len(x)/sr,2))
