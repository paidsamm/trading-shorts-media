import numpy as np,soundfile as sf
from scipy.signal import butter,sosfiltfilt,fftconvolve
sr=48000;D=52.0;n=int(D*sr);r=np.random.default_rng(11);L=np.zeros((n+6*sr,2));V=np.zeros_like(L)
K=lambda d:np.arange(int(d*sr))/sr
bp=lambda x,a,b:sosfiltfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x);lp=lambda x,a:sosfiltfilt(butter(2,a,'low',fs=sr,output='sos'),x)
nz=lambda d:r.normal(size=int(d*sr))
def put(y,t,g=1,pan=0,wet=.3):
    i=int(t*sr);y=y[:len(L)-i]*g;s=np.stack([y*np.cos((pan+1)*np.pi/4),y*np.sin((pan+1)*np.pi/4)],-1)*1.2;L[i:i+len(y)]+=s;V[i:i+len(y)]+=s*wet
def crack(a):
    d=1.9;z=K(d);y=bp(nz(d),900,9000)*np.exp(-z*55)
    for _ in range(int(5+14*a)):
        t0=r.exponential(.10+.12*a);k=int(t0*sr);m=bp(nz(.05),1500,11000)*np.exp(-K(.05)*r.uniform(90,220))*r.uniform(.25,.8);k=min(k,len(y)-len(m));y[k:k+len(m)]+=m
    f=2600*np.exp(-z*9)+150;y+=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-z*5.5)*.42  # the falling "pew" real lake ice makes
    y+=np.sin(2*np.pi*(46*z+3*(1-np.exp(-z*16))))*np.exp(-z*4)*.75*a
    return y*a
SK=[.55,3.0,4.0,5.2,6.2,7.2,7.9,8.5,9.4,10.2,14.5]
for i,t in enumerate(SK):
    put(crack(.42+.05*i),t+.02,.62,(-1)**i*.35,.55)
    z=K(.22);put(lp(nz(.22),420)*np.exp(-z*24)*3+bp(nz(.22),1800,6000)*np.exp(-z*30)*.25,t-.03,.35,0,.1)
put(crack(1.5),33.93,.72,0,.8);z=K(3);put(np.sin(2*np.pi*34*z)*np.exp(-z*1.3),33.95,.5,0,.2)
for t in np.arange(15.2,33.5,2.35):put(crack(.3)*.5,t+r.random()*.6,.16,r.uniform(-.8,.8),1.2)
for i,t in enumerate(np.arange(37.95,45.5,.42)):
    z=K(.2);y=bp(nz(.2),500,5200)*np.abs(np.sin(np.pi*z/.2))**1.3*(.5+.5*np.sin(z*190));put(y,t,.11,(-1)**i*.15,.12)
z=K(D+1);w=bp(nz(D+1),180,900)*(.55+.45*np.sin(z*.55+1)*np.sin(z*.23));uw=np.interp(z,[0,15.6,16.05,35.9,36.5,60],[1,1,.06,.06,.8,.6]);put(w*uw,0,.16,0,.2)
deep=lp(nz(D+1),110)*4*(1-np.minimum(1,uw*1.2));put(deep,0,.42,0,0)
z=K(1.3);put(lp(nz(1.3),700)*np.exp(-z*3)*2.4*np.minimum(1,z/.02)+np.sin(2*np.pi*(90*np.exp(-z*3)+30)*z)*np.exp(-z*2.5),15.8,.45,0,.5)
for _ in range(34):
    t=r.uniform(16,35);z=K(.09);f=r.uniform(380,900);put(np.sin(2*np.pi*(f*z+f*3*z*z))*np.exp(-z*32),t,.05,r.uniform(-.8,.8),.8)
def whale(d,F):
    z=K(d);f=np.interp(z/d,np.linspace(0,1,len(F)),F);f=lp(f,6)+3*np.sin(z*31);p=2*np.pi*np.cumsum(f)/sr;return (np.sin(p)+.35*np.sin(2*p)+.12*np.sin(3*p))*np.abs(np.sin(np.pi*z/d))**.8
put(whale(2.6,[150,190,240,170,120]),26.6,.11,.5,2.0);put(whale(3.0,[120,260,310,200,140]),30.4,.09,-.3,2.0)
z=K(.3)
for t in np.arange(22.4,33.7,1.05):
    for o,g in((0,1),(.24,.7)):put(np.sin(2*np.pi*(52*z-20*z*z))*np.exp(-z*14),t+o,.42*g*min(1,.4+(t-22.4)/11),0,.05)
def pad(N,d,g):
    z=K(d);y=0
    for f in N:
        for q in(-.7,.4,1):y=y+np.sin(2*np.pi*(f+q*f*.0018)*z+r.random()*6)+.25*np.sin(4*np.pi*f*z+r.random()*6)
    return lp(y,900)*np.minimum(1,z/1.8)*np.minimum(1,(d-z)/2.2)*g/len(N)
f=lambda m:440*2**((m-69)/12)
for t,d,N in[(0,9.5,(38,50,57,62)),(7.5,9.5,(34,46,53,58)),(15.5,9.5,(38,45,50)),(23.5,7,(36,43,51)),(29,6.8,(34,41,50)),(36.3,6.3,(41,53,57,60,65)),(41,6.3,(43,55,59,62,67)),(45.6,7.6,(38,50,54,57,62,66))]:put(pad([f(m) for m in N],d,1),t,.085,0,.6)
def pno(m,d=3.2):
    z=K(d);F=f(m);y=sum(np.sin(2*np.pi*F*h*z*(1+.0004*h*h))*np.exp(-z*(1.0+.75*h))/h**1.5 for h in range(1,8));return (y+lp(nz(d),900)*np.exp(-z*70)*.6)*np.minimum(1,z/.004)
for t,m in[(1.6,74),(2.6,69),(5.0,77),(6.0,74),(8.7,70),(10.9,65),(12.0,70),(13.3,69),(17.4,62),(19.6,65),(22.2,57),(25.4,63),(28.2,62),(30.9,58),(36.9,65),(37.6,69),(38.3,72),(39.0,77),(40.2,76),(41.2,71),(42.0,74),(42.8,79),(44.0,78),(44.8,74),(45.6,69),(46.4,74),(48.2,78),(48.9,81),(49.6,86)]:put(pno(m),t,.12,r.uniform(-.3,.3),.7)
for i,t in enumerate(SK+[33.97]):
    for _ in range(5 if t<33 else 14):
        z=K(.35);fq=r.uniform(1500,3400);put((np.sin(2*np.pi*fq*z)*np.exp(-z*26)+.5*np.sin(2*np.pi*fq*2.76*z)*np.exp(-z*40))*np.minimum(1,z/.001),t+r.uniform(.32,.75 if t<33 else 1.3),r.uniform(.025,.06),r.uniform(-.7,.7),.6)
z=K(3.2);ir=np.stack([bp(nz(3.2),150,5000)*np.exp(-z*2.0) for _ in range(2)],-1);ir/=np.sqrt((ir**2).sum(0));X=np.stack([fftconvolve(V[:,c],ir[:,c])[:len(L)] for c in(0,1)],-1)
Y=(L+X*.55)[:n];Y=np.tanh(Y*1.5)/1.5;fd=int(1.2*sr);Y[-fd:]*=np.linspace(1,0,fd)[:,None]**1.2;Y/=np.abs(Y).max()/.95;sf.write('icec.wav',Y,sr)
for a in range(0,52,4):print(a,round(20*np.log10(np.sqrt((Y[a*sr:(a+4)*sr]**2).mean())),1),end=' | ')
