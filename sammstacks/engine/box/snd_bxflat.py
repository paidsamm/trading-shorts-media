exec(open('snd_bxpre.py').read())
T1=E_('h')-.1;Tm=T1+1.75;Tr=q('i')-.45;Tt=E_('l')+.02
groove(.1,q('e')-.05,C);whoosh(q('a')+.55,.5,.25);wood(q('a')+1.1,.35);ding(E_('e')+.12,.14,1500);groove(q('f')-.1,E_('g'),C);groove(q('h')-.1,Tm,C);creak(T1+.3,.45,260,.1);ding(T1+.65,.13,1400)
N0=0
for i in range(int((Tr-Tm)*60)):
    t=Tm+i/60;k=(t-Tm-.35)/(Tr-Tm-1.0);n0=0 if k<=0 else min(100,round(100*k**1.7) or 1)
    if n0>N0:put(np.sin(2*np.pi*(700+9*n0)*K(.05))*np.exp(-K(.05)*70),t,.08,0,.1);N0=n0
groove(Tm,Tr,C,.19,.10);ding(Tr-.55,.18,1800);whoosh(Tr-.1,.5,.25);birds(Tr,D-.4);groove(Tr,q('l')-.05,C);ding(q('k')-.3,.10,1500)
boom(Tt,.7,55);score([(Tt,.4,(50,57,62,66))],[(Tt+.05,81),(Tt+.16,86)]);groove(q('m')-.05,D-.2,C,.22,.11);whoosh(E_('m')+.1,.5,.2);creak(E_('m')+.5,.7,140,.09)
t=E_('m')+.4;z=K(1.0);put(bp(nz(1.0),2500,9000)*np.exp(-z*2),t,.07,0,.1)
