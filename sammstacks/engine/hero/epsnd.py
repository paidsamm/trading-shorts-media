import sys,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfiltfilt,fftconvolve
M=sys.argv[1];sr=48000;D=json.load(open(f't16_{M}.json'))['dur'];n=int(D*sr);r=np.random.default_rng(sum(map(ord,M)));L=np.zeros((n+6*sr,2));V=np.zeros_like(L)
K=lambda d:np.arange(int(d*sr))/sr
bp=lambda x,a,b:sosfiltfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x);lp=lambda x,a:sosfiltfilt(butter(2,a,'low',fs=sr,output='sos'),x);nz=lambda d:r.normal(size=int(d*sr))
def put(y,t,g=1,pan=0,wet=.3):
    if t<0 or t>D:return
    i=int(t*sr);y=y[:len(L)-i]*g;s=np.stack([y*np.cos((pan+1)*np.pi/4),y*np.sin((pan+1)*np.pi/4)],-1)*1.2;L[i:i+len(y)]+=s;V[i:i+len(y)]+=s*wet
def wood(t,a=1,p=0):
    d=.7;z=K(d);y=bp(nz(d),300,5000)*np.exp(-z*38)*1.2
    for _ in range(int(3+7*a)):k=int(r.exponential(.05)*sr);m=bp(nz(.05),500,6000)*np.exp(-K(.05)*r.uniform(80,180))*r.uniform(.3,.9);k=min(k,len(y)-len(m));y[k:k+len(m)]+=m
    put(y+np.sin(2*np.pi*(85*z))*np.exp(-z*14)*.7*a,t,.42*a,p,.5)
def step(t,kind='wood',g=.3,p=0):
    z=K(.2)
    if kind=='wood':y=np.sin(2*np.pi*(150*z-120*z*z))*np.exp(-z*32)+lp(nz(.2),900)*np.exp(-z*45)*1.5
    elif kind=='snow':y=bp(nz(.2),500,5200)*np.abs(np.sin(np.pi*z/.2))**1.3*(.5+.5*np.sin(z*190))*.5
    else:y=np.sin(2*np.pi*(105*z-90*z*z))*np.exp(-z*26)+bp(nz(.2),1200,5200)*np.exp(-z*50)*.35
    put(y,t,g,p,.15)
def boom(t,a=1,f=40):z=K(2.2);put(np.sin(2*np.pi*(f*z+2.5*(1-np.exp(-z*14))))*np.exp(-z*2.6)+lp(nz(2.2),300)*np.exp(-z*7)*1.4,t,.6*a,0,.4)
def whoosh(t,d=.6,g=.3,lo=250,hi=2600,p=0):put(bp(nz(d),lo,hi)*np.hanning(int(d*sr))**1.3,t,g,p,.4)
def tink(t,g=.05,lo=1500,hi=3400):z=K(.35);q=r.uniform(lo,hi);put((np.sin(2*np.pi*q*z)*np.exp(-z*26)+.5*np.sin(2*np.pi*q*2.76*z)*np.exp(-z*40))*np.minimum(1,z/.001),t,g,r.uniform(-.7,.7),.6)
def candles(t,k=6,lag=.45):
    for _ in range(k):tink(t+lag+r.uniform(0,.5),r.uniform(.025,.055))
def heart(a,b,g=.42,per=1.05):
    z=K(.3);N=np.arange(a,b,per)
    for j,t in enumerate(N):
        for o,q in((0,1),(.24,.7)):put(np.sin(2*np.pi*(52*z-20*z*z))*np.exp(-z*14),t+o,g*q*(.4+.6*j/max(1,len(N))),0,.05)
def breath(t,d=1.1,g=.05):put(bp(nz(d),500,2400)*np.hanning(int(d*sr)),t,g,0,.1)
def creak(t,d=1.1,f=170,g=.05):z=K(d);p=2*np.pi*np.cumsum(f+50*np.sin(z*5)+20*np.sin(z*13))/sr;put(np.tanh(np.sin(p)*3)*(.5+.5*np.sin(2*np.pi*27*z))*np.sin(np.pi*z/d),t,g,r.uniform(-.5,.5),.5)
def wind(g=.16,pts=((0,1),(99,1))):z=K(D+1);w=bp(nz(D+1),180,900)*(.55+.45*np.sin(z*.55+1)*np.sin(z*.23));put(w*np.interp(z,*zip(*pts)),0,g,0,.2)
def fire(a,b,g=.12,pts=None):
    d=b-a;z=K(d);y=lp(nz(d),500)*1.6+bp(nz(d),800,3000)*.3
    for _ in range(int(d*7)):k=int(r.uniform(0,d-.05)*sr);m=bp(nz(.03),1500,9000)*np.exp(-K(.03)*200)*r.uniform(.5,3);y[k:k+len(m)]+=m
    e=np.minimum(1,z/.3)*np.minimum(1,(d-z)/.4)*(np.interp(z+a,*zip(*pts)) if pts else 1);put(y*e,a,g,0,.15)
f_=lambda m:440*2**((m-69)/12)
def pad(N,d):
    z=K(d);y=0
    for f in map(f_,N):
        for q in(-.7,.4,1):y=y+np.sin(2*np.pi*(f+q*f*.0018)*z+r.random()*6)+.25*np.sin(4*np.pi*f*z+r.random()*6)
    return lp(y,900)*np.minimum(1,z/1.8)*np.minimum(1,(d-z)/2.2)/len(N)
