import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
from scipy.signal import butter,sosfilt,resample
S=[('a',"Here's your fucking trading receipt for this year.",1.15,.3),('b',"Evaluation. Fucking blown.",1.14,.25),('c',"Reset. Fucking blown.",1.14,.25),('d',"Another damn evaluation. Fucking passed.",1.15,.16),('m',"I don't know how.",1.22,.32),('e',"Activation fee. Fucking blown in a week.",1.15,.25),('f',"So your dumb ass bought another one.",1.15,.35),('g',"Five hundred and ten fucking dollars.",1.12,.5),('h',"Now look at the last fucking line.",1.13,.55),('i',"Zero. You spent jack shit on the guy who keeps blowing them.",1.14,.4),('j',"Next year, fix his ass first.",1.08,.7)]
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000;N='receipt_raw2';t=.12;out=[np.zeros(int(t*sr))];segs=[];rg=np.random.default_rng(4)
for n,s,sp,gp in S:
    a,_=k.create(tk.phonemize(s,'en-us'),voice='am_adam',speed=sp,is_phonemes=True);w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400]
    if n=='m':
        a=resample(a,int(len(a)*1.07));e=np.convolve(np.abs(a),np.ones(480)/480,'same');br=sosfilt(butter(2,[1200,5200],'bandpass',fs=sr,output='sos'),rg.normal(size=len(a)))
        a=sosfilt(butter(3,2600,'lowpass',fs=sr,output='sos'),a)*.40+br*e*.16
    L=len(a)/sr;segs.append(dict(n=n,s=s,t=t,L=L));out+=[a,np.zeros(int(gp*sr))];t+=L+gp
x=np.concatenate(out);sf.write(f'v_{N}.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f't_{N}.json','w'));print(round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs])
