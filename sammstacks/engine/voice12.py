import json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
def g(n):
    s=open(n).read();d={};exec('D={'+s[s.rindex('D={')+3:].split(']}\n',1)[0]+']}',d);return d['D']
B={**g('voice10.py'),**g('voice11.py')}
E={'year_clean':dict(f="November. Blown again.",g="And now you're writing the same old promise, with a new number on it."),
'receipt_clean':dict(g="Five hundred and ten dollars."),
'evals_clean':dict(f="And you're done."),
'year_raw':dict(z="Get your damn notebook, if you actually want to fucking change.",a="Last January, you swore this was your fucking year.",e="August. Fucking blown.",f="November. Fucking blown, again.",g="And now you're writing the same bullshit promise, with a new number on it.",h="A new year won't change shit.",i="One new fucking rule will."),
'receipt_raw':dict(a="Here's your fucking trading receipt for this year.",d="Another damn evaluation. Passed.",e="Activation fee. Blown in a fucking week.",f="So your dumb ass bought another one.",g="Five hundred and ten fucking dollars.",h="Now look at the last fucking line.",i="Zero. You spent jack shit on the guy who keeps blowing them.",j="Next year, fix his ass first."),
'evals_raw':dict(a="Why the fuck do you keep blowing evals?",c="He risks a hundred. You risk a fucking thousand.",d="First loss. Shit.",f="And you're fucking done.",g="He's still got eighteen left.",h="Same strategy. Same two fucking losses.",i="Fix your damn size before you buy another one.")}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000
for N,ch in E.items():
    S=B[N.split('_')[0]];t=.12;out=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,gp in S:
        s=ch.get(n,s);p=tk.phonemize(s,'en-us').replace('ɪvˈæl','ˈiːvæl');a,_=k.create(p,voice='am_adam',speed=sp,is_phonemes=True);w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        if N=='evals_raw' and n=='d':gp=.3
        segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(gp*sr))];t+=L+gp
    x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['L'],2)) for q in segs])
