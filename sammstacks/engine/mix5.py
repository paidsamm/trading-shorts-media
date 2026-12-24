import json,numpy as np,soundfile as sf
x,sr=sf.read('v5.wav');S={q['n']:q for q in json.load(open('t5.json'))['segs']};b=np.zeros(len(x)+2*sr);r=np.random.default_rng(2)
def add(t,s):
    i=max(0,int(t*sr));b[i:i+len(s)]+=s[:len(b)-i]
K=lambda d:np.arange(int(d*sr))/sr
def boom(a=.6,f=44):k=K(.6);return np.sin(2*np.pi*(f*k+70*(1-np.exp(-k*22))/22))*np.exp(-k*8)*a
def noise(d,lo,hi):n=r.normal(size=int(d*sr));F=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/sr);F[(f<lo)|(f>hi)]=0;y=np.fft.irfft(F,len(n));return y/np.abs(y).max()
def whoosh(a=.16):y=noise(.3,300,3500);return y*np.hanning(len(y))**1.5*a
def click(a=.4):y=noise(.03,1500,8000);return y*np.exp(-K(.03)[:len(y)]*160)*a
def glass(a=.6):
    y=noise(1.1,2500,11000)*np.exp(-K(1.1)*7);k=K(1.1)
    for i in range(38):
        t=r.exponential(.18);f=r.uniform(2500,9000);m=k>t;y[m]+=.35*np.sin(2*np.pi*f*(k[m]-t))*np.exp(-(k[m]-t)*r.uniform(25,70))
    return y/np.abs(y).max()*a
def buzz(a=.3):k=K(.5);return np.sign(np.sin(2*np.pi*185*k))*(np.sin(2*np.pi*7*k)>-.3)*np.exp(-k*2)*a*.5+np.sin(2*np.pi*92*k)*a*np.exp(-k*3)


H=S['stuck']['t']+.12
add(.3,whoosh(.3))
for i in range(4):add(.7+i*.3,whoosh(.13+.03*i))
add(H,boom(.9,70));y=noise(.25,200,2600)*np.exp(-K(.25)*22);add(H,y*.6);k=K(.9);add(H+.02,np.sin(2*np.pi*(96+10*np.sin(2*np.pi*23*k))*k)*np.exp(-k*6)*.35)
t=S['turn']['t'];add(t+S['turn']['L']*.52-.05,boom(.6))
t=S['black']['t'];add(t-.05,boom(.8,38))
t0=S['mont']['t']-.05;end=len(x)/sr
for i in range(9):
    u=t0+i*.5
    if u<end:add(u,boom(.55 if i%2==0 else .3,44))
k=K(end-t0);pad=sum(np.sin(2*np.pi*f*k) for f in(110,130.8,164.8,220))/4*np.minimum(1,k/.6)*np.minimum(1,(end-t0-k)/.5)*.16;add(t0,pad)
add(S['mont']['t']+S['mont']['L']+.35,boom(1.,40));add(S['mont']['t']+S['mont']['L']+.2,whoosh(.3))
sf.write('pre5.wav',np.clip(x*.9+b[:len(x)],-1,1),sr)
