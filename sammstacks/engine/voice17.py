import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
D={
'risk':[('a',"Four hundred evals. Same strategy. Same win rate.",0,1.16,.12),('b',"The only fucking difference is how much they risk.","The only difference is how much they risk.",1.16,.2),('c',"A thousand a trade? Almost half are gone in two days.",0,1.14,.35),('d',"Five hundred a trade? Fifty four pass.",0,1.14,.3),('e',"A hundred a trade? Ninety three.",0,1.1,.4),('f',"You don't need a new strategy. You need smaller fucking size.","You don't need a new strategy. You need smaller size.",1.12,1.0)],
'odds':[('a',"A thousand traders. All of them win half their trades.",0,1.16,.15),('b',"How many lose five in a row?",0,1.14,.2),('c',"Take a guess.",0,1.1,2.6),('d',"Eight hundred and ten.",0,1.06,.35),('e',"In just a hundred trades.",0,1.12,.3),('f',"You're not fucking cursed. That's just math. Size for it.","You're not cursed. That's just math. Size for it.",1.12,1.0)],
'twins':[('a',"Two groups. Same strategy. A thousand evals each.",0,1.16,.15),('b',"But when group B loses three in a day,",0,1.14,.05),('c',"they take two fucking revenge trades.","they take two revenge trades.",1.14,1.5),('d',"Group A. Seven hundred thirty pass.",0,1.12,.3),('e',"Group B. Four hundred seventy eight.",0,1.1,.4),('f',"Two extra clicks did that. Close the fucking laptop.","Two extra clicks did that. Close the laptop.",1.1,1.0)],
}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000
def say(s,sp):
    p=tk.phonemize(s.replace('PNL','P and L'),'en-us');a,_=k.create(p,voice='am_adam',speed=sp,is_phonemes=True);w=np.where(np.abs(a)>.012)[0];return a[max(0,w[0]-480):w[-1]+1400]
for N in (sys.argv[1:] or D):
    t=.12;R=[np.zeros(int(t*sr))];C=[np.zeros(int(t*sr))];segs=[]
    for n,u,c,sp,gp in D[N]:
        a=say(u,sp);b=say(c,sp) if c else a;m=max(len(a),len(b));L=m/sr
        segs.append(dict(n=n,s=u,c=c or u,t=t,L=L,lu=len(a)/sr,lc=len(b)/sr));g=np.zeros(int(gp*sr))
        for o,q in((R,a),(C,b)):o+=[np.pad(q,(0,m-len(q))),g]
        t+=L+len(g)/sr
    for o,v in((R,'u'),(C,'c')):x=np.concatenate(o);sf.write(f'v16_{N}_{v}.wav',x/np.abs(x).max()*.9,sr)
    json.dump(dict(segs=segs,dur=len(x)/sr),open(f't16_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs],flush=True)
