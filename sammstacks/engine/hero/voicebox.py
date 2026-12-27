import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000
V=dict(G=('am_adam',1.0),O=('am_onyx',.93),R=('am_puck',1.05))
L=[('a','G',"No. No. No no no!",1.12,.45),('b','G',"That's my third account this month.",1.12,.35),('c','O',"What were your rules, son?",1.02,.3),('d','G',"My what?",1.0,.75),('e','O',"Here. Open it when you want to click.",1.0,2.1),
('f','G',"Down two hundred? You're done.",1.0,7.2),('h','R',"I blew my third account.",1.08,.3),('i','G',"What were your rules?",1.04,.3),('j','R',"My what?",1.0,.6),('k','G',"Here. Open it when you want to click.",1.04,1.0),('l','R',"It says, I'm done.",1.0,.35),('m','O',"Then you're done.",.98,.55),('n','R',"So. One more?",.98,.25),('o','GO',"No!",.95,1.15)]
def say(s,v,sp):
    n,p=V[v];a,_=k.create(tk.phonemize(s,'en-us'),voice=n,speed=sp/p,is_phonemes=True)
    x=np.arange(0,len(a)-1,p);a=np.interp(x,np.arange(len(a)),a);w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];return a/np.abs(a).max()*.85
t=.35;R=[np.zeros(int(t*sr))];segs=[]
for n,v,s,sp,gp in L:
    if len(v)>1:
        q=[say(s,c,sp) for c in v];m=max(map(len,q));a=sum(np.pad(z,(0,m-len(z))) for z in q)*.8
    else:a=say(s,v,sp)
    D=len(a)/sr;segs.append(dict(n=n,s=s,c=s,t=t,L=D,lu=D,lc=D));g=np.zeros(int(gp*sr));R+=[a,g];t+=D+len(g)/sr
x=np.concatenate(R);sf.write('vo_box.wav',x,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open('t16_box.json','w'));print(len(x)/sr,[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
