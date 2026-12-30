BP=.5545;B0=20.02;DR=20.02;LD=DR-.02+BP
bn=[B0+k*BP for k in range(-36,42)];live=lambda t:t<8.9 or(t>=DR and not 28.3<t<28.86 and not 37.1<t<37.7)
z=K(D+1)
def bed(p,g,lo,hi,mod=0):put(bp(nz(D+1),lo,hi)*(1-mod+mod*np.sin(z*2*np.pi/BP))*np.interp(z,*zip(*p)),0,g,0,.25)
bed([(0,1),(20.0,.9),(26.5,.5),(28.3,.1),(28.8,0),(99,0)],.10,60,240)
bed([(0,0),(28.3,0),(28.9,1),(41.5,1),(42.6,.2)],.09,250,1100)
def chomp(t,g=1):put(bp(nz(.16),700,5200)*np.exp(-K(.16)*42),t,.42*g,.1,.35);put(np.sin(2*np.pi*(95*K(.25)-90*K(.25)**2))*np.exp(-K(.25)*20),t,.55*g,0,.3)
def chain(t,g=.12):
    for k in range(5):put(bp(nz(.05),1500,7000)*np.exp(-K(.05)*90),t+k*.055,g,r.uniform(-.3,.3),.2)
for t in bn:
    if 0<=t<8.9:chomp(t+.10,1 if t<2.3 else .35);chain(t,.10)
    if DR<=t<26.5:chomp(t+.10,.30)
whoosh(2.2,1.5,.22,200,1800);whoosh(8.6,1.1,.25,150,1500)
for i in range(3):put(np.sin(2*np.pi*190*K(.14))*np.exp(-K(.14)*28)+bp(nz(.14),900,5000)*np.exp(-K(.14)*50),12.75+i*.42,.5,(i-1)*.4,.4)
heart(14.2,19.6,.42,.8);whoosh(16.7,1.0,.18,250,1800)
z2=K(1.2);put((np.sin(2*np.pi*2350*z2)+.6*np.sin(2*np.pi*3710*z2))*np.exp(-z2*5),19.62,.16,.2,.6)
for k,d in enumerate((.17,.13,.09)):put((np.sin(2*np.pi*2500*K(.3))+.5*np.sin(2*np.pi*3900*K(.3)))*np.exp(-K(.3)*16),19.79+sum((.17,.13,.09)[:k]),.09,.2,.5)
boom(DR,.7,46);whoosh(DR,.6,.40,250,2600);boom(LD,.9,50);step(LD,'x',.6)
for i in range(3):put(np.sin(2*np.pi*170*K(.18))*np.exp(-K(.18)*22)+bp(nz(.18),900,5000)*np.exp(-K(.18)*40),DR+(i+1)*BP,.55,(i-1)*.4,.4)
for k in range(24):
    t=LD+.27+(k+.02)*BP/2
    if t<28.05:step(t,'x',.40 if t<26 else .5,.12*(-1)**k);put(bp(nz(.05),1500,5000)*np.exp(-K(.05)*70),t+.02,.05,0,.1)
r2=np.random.default_rng(4)
for t in LD+.9+np.sort(r2.gamma(2.2,1.0,170)):
    if t<27.2:put((np.sin(2*np.pi*r2.uniform(2100,3300)*K(.22))+.5*np.sin(2*np.pi*r2.uniform(3600,5200)*K(.22)))*np.exp(-K(.22)*18),t,r2.uniform(.012,.05),r2.uniform(-.8,.8),.4)
for t in np.arange(21.3,28.0,BP):breath(t,.42,.10)
breath(28.15,.6,.14);whoosh(28.35,.6,.25,400,5000);boom(28.88,.5,40)
T1=B0+17*BP
for j in range(14):step(T1+j*BP,'snow' if j<2 or j>11 else 'x',.34,.08*(-1)**j)
for k in range(5):
    t=T1+(2+2*k)*BP;q=K(1.4)
    for f,g in((1,1),(2,.4),(3,.16)):put(np.sin(2*np.pi*f_([62,66,69,74,78][k])*f*q)*np.exp(-q*3.2)*np.minimum(1,q/.004),t,.16*g,0,.6)
put(np.sin(2*np.pi*160*K(.1))*np.exp(-K(.1)*40),37.70,.4)
for m,dt in((74,0),(78,.09),(81,.18),(86,.27)):q=K(1.8);put(np.sin(2*np.pi*f_(m)*q)*np.exp(-q*2.4)*np.minimum(1,q/.004),37.72+dt,.13,0,.7)
breath(39.4,1.6,.10)
