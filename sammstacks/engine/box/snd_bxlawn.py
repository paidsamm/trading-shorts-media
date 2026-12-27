exec(open('snd_bxpre.py').read())
T1=E_('h')+.35;T2=T1+1.55;Ty=q('i')-.95;Tm=E_('j')+.12;M2=Tm+.95;Tr=q('k')-.5
def motor(a,b,f=58,g=.13):
    d=b-a;z=K(d);p=2*np.pi*np.cumsum(f+3*np.sin(z*7))/sr;y=np.tanh(2*np.sin(p)+np.sin(2*p+.4))*.6+bp(nz(d),200,1800)*.25*(1+np.sin(p));put(y*np.minimum(1,z/.08)*np.minimum(1,(d-z)/.1),a,g,0,.08)
groove(.1,E_('d')+.1,C);ding(q('b')+.35,.14,1800);heart(q('e'),q('h')+.2,.5,.6);boom(q('h'),.8,50);tink(E_('h')+.1,.12)
whoosh(T1-.2,.4,.2);creak(T1+.4,.45,260,.1);ding(T1+.75,.13,1400);groove(T1+.7,Ty,C)
birds(Ty,D-.4);motor(Ty,q('i')-.1);groove(Ty,Tm,C,.27,.07);whoosh(Tm-.1,.35,.2);motor(Tm,M2,66);whoosh(M2-.1,.35,.2);motor(M2,Tr,62)
for i in range(6):whoosh(M2+.1+i*.13,.25,.10,600,4000)
groove(Tm,Tr,C,.18,.10);whoosh(Tr-.1,.4,.2);motor(Tr,D-.3,64,.045);groove(Tr,D-.2,C,.22,.10)
