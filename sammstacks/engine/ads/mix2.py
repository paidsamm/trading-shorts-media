import json,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
sr=48000;rg=np.random.default_rng(2)
def lpf(x,f,o=2):return sosfilt(butter(o,f,fs=sr,output='sos'),x)
def hpf(x,f):return sosfilt(butter(2,f,'high',fs=sr,output='sos'),x)
def boom(f=52,d=.9,a=1):t=np.arange(int(d*sr))/sr;return a*np.sin(2*np.pi*(f*t+28*(1-np.exp(-t*16))/16))*np.exp(-t*5)
def click(a=.5):t=np.arange(int(.05*sr))/sr;return a*(np.sin(2*np.pi*2100*t)*np.exp(-t*190)+.5*np.sin(2*np.pi*900*t)*np.exp(-t*120))
def whoosh(d=.45,a=.5):n=int(d*sr);x=rg.standard_normal(n);u=np.linspace(0,1,n);return a*(hpf(lpf(x,3200),350))*np.sin(np.pi*u)**2*.5
def ding(f=660,a=.3):t=np.arange(int(1.2*sr))/sr;return a*(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2*f*t)+.2*np.sin(2*np.pi*3.01*f*t))*np.exp(-t*4.5)
CH=[[110,164.8,220,261.6],[87.3,130.8,174.6,220],[130.8,196,261.6,329.6],[98,146.8,196,246.9]]
for N in sys.argv[1:]:
    d=json.load(open(N+'.json'));v,s0=sf.read(N+'_v.wav');v=resample_poly(v,2,1);n=int(round(d['dur']*60))*sr//60;v=np.pad(v,(0,max(0,n-len(v))))[:n]
    v=hpf(v,75);v=np.tanh(v*1.5)*.72;S={q['n']:q for q in d['segs']};m=np.zeros(n);fx=np.zeros(n);t=np.arange(n)/sr
    def put(b,x,at):
        i=int(at*sr);
        if 0<=i<n:k=min(len(x),n-i);b[i:i+k]+=x[:k]
    kk=list(S);book=S[kk[-2]]['t'];w=lambda k,i:S[k]['w'][i][1];s=lambda k:S[k]['t'];lk=[i for i,q in enumerate(S[kk[-1]]['w']) if q[0]=='Link'][0]
    bar=60/84*4
    for b in range(int(n/sr/bar)+1):
        c=CH[b%4];k=int((bar+.8)*sr);tt=np.arange(k)/sr;env=np.minimum(1,tt/.5)*np.minimum(1,(k/sr-tt)/.8);warm=b*bar>=book-.5
        x=sum(np.sin(2*np.pi*f*q*tt+p)*(.5 if q==2 else 1) for f in c for q,p in((1,0),(1.004,1),(2,2)));put(m,lpf(x*env,1100 if warm else 520)*.016,b*bar)
        for q in range(4):put(m,lpf(boom(46,.35,.16 if warm else .10),200),b*bar+q*bar/4)
        if warm:
            for q in range(8):put(m,ding(c[q%4]*2,.022),b*bar+q*bar/8)
    for k,q in S.items():
        if k!='a':put(fx,whoosh(.4,.20),q['t']-.28)
    L=lambda k,u:S[k]['t']-.08+u*((S[chr(ord(k)+1)]['t'])-S[k]['t'])
    put(fx,ding(440,.2),book);put(fx,ding(659,.12),s(kk[-1]));put(fx,click(.5),w(kk[-1],lk)-.1)
    B=lambda at,a=.6,f=44,d=1.2:put(fx,boom(f,d,a),at)
    if N=='line':
        put(fx,ding(523,.10),.12);B(w('a',9)-.05,.9);put(fx,whoosh(.9,.28),w('b',8)-.1);B(s('d')-.1,.8);B(w('d',6)-.05,.7,40);B(w('e',13),.7);[put(fx,click(.6),w('f',6)+i*.26) for i in range(4)];B(w('f',6)+.8,.6)
    if N=='freeze':
        [put(fx,ding(520+i*70,.08),.1+i*.55) for i in range(3)];put(fx,hpf(ding(2400,.10),900),w('a',10)-.1);put(fx,whoosh(1.1,.3),s('b')+.1);L0=s('d')-s('c');put(fx,click(.7),s('c')+.315*L0);B(s('c')+.67*L0,.6);[B(w('d',6)+.3+i*.22,.55,60-5*i,.5) for i in range(3)];B(s('e')+.35,.4,60,.4);B(w('e',7),.5,54,.5);put(fx,click(.9),w('f',9));put(fx,ding(587,.16),w('f',9)+.05)
    if N=='win':
        [put(fx,ding(f,.10),.1+i*.09) for i,f in enumerate((523,659,784,1046))];[put(fx,whoosh(.25,.22),w('b',3)+.35+i*.32) for i in range(4)];[B(w('c',7)-.2+x,.55,f,.6) for x,f in((0,58),(.3,48))];[B(s('d')+.35+i*.38,.45,56-3*i,.4) for i in range(4)];put(fx,ding(587,.18),w('e',7));B(s('f'),.4);B(w('f',5),.5);put(fx,click(.5),w('f',8));put(fx,click(.5),w('f',8)+.6);put(fx,ding(784,.10),w('h',4))
    if N=='excuse':
        [put(fx,click(.35),x) for x in(.05,.37,.72)];[put(fx,ding(880,.09)[:9600]*np.linspace(1,0,9600),s(k)-.06) for k in 'bdfh'];[put(fx,ding(587,.13),s(k)-.06) for k in 'cegi'];B(w('j',6)-.1,.9)
    if N=='minute':
        tt_=.1
        while tt_<s('h')-.3:put(fx,click(.22 if tt_<s('c') else .32),tt_);tt_+=1.0 if tt_<s('c') else .5 if tt_<s('e') else .25 if tt_<s('f') else 99
        B(s('b')+.35,.6);[B(s(k)-.05,.4,58,.5) for k in 'cde'];B(s('f')+.05,1.0,40,1.5);B(s('g'),.4)
        for i in range(int((s('f')-s('c'))/.62)):put(fx,lpf(boom(64,.22,.30),240),s('c')+.3+i*.62)
    if N=='quiz':
        put(fx,click(.5),s('b')-.05);put(fx,click(.5),s('c')-.05);d_=s('e')-.05-s('d');[put(fx,ding(700,.12)[:9600]*np.linspace(1,0,9600),s('d')+d_*i/3) for i in range(3)];put(fx,ding(880,.16),s('e')-.05);[put(fx,ding(523+60*i,.09),s('f')+.25+.3*i) for i in range(3)];B(w('f',7)+.1,.9);put(fx,click(.8),s('g')+.38*(s('h')-s('g')))
    e=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,e*9);fo=np.minimum(1,(n/sr-t)/.5)
    L_=(v+m*duck*1.5+fx*.75);side=lpf(m,900)*.12;x=np.stack([L_+side,L_-np.roll(side,500)],1)*fo[:,None];x=np.tanh(x*1.05);x*=.89/np.abs(x).max();sf.write(N+'_m.wav',x,sr);print(N,n/sr)
