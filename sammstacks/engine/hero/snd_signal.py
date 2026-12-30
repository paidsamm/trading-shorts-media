BP=.5545;B0=20.02;DR=20.02;k_=lambda k:B0+k*BP
z=K(D+1);r2=np.random.default_rng(9)
def bed(p,g,lo,hi):put(bp(nz(D+1),lo,hi)*np.interp(z,*zip(*p)),0,g,0,.25)
bed([(0,1),(20,.8),(28.3,.2),(28.9,.6),(34.9,.6),(35.2,.1),(43,.1)],.09,60,240)
bed([(0,0),(34.9,0),(36,1),(37.1,1)],.09,250,1100)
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
for j in range(6):step(34.35+j*BP,'x',.34,.08*(-1)**j)
de=k_(27);put(np.sin(2*np.pi*(420*K(.9)-230*K(.9)**2))*np.exp(-K(.9)*3.2),de,.22,0,.6);boom(de,.7,38)
for t in np.sort(r2.uniform(35.0,37.0,26)):step(t,'x',r2.uniform(.05,.12),r2.uniform(-.8,.8))
whoosh(de+.35,1.7,.34,60,500);boom(36.75,.8,34)
