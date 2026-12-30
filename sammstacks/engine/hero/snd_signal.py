BP=.5545;B0=20.02;DR=20.02;k_=lambda k:B0+k*BP
z=K(D+1);r2=np.random.default_rng(9)
def bed(p,g,lo,hi):put(bp(nz(D+1),lo,hi)*np.interp(z,*zip(*p)),0,g,0,.25)
bed([(0,1),(20,.8),(28.3,.2),(28.9,.6),(37.0,.6),(37.2,.1),(43,.1)],.09,60,240)
bed([(0,0),(37.7,0),(39,1),(42.6,1)],.09,250,1100)
def buzz(t,g=.3,d=.34):
    q=K(d);y=np.tanh(np.sin(2*np.pi*148*q)*3)*(.6+.4*np.sign(np.sin(2*np.pi*25*q)))+bp(nz(d),900,3500)*.25;put(y*np.minimum(1,q/.01)*np.minimum(1,(d-q)/.03),t,g,0,.35)
def ping(t,g=.14):
    for f,dt in((1318,0),(1760,.10)):q=K(1.0);put((np.sin(2*np.pi*f*q)+.3*np.sin(4*np.pi*f*q))*np.exp(-q*6)*np.minimum(1,q/.003),t+dt,g,0,.6)
t0=k_(-16)+.06;boom(t0,.7,44);ping(t0,.2)
for i,k in enumerate((-16,-14,-12,-10,-8,-7,-6,-5,-4,-3,-2,-1)):buzz(k_(k)+(.06 if i==0 else 0),.34 if -9<k<-3 else .22)
for k in(-10,-8,-6,-4,-2):ping(k_(k),.08)
whoosh(k_(-10)-.05,.35,.18,300,2200);heart(17.8,19.8,.42,.8);whoosh(19.2,.8,.28,200,2400)
boom(DR,1,46);whoosh(DR,.6,.36,250,2600)
for k in range(26):
    t=DR+.06+k*BP/2
    if t<27.65:step(t,'x',.42 if t<24.4 or t>26.6 else .16,.12*(-1)**k)
for t in np.sort(r2.uniform(DR+.2,34.8,620)):
    if not 28.3<t<28.86:step(t,'x',r2.uniform(.03,.11)*(1 if t<28.3 else .75),r2.uniform(-.9,.9))
for t in np.sort(r2.uniform(24.4,26.8,9)):whoosh(t,.9,.13,180,1500,r2.uniform(-.7,.7))
put(bp(nz(.55),700,5200)*np.exp(-K(.55)*5),27.62,.40,0,.3);whoosh(27.9,.5,.2,300,2600);breath(28.32,.5,.16);boom(28.87,.7,42);buzz(28.9,.35,.45)
for t in(30.0,31.1,31.7,32.2):buzz(t,.20)
f=k_(22);whoosh(f-.05,.3,.22,500,4000);put(np.sin(2*np.pi*170*K(.12))*np.exp(-K(.12)*36)+bp(nz(.12),1200,5000)*np.exp(-K(.12)*60)*.5,f+.34,.5);put(np.sin(2*np.pi*(700*K(.25)-1100*K(.25)**2))*np.exp(-K(.25)*9),f+.62,.10,0,.4)
def shove(t,p=0):
    q=K(.30);put(np.sin(2*np.pi*(120*q-130*q*q))*np.exp(-q*17)+bp(nz(.30),250,1700)*np.exp(-q*24)*1.3,t,.55,p*.5,.2);whoosh(t-.10,.32,.20,300,2200,-p*.5)
for k in range(1,15):step(33.15+k*BP/2,'x',.24,.1*(-1)**k)
for k,s_ in((24.7,-1),(25.3,1),(26,-1),(26.5,1),(27,-1),(27.9,1),(28.4,-1),(28.9,1),(29.4,-1),(29.9,1),(30.4,-1)):shove(k_(k),s_)
for t in(33.9,35.1,36.2):breath(t,.35,.14)
for t in np.sort(r2.uniform(34.8,42.2,260)):step(t,'x',r2.uniform(.02,.07)*(1 if t<37.1 or t>37.7 else .4),r2.uniform(-.9,.9))
breath(37.15,.45,.16);whoosh(37.25,.5,.24,300,2600);LT=k_(32)-.02;step(LT,'x',.6);boom(LT,.8,48)
for f,g in((523,1),(784,.6),(1047,.35)):q=K(2.4);put(np.sin(2*np.pi*f*q)*np.exp(-q*1.8)*np.minimum(1,q/.01),LT,.13*g,0,.7)
D_=k_(36);put(np.sin(2*np.pi*160*K(.1))*np.exp(-K(.1)*40),D_-.02,.45)
for m,dt in((74,0),(78,.09),(81,.18),(86,.27)):q=K(1.8);f=440*2**((m-69)/12);put(np.sin(2*np.pi*f*q)*np.exp(-q*2.4)*np.minimum(1,q/.004),D_+dt,.15,0,.7)
breath(40.6,1.4,.12)
