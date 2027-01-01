import sys,re,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
D={
'ever':[('a',"Ever jump in early, because you were scared it'd leave without you?",1.10,.30),
('b',"Ever move your stop, just a little, because it was about to turn around?",1.10,.30),
('c',"Ever double your size, just to make it back?",1.10,.30),
('d',"Ever say, last one, and then take four more?",1.08,.55),
('e',"That wasn't your strategy. You already knew the rules.",1.04,.35),
('f',"That was you, under pressure. And nobody ever taught you that part.",1.04,.45),
('g',"So we wrote two books on it.",1.06,.25),
('h',"Master Yourself finds the habit that keeps costing you.",1.08,.22),
('i',"The Operator's Mind gives you thirty days of practice at staying in charge.",1.08,.35),
('j',"Twenty nine each, or both for forty nine. Link in bio.",1.06,1.3)],
'same':[('a',"Two traders. Same strategy. Same rules. Same account.",1.06,.35),
('b',"This one risks a hundred a trade. This one risks a thousand.",1.08,.40),
('c',"Four hundred thousand simulated evals each.",1.08,.35),
('d',"He passes ninety three percent of the time.",1.06,.35),
('e',"He passes forty nine.",1.02,.60),
('f',"Nobody changed the chart. One of them just couldn't wait.",1.04,.45),
('g',"Your psychology and your discretion decide if a good strategy ever gets to pay you.",1.06,.40),
('h',"Master Yourself. Why you keep blowing evals, and how to stop.",1.06,.30),
('i',"Sixty five pages. Twenty nine dollars. Read it before you buy another reset.",1.06,.25),
('j',"Link in bio.",1.02,1.3)],
'two':[('a',"There are two people trading your account.",1.02,.45),
('b',"One of them made the plan. He's calm. He knows your rules.",1.06,.40),
('c',"The other one shows up right after a loss.",1.04,.45),
('d',"Get it back. Double it. Just this once.",1.14,.50),
('e',"You've met him. He's the one who clicks.",1.02,.55),
('f',"You can't get rid of him. But you can learn to catch him.",1.04,.45),
('g',"That's The Operator's Mind.",1.02,.30),
('h',"What's going on in your head, a thirty day course, and what to say to yourself in the moment.",1.08,.35),
('i',"Twenty nine dollars. Bring a notebook. Link in bio.",1.06,1.3)]}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000
for N,L_ in D.items():
    if len(sys.argv)>1 and N not in sys.argv[1:]:continue
    t=.10;R=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,gp in L_:
        p=tk.phonemize(s,'en-us');q=p;p=re.sub(r'\S*v\S*lz',' ˈiːvˌælz',p) if 'evals' in s else p
        if q!=p:print(q,'|',p)
        a,_=k.create(p,voice='am_michael',speed=sp,is_phonemes=True)
        w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        W=s.split();c=[len(x.strip('.,?'))+1.5+(3.5 if x[-1] in '.,?' else 0) for x in W];cs=np.cumsum([0]+c)/sum(c)
        segs.append(dict(n=n,s=s,t=round(t,3),L=round(L,3),w=[[x,round(t+cs[i]*L*.97,3)] for i,x in enumerate(W)]))
        g=np.zeros(int(gp*sr));R+=[a,g];t+=L+len(g)/sr
    x=np.concatenate(R);sf.write(f'{N}_v.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f'{N}.json','w'))
    print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2)) for q in segs],flush=True)
