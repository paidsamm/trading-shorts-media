exec(open('snd_bxpre.py').read())
T1=E_('b')+.1;Tc=q('c')-.15;Tp=E_('c')+.1;Tq=E_('i')+.1;T2=q('j')-.35
groove(.1,q('b')-.05,Cm,.2,.09);heart(.2,q('b'),.4,.45);step(q('b')-.25,'wood',.6);groove(q('b'),T1,C)
creak(T1+.25,.45,260,.1);ding(T1+.6,.12,1400);groove(q('c')-.1,Tp,C)
ring(Tp+.05,2);groove(q('d')-.1,q('h')-.4,[(53,57,60,65),(48,55,60,64)],.27,.075)
boom(q('h')-.1,.9,45);heart(q('h')+.2,Tq,.5,.6)
for i in range(19):t=Tq+.12+i*.05;put(np.sin(2*np.pi*(900-25*i)*K(.03))*np.exp(-K(.03)*90),t,.10,0,.05)
ding(Tq+1.12,.16,1800);whoosh(T2-.1,.5,.25);birds(T2,D-.5);groove(T2,E_('k')+.05,C);ding(E_('k')+.15,.12,1500);groove(q('l'),D-.2,C,.22,.1)
