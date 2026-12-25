import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D={'year':[('z',"Get your notebook, if you genuinely want to change.",1.15,.35),('a',"Last January, you said this was your year.",1.17,.22),('b',"Same size. One setup. No revenge trades.",1.17,.4),('c',"February. Blown.",1.15,.22),('d',"May. Blown.",1.15,.22),('e',"August. Blown.",1.15,.22),('f',"November. Fucking blown.",1.13,.5),('g',"And now you're writing the same damn promise, with a new number on it.",1.16,.4),('h',"A new year won't change you.",1.12,.25),('i',"One new rule will.",1.08,.7)],
'receipt':[('a',"Here's your trading receipt for this year.",1.15,.3),('b',"Evaluation. Blown.",1.15,.25),('c',"Reset. Blown.",1.15,.25),('d',"Another evaluation. Passed.",1.17,.25),('e',"Activation fee. Blown in a week.",1.17,.25),('f',"So you bought another one.",1.15,.35),('g',"Five hundred and ten fucking dollars.",1.12,.5),('h',"Now look at the last line.",1.13,.55),('i',"Zero. Nothing on the guy who keeps blowing them.",1.14,.4),('j',"Next year, fix him first.",1.08,.7)]}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000
for N,S in D.items():
    t=.12;out=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,g in S:
        a,_=k.create(s,voice='am_adam',speed=sp,lang='en-us');w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(g*sr))];t+=L+g
    x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
