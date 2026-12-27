import soundfile as sf_
from math import gcd
from scipy.signal import resample_poly
J=json.load(open('t16_box.json'));Q={s['n']:(s['t'],s['L']) for s in J['segs']};E_=lambda n:Q[n][0]+Q[n][1];q=lambda n:Q[n][0]
vo,_=sf_.read('vo_box.wav');vo=resample_poly(vo,2,1);put(vo,0,.95,0,.05)
T1=E_('a')+.32;Tm=E_('e')+.55;Tn=E_('f')+.55;Tg=Tn+1.55;Td=Tg+1.75;Ty=Td+1.75;T3=q('h')-.45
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
heart(.1,1.5,.5,.5);boom(T1-.5,.7);tink(T1-.48,.12);whoosh(T1,.6,.3)
for k in range(14):tink(T1+.55+r.uniform(0,.35),.07,1800,6000)
boom(T1+.55,.8,55);creak(T1+.7,.5,300,.05)
groove(T1+.9,E_('d')+.05,C);tink(E_('d')+.35,.12,1500,1520);groove(E_('d')+.75,Tm,C)
for _ in range(9):t=T1+1+r.uniform(0,6);z=K(.12);put(np.sin(2*np.pi*(2900*z+2600*z*z))*np.sin(np.pi*z/.12),t,.03,r.uniform(-.8,.8),.5)
heart(Tm,q('f')-.3,.5,.6);creak(Tm+.95,.6,260,.10);tink(q('f')-.12,.12,1400,1420);boom(Tn+.2,.5,60)
groove(Tn+.3,Ty,C,.22,.10);fire(Tg,Td,.06)
for i in range(6):tink(Td+i*.29,.10,900+160*i,905+160*i);step(Td+i*.29,'wood',.3)
whoosh(Ty-.1,.7,.25);score([(Ty,1.6,(50,57,62,66))],[(Ty+.1,74),(Ty+.35,78),(Ty+.6,81)])
step(T3+.05,'wood',.7);step(T3+.25,'wood',.7)
groove(T3+.4,E_('j')+.05,C);tink(E_('j')+.3,.12,1500,1520);wood(q('k')+.1,.7);groove(E_('j')+.6,q('l')-.1,C);creak(E_('k')+.45,.5,260,.10)
groove(q('l')+.1,q('n')-.1,C);boom(q('o')-.02,1.0,50);tink(q('o'),.1)
