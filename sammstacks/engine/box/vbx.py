import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000
V=dict(G=('am_adam',1.0),O=('am_onyx',.93),R=('am_puck',1.05),M=('af_heart',1.02))
# name, who, words, speed, gap after
EP=dict(
bxote=[('a','G',"My last trade made forty eight dollars. Here's why I got out.",1.06,.3),('b','G',"First, I zoomed out. Tonight's low, up to tonight's high. That's my range.",1.06,.35),('c','G',"Price fell off that high. One bounce failed, so I shorted four micros.",1.06,.3),('d','G',"My target was the pullback zone. Sixty two to seventy nine percent. The O T E.",1.06,.35),('e','G',"On the way down, I paid myself. One contract off, thirteen points.",1.06,.35),('f','G',"Then it hit the sixty two. Almost to the tick.",1.02,.5),('g','G',"That's where buyers show up. So I moved my stop to break even.",1.06,.45),('h','G',"And they showed up. It bounced and stopped out my last three, still green.",1.06,.6),('i','G',"Minutes later, price hit my first stop. That's a hundred dollar loss I never took.",1.05,.35),('j','G',"Take some. Protect the rest. Then let the level decide.",1.0,1.2)],

bxten=[('a','G',"No! Give me my money back!",1.12,.55),('b','G',"I'm going back in. Double size.",1.12,.35),('c','O',"Sure. Put your mouse in here first.",1.0,.75),('d','G',"Why?",1.0,.5),('e','O',"It opens in ten minutes.",1.0,.3),('f','G',"Ten minutes? I'll miss the move!",1.14,7.2),
('g','O',"There you go. Go make it back.",1.0,.55),('h','G',"I don't even want it anymore.",.98,.35),('i','O',"That's what the box is for.",.98,.45),('j','R',"Can I put mine in?",1.05,.25),('k','GO',"Get in line!",.98,1.7)],
bxmom=[('a','R',"Twenty contracts. All in. Let's go!",1.1,.35),('b','G',"Before you click, open the box.",1.06,1.9),('c','R',"Easy.",1.0,1.3),('d','M',"Hi honey! What are you up to?",1.04,.25),('e','R',"Hey mom. I'm about to risk, uh.",1.04,.3),('f','M',"Risk what, honey?",1.0,.45),('g','R',"How's dad?",1.05,.3),('h','M',"How much, Kevin.",.92,.75),
('i','R',"One contract, mom. Just one.",1.06,1.5),('j','G',"If you can't say the number out loud, it's too big.",1.04,.35),('k','R',"She changed my password.",1.0,.35),('l','O',"I like her.",.95,1.3)],
bxlawn=[('a','G',"How'd you do today?",1.06,.25),('b','R',"I was up four hundred.",1.05,.25),('c','G',"When?",1.0,.25),('d','R',"Nine thirty five.",1.05,.3),('e','G',"What time is it now?",1.05,.3),('f','R',"Three.",1.0,.35),('g','G',"How many trades?",1.05,.4),('h','R',"Forty seven.",.98,2.9),
('i','O',"Son, that's my lawn.",1.0,.25),('j','R',"I know. I finished mine by nine forty.",1.08,2.6),('k','O',"He's on my roof.",.96,.3),('l','G',"He's green this month. Leave him up there.",1.04,1.5)],
bxflat=[('a','R',"I need a new strategy.",1.06,.25),('b','G',"What's wrong with that one?",1.05,.25),('c','R',"It lost.",1.0,.25),('d','G',"How many times?",1.05,.35),('e','R',"Twice.",.98,.6),('f','O',"When your truck gets a flat, do you buy a new truck?",1.05,.55),('g','R',"No.",1.0,.35),('h','G',"Then open the box.",1.05,6.3),
('i','R',"That's a hundred. Can I complain now?",1.06,.25),('j','G',"About what?",1.0,.6),('k','R',"Nothing, actually.",1.0,.55),('l','O',"So, whose truck is that?",1.0,.45),('m','R',"The old one got a flat.",1.02,1.5)])
def say(s,v,sp):
    n,p=V[v];a,_=k.create(tk.phonemize(s,'en-us'),voice=n,speed=sp/p,is_phonemes=True)
    x=np.arange(0,len(a)-1,p);a=np.interp(x,np.arange(len(a)),a);w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];return a/np.abs(a).max()*.85
for m in sys.argv[1:] or EP:
    t=.35;R=[np.zeros(int(t*sr))];segs=[]
    for n,v,s,sp,gp in EP[m]:
        if len(v)>1:
            q=[say(s,c,sp) for c in v];mx=max(map(len,q));a=sum(np.pad(z,(0,mx-len(z))) for z in q)*.8
        else:a=say(s,v,sp)
        D=len(a)/sr;segs.append(dict(n=n,s=s,c=s,t=t,L=D,lu=D,lc=D));g=np.zeros(int(gp*sr));R+=[a,g];t+=D+len(g)/sr
    x=np.concatenate(R);sf.write(f'vo_{m}.wav',x,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't16_{m}.json','w'));print(m,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['t']+q['L'],2)) for q in segs])
