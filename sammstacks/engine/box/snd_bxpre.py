import soundfile as sf_
from scipy.signal import resample_poly
J=json.load(open(f't16_{M}.json'));Q={s['n']:(s['t'],s['L']) for s in J['segs']};E_=lambda n:Q[n][0]+Q[n][1];q=lambda n:Q[n][0]
vo,_=sf_.read(f'vo_{M}.wav');vo=resample_poly(vo,2,1);put(vo,0,.95,0,.05)
def birds(a,b):
    for _ in range(int((b-a)*1.4)):t=r.uniform(a,b);z=K(.12);put(np.sin(2*np.pi*(2900*z+2600*z*z))*np.sin(np.pi*z/.12),t,.03,r.uniform(-.8,.8),.5)
def ding(t,g=.12,f=1500):tink(t,g,f,f+20)
def ring(t,n=2):
    for k in range(n):z=K(.4);put((np.sin(2*np.pi*440*z)+np.sin(2*np.pi*480*z))*np.minimum(1,z/.01)*np.minimum(1,(.4-z)/.01)*(.6+.4*np.sign(np.sin(2*np.pi*20*z))),t+k*.55,.08,0,.1)
def pluck(m,t,g=.10,d=.5):z=K(d);f=f_(m);put((np.sin(2*np.pi*f*z)+.45*np.sin(4*np.pi*f*z)+.2*np.sin(6*np.pi*f*z))*np.exp(-z*9)*np.minimum(1,z/.003),t,g,r.uniform(-.3,.3),.25)
def groove(a,b,ch,st=.27,g=.085,hat=1):
    t=a;i=0
    while t<b-.1:
        c=ch[(i//8)%len(ch)]
        if i%4==0:pluck(c[0]-12,t,g*1.7,.6)
        if i%2:pluck(c[1+(i//2)%3],t,g)
        if hat and i%2:z=K(.04);put(bp(nz(.04),6000,12000)*np.exp(-z*120),t,.05,0,.05)
        t+=st;i+=1
C=[(50,62,66,69),(47,59,62,66),(43,55,59,62),(45,57,61,64)];Cm=[(50,62,65,69),(46,58,62,65)]
