# our own track: original melody and sounds, built on the same beat map the videos are cut to
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
sr=48000;D=42.6;n=int(D*sr);BP=.5545;B0=20.02;BAR=4*BP;r=np.random.default_rng(5);t_=np.arange(n)/sr
K=lambda d:np.arange(int(d*sr))/sr
lp=lambda x,f:sosfiltfilt(butter(2,f,'low',fs=sr,output='sos'),x);hp=lambda x,f:sosfiltfilt(butter(2,f,'high',fs=sr,output='sos'),x);bp=lambda x,a,b:sosfiltfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
F=lambda m:440*2**((m-69)/12)
def buf():return np.zeros((n+4*sr,2))
def put(B,y,t,g=1,pan=0):
    i=int(round(t*sr))
    if i<0:y=y[-i:];i=0
    y=y[:max(0,len(B)-i)];B[i:i+len(y),0]+=y*g*np.cos((pan+1)*np.pi/4)*1.414;B[i:i+len(y),1]+=y*g*np.sin((pan+1)*np.pi/4)*1.414
gap=lambda t:28.29<t<28.86 or 37.09<t<37.70
full=lambda t:(t<8.92 or t>=B0-.01) and not gap(t) and t<42.0
# chords: Fm  Db  Bbm  C(sus) , one a bar
CH=[(41,[53,56,60,63]),(37,[53,56,61,65]),(34,[53,58,61,65]),(36,[52,55,60,64])]
bar=lambda b:B0+b*BAR
kick,bass,lead,pad,drum,fx=[buf() for _ in range(6)]
z=K(.42);KK=np.tanh((np.sin(2*np.pi*(47*z+38*(1-np.exp(-z*30))/30*4))*np.exp(-z*7.5)+hp(r.normal(size=len(z)),2500)*np.exp(-z*220)*.35)*1.9)
def saw(f,d,det=(-.10,-.04,0,.05,.11),h=26):
    q=K(d);y=np.zeros((len(q),2))
    for i,c in enumerate(det):
        ff=f*2**(c/12);ph=r.uniform(0,1);x=2*((ff*q+ph)%1)-1;p=(i/(len(det)-1)-.5)*1.5;y[:,0]+=x*np.cos((p+1)*np.pi/4);y[:,1]+=x*np.sin((p+1)*np.pi/4)
    return y/len(det)*1.6
# bass hits: steps in 8ths inside a bar
BS=[0,3,4,6,7]
# original melody, 8ths over four bars (None = rest)
ME=[72,None,75,None,72,70,68,None, 65,None,68,70,None,68,65,None, 70,None,73,None,77,75,73,None, 72,None,None,67,72,None,76,79]
hits=[]
for b in range(-10,11):
    rt,ch=CH[(b+12)%4]
    for k in range(4):
        t=bar(b)+k*BP
        if full(t) and t>=0:put(kick,KK,t,.9);hits.append(t)
        if full(t) and t>=0 and k%2==1:
            q=K(.32);put(drum,(bp(r.normal(size=len(q)),900,6500)*(np.exp(-q*22)+.6*np.exp(-((q-.012)/.004)**2))),t,.55);put(drum,np.sin(2*np.pi*205*q)*np.exp(-q*28),t,.18)
    for s in range(8):
        t=bar(b)+s*BP/2
        if full(t) and t>=0:
            q=K(.09);put(drum,hp(r.normal(size=len(q)),7500)*np.exp(-q*(60 if s%2==0 else 34)),t,.13 if s%2==0 else .20,.25*(-1)**s)
            if t>B0 and s in(3,7):put(drum,hp(r.normal(size=len(q)),7500)*np.exp(-q*70),t+BP/4,.10,-.3)
            if s in BS:
                d=BP*(.95 if s in(0,4) else .48);q=K(d);f=F(rt if s!=7 else rt+12);x=np.sin(2*np.pi*f*q)+.55*np.sin(4*np.pi*f*q)+.35*(2*((f*q)%1)-1);x=np.tanh(x*2.6);x=lp(x,900)+.35*bp(x,900,3200);put(bass,x*np.minimum(1,q/.004)*np.minimum(1,(d-q)/.03),t,.42)
        # melody: loud on the full parts, a soft bell in the quiet part
        m=ME[((b+12)%4)*8+s]
        if m and 0<=t<42.0 and not gap(t):
            if full(t):
                d=BP*.62;y=saw(F(m),d)+.5*saw(F(m+12),d);q=K(d)[:,None];y=y*np.minimum(1,q/.006)*np.exp(-q*3.0)*np.minimum(1,(d-q)/.04);i=int(t*sr);lead[i:i+len(y)]+=y*.30
            elif t>=8.92:
                q=K(1.6);f=F(m);put(lead,(np.sin(2*np.pi*f*q)+.35*np.sin(2*np.pi*f*2.01*q)*np.exp(-q*4)+.12*np.sin(2*np.pi*f*3.98*q)*np.exp(-q*9))*np.exp(-q*3.2)*np.minimum(1,q/.004),t,.20*(.5+.5*(t-8.9)/11),.35*np.sin(s))
    # pad
    t=bar(b)
    if t>-BAR and t<42:
        d=BAR+.25;q=K(d)[:,None];y=sum(saw(F(m),d,(-.08,0,.09)) for m in ch)*.25*np.minimum(1,q/.18)*np.minimum(1,(d-q)/.25);i=int(t*sr);y=y[max(0,-i):];i=max(0,i);pad[i:i+len(y)]+=y*.5
