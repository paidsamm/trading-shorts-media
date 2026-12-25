import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');sr=24000
def say(p,sp):
    a,_=k.create(p,voice='am_adam',speed=sp,is_phonemes=True);w=np.where(np.abs(a)>.012)[0];return a[max(0,w[0]-480):w[-1]+1400]
def fit(p,L):
    best=min((say(p,s) for s in np.arange(.95,1.45,.03)),key=lambda a:abs(len(a)/sr-L));n=int(L*sr);print(round(len(best)/sr,2),round(L,2));return best
J=json.load(open('t_evals.json'));x,_=sf.read('v_evals.wav');S=J['segs'];a=fit('wˌaɪ dˈuː juː kˈiːp blˈoʊɪŋ ˈiːvælz?',S[0]['L']);i0=int(S[0]['t']*sr);i1=int(S[1]['t']*sr)-600
ref=np.abs(x[i1+600:]).max();x[:i1]=0;a=a/np.abs(a).max()*ref*.95;a=a[:i1-i0];x[i0:i0+len(a)]=a;sf.write('v_evals.wav',x,sr)
