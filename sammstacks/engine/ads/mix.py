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
    book={'ever':S['g']['t'] if 'g' in S else 0,'same':S['h']['t'],'two':S['g']['t']}[N]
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
    if N=='ever':
        put(fx,click(.6),L('a',.424));[put(fx,click(.45),L('b',x)) for x in(.232,.465,.674)];[put(fx,boom(60-6*i,.6,.35),L('c',x)) for i,x in enumerate((.02,.36,.62))];[put(fx,click(.5),L('d',x)) for x in(.02,.36,.48,.60,.72)]
        put(fx,boom(44,1.3,.6),S['e']['t']);[put(fx,ding(520+i*60,.06),S['e']['t']+.15+i*.16) for i in range(4)];put(fx,boom(40,1.4,.55),S['f']['t']+.9);put(fx,ding(440,.2),S['g']['t']);[put(fx,ding(f,.12),S['j']['t']+x) for f,x in((523,.1),(659,S['j']['w'][4][1]-S['j']['t']))];put(fx,click(.5),S['j']['w'][8][1]-.1)
    if N=='same':
        put(fx,whoosh(.5,.3),.35);put(fx,ding(660,.14),S['d']['t']+.9);put(fx,boom(44,1.4,.7),S['e']['t']+.38);[put(fx,boom(60,.5,.3),S['g']['w'][i][1]-.05) for i in(1,3)];put(fx,ding(523,.15),S['g']['w'][12][1]);put(fx,ding(440,.2),S['h']['t']);put(fx,ding(659,.12),S['i']['w'][2][1]);put(fx,click(.5),S['j']['t'])
    if N=='two':
        hit=S['c']['t']+S['c']['L']*.62;put(fx,boom(42,1.6,1.0),hit);[put(fx,boom(58,.5,.5),S['d']['w'][i][1]-.03) for i in(0,3,5)];ck=S['e']['t']+S['e']['L']*.8;put(fx,click(.9),ck);put(fx,boom(46,1,.6),ck)
        for i in range(int((S['f']['t']+.8-hit)/.42)):put(fx,lpf(boom(64,.22,.34),240),hit+.5+i*.42);put(fx,lpf(boom(56,.2,.22),240),hit+.64+i*.42)
        put(fx,ding(440,.2),S['g']['t']);[put(fx,ding(f,.07),S['h']['w'][i][1]) for f,i in((523,0),(587,6),(659,10))];put(fx,ding(659,.12),S['i']['t']);put(fx,click(.5),S['i']['w'][5][1]-.1)
    e=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,e*9);fo=np.minimum(1,(n/sr-t)/.5)
    L_=(v+m*duck*1.5+fx*.75);side=lpf(m,900)*.12;x=np.stack([L_+side,L_-np.roll(side,500)],1)*fo[:,None];x=np.tanh(x*1.05);x*=.89/np.abs(x).max();sf.write(N+'_m.wav',x,sr);print(N,n/sr)
