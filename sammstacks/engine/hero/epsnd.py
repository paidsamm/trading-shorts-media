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
exec(open(f'snd_{M}.py').read())
z=K(3.2);ir=np.stack([bp(nz(3.2),150,5000)*np.exp(-z*2.0) for _ in range(2)],-1);ir/=np.sqrt((ir**2).sum(0));X=np.stack([fftconvolve(V[:,c],ir[:,c])[:len(L)] for c in(0,1)],-1)
Y=(L+X*.55)[:n];Y=np.tanh(Y*1.5)/1.5;fd=int(1.2*sr);Y[-fd:]*=np.linspace(1,0,fd)[:,None]**1.2;Y/=np.abs(Y).max()/.95;sf.write(f'snd_{M}.wav',Y,sr);print(' '.join(str(round(20*np.log10(np.sqrt((Y[a*sr:(a+4)*sr]**2).mean())+1e-9))) for a in range(0,int(D),4)))
