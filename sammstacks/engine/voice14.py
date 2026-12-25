import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
from scipy.signal import butter,sosfilt,resample
S=[('z',"Get your damn notebook, if you actually want to fucking change.",1.15,.35),('a',"Last January, you swore this was your fucking year.",1.17,.22),('b',"Same size. One setup. No revenge trades.",1.17,.4),('c',"February. Fucking blown.",1.15,.14),('m',"I don't know how.",1.22,.26),('d',"May. Blown.",1.15,.2),('e',"August. Fucking blown.",1.15,.14),('n',"I don't know how.",1.3,.26),('f',"November. Fucking blown, again.",1.13,.2),('o',"I don't know how.",1.08,.4),('g',"And now you're writing the same bullshit promise, with a new number on it.",1.16,.4),('h',"A new year won't change shit.",1.12,.25),('i',"One new fucking rule will.",1.08,.7)]
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000;N='year_raw2';t=.12;out=[np.zeros(int(t*sr))];segs=[];rg=np.random.default_rng(4)
for n,s,sp,gp in S:
    a,_=k.create(tk.phonemize(s,'en-us'),voice='am_adam',speed=sp,is_phonemes=True);w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400]
    if n in 'mno':
        a=resample(a,int(len(a)*1.07));e=np.convolve(np.abs(a),np.ones(480)/480,'same');br=sosfilt(butter(2,[1200,5200],'bandpass',fs=sr,output='sos'),rg.normal(size=len(a)))
        a=sosfilt(butter(3,2600,'lowpass',fs=sr,output='sos'),a)*.40+br*e*.16
    L=len(a)/sr;segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(gp*sr))];t+=L+gp
x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