# pad opens up through the quiet part, dark on the full parts
P=pad;w=np.interp(np.arange(len(P))/sr,[0,8.9,9.0,19.6,20.0,42.6],[.35,.35,0,1,.45,.45])[:,None]
pad=np.stack([lp(P[:,c],700) for c in(0,1)],-1)*(1-w)+np.stack([lp(P[:,c],3600) for c in(0,1)],-1)*w
lead=np.stack([lp(hp(lead[:,c],220),6200) for c in(0,1)],-1)
# riser and snare build into the drop, one low hit on every section start
q=K(4*BP);u=q/q[-1];rs=sum(bp(r.normal(size=len(q)),a,a*2.2)*np.exp(-((u-c)/.22)**2) for a,c in((400,.1),(900,.4),(2000,.7),(4200,1.0)));put(fx,rs*u**1.6,B0-4*BP,.55)
k=0;t=B0-4*BP
while t<B0-.06:
    p=(t-(B0-4*BP))/(4*BP);qq=K(.12);put(drum,bp(r.normal(size=len(qq)),700,5200)*np.exp(-qq*32),t,.10+.38*p);t+=BP/2 if p<.5 else BP/4
for t,g in((B0,1),(28.87,.6),(37.71,.6),(0.02,.5)):
    q=K(2.4);put(fx,np.sin(2*np.pi*(38*q+3*(1-np.exp(-q*12))))*np.exp(-q*2.0)+lp(r.normal(size=len(q)),5000)*np.exp(-q*3.2)*.55,t,.55*g)
# everything ducks under the kick
duck=np.ones(n+4*sr);
for t in hits:
    i=int(t*sr);m=int(.30*sr);duck[i:i+m]=np.minimum(duck[i:i+m],.22+.78*np.linspace(0,1,m)**1.3)
duck=duck[:,None]
z=K(2.6);ir=np.stack([hp(r.normal(size=len(z)),250)*np.exp(-z*2.3) for _ in(0,1)],-1);ir/=np.sqrt((ir**2).sum(0))
def rev(x,g):return np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],-1)*g
dl=int(BP*.75*sr);e=np.zeros_like(lead);e[dl:]+=lead[:-dl,::-1]*.33;e[2*dl:]+=lead[:-2*dl]*.15
mix=kick*.80+bass*duck*.62+(lead+e)*(.35+.65*duck)*2.3+pad*duck*1.5+drum*.8+fx*.7+rev(lead*1.1+pad*.4+drum*.16+fx*.3,.55)*(.3+.7*duck)
g=np.ones(n+4*sr)
for a,b in((28.29,28.86),(37.09,37.70)):
    i,j=int(a*sr),int(b*sr);g[i:j]=np.maximum(.10,np.exp(-np.arange(j-i)/sr*9))
mix=(mix*g[:,None])[:n];mix=np.tanh(mix*1.05);mix-=mix.mean(0);f=int(.5*sr);mix[-f:]*=np.linspace(1,0,f)[:,None];mix/=np.abs(mix).max()/.93
sf.write('track1.wav',mix,sr)
S=np.abs(np.fft.rfft(mix[int(21*sr):int(28*sr)].mean(1)))**2;fq=np.fft.rfftfreq(int(28*sr)-int(21*sr),1/sr);T=S.sum()
print('bands',[(a,round(10*np.log10(S[(fq>=a)&(fq<b)].sum()/T),1)) for a,b in((20,60),(60,150),(150,500),(500,2000),(2000,6000),(6000,16000))]);print('rms',[round(20*np.log10(np.sqrt((mix[int(a*sr):int((a+2)*sr)]**2).mean())),1) for a in range(0,42,2)])