def pno(m,d=3.2):z=K(d);F=f_(m);y=sum(np.sin(2*np.pi*F*h*z*(1+.0004*h*h))*np.exp(-z*(1.0+.75*h))/h**1.5 for h in range(1,8));return (y+lp(nz(d),900)*np.exp(-z*70)*.6)*np.minimum(1,z/.004)
def score(CH,mel):
    for t,d,N in CH:put(pad(N,d+2),t,.085,0,.6)
    for t,m in mel:put(pno(m),t,.12,r.uniform(-.3,.3),.7)

# ---- sound B: beat, bass and plucks instead of piano. NEW=1
import os
if os.environ.get('NEW'):
    def score(CH,mel):
        bpm=88;bt=60/bpm;e=bt/2;CH=sorted(CH);end=D-.5
        at=lambda t:[N for a,d,N in CH if a<=t+.05][-1] if CH[0][0]<=t+.05 else CH[0][2]
        saw=lambda f,z,k=9:sum(np.sin(2*np.pi*f*h*z+h)/h for h in range(1,k))
        def kick(t,g=.5):z=K(.34);put(np.sin(2*np.pi*(46*z+11*(1-np.exp(-z*34))))*np.exp(-z*9)+bp(nz(.34),1500,6000)*np.exp(-z*240)*.25,t,g,0,.04)
        def clap(t,g=.24):
            z=K(.24);y=bp(nz(.24),900,5200)*(np.exp(-z*26)+.6*np.exp(-np.abs(z-.012)*260)+.5*np.exp(-np.abs(z-.024)*260));put(y,t,g,.05,.45)
        def hat(t,g=.045,d=.05):z=K(d);put(bp(nz(d),7000,15000)*np.exp(-z*70),t,g,.25,.1)
        def bass(m,t,d,g=.13):
            z=K(d);f=f_(m);y=np.sin(2*np.pi*f*z)+.45*np.sin(4*np.pi*f*z)+.18*np.sin(6*np.pi*f*z);put(np.tanh(y*1.3)*np.minimum(1,z/.012)*np.minimum(1,(d-z)/.05)*np.exp(-z*.7),t,g,0,.02)
        def pluck(m,t,g=.07,p=0):
            f=f_(m);z=K(.7);y=lp(saw(f,z,7),1900)*np.exp(-z*8)+.4*np.sin(2*np.pi*f*z)*np.exp(-z*5);put(y*np.minimum(1,z/.003),t,g,p,.5)
        def strg(N,t,d,g):
            z=K(d+.8);y=0
            for m in N:
                for q in(-.0035,.0035):y=y+saw(f_(m)*(1+q),z,6)
            put(lp(y,750)*np.minimum(1,z/.7)*np.minimum(1,(d+.8-z)/.9)/len(N),t,g,0,.6)
        lo=lambda m:m if m>=36 else m+12
        br=[CH[int(len(CH)*.62)][0],CH[min(len(CH)-1,int(len(CH)*.62)+1)][0]]   # breakdown before the turn
        for t,d,N in CH:strg([m for m in N if m>40],t,d,.11)
        t=0;i=0
        while t<end:
            N=at(t);up=[m+12 for m in N if m>44] or [m+24 for m in N];brk=br[0]<=t<br[1];hi=t>=br[1];hook=t<2.3
            s=i%8
            if not hook:
                pat=[0,2,1,3,0,2,3,1][s]
                if not brk or s%4==0:pluck(up[pat%len(up)]+(12 if hi and s in(3,7) else 0),t,.15 if hi else .125,(-.35,.35)[i%2])
            if s in(0,3,6) and not brk:bass(lo(N[0]),t,e*(2.6 if s!=6 else 1.8))
            if brk and s==0:bass(lo(N[0]),t,bt*3.4,.10)
            if not hook and not brk:
                if t>CH[0][0]+4.4:
                    if s in(0,5):kick(t,.27)
                    if s==4:clap(t)
                hat(t,.08 if i%2 else .055)
                if t>CH[0][0]+9 and s==7:hat(t+e/2,.03)
            t+=e;i+=1
        kick(0,.4)
        whoosh(max(0,br[1]-1.0),1.0,.16,400,5000);kick(br[1],.4)
exec(open(f'snd_{M}.py').read())
z=K(3.2);ir=np.stack([bp(nz(3.2),150,5000)*np.exp(-z*2.0) for _ in range(2)],-1);ir/=np.sqrt((ir**2).sum(0));X=np.stack([fftconvolve(V[:,c],ir[:,c])[:len(L)] for c in(0,1)],-1)
Y=(L+X*.55)[:n];Y=np.tanh(Y*1.5)/1.5;fd=int(1.2*sr);Y[-fd:]*=np.linspace(1,0,fd)[:,None]**1.2;Y/=np.abs(Y).max()/.95;sf.write(f'snd_{M}{"_B" if os.environ.get("NEW") else ""}.wav',Y,sr);print(' '.join(str(round(20*np.log10(np.sqrt((Y[a*sr:(a+4)*sr]**2).mean())+1e-9))) for a in range(0,int(D),4)))
