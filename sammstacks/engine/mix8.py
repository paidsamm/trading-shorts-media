import json,numpy as np,soundfile as sf,subprocess,re
src=open('mix5.py').read().split("H=S['stuck']")[0].split('\n',2)[2]
CARD=dict(newyear='NEW',balloon='CUT',fomo='WAIT',tower='BORING');OUT=dict(newyear='15-new-year-NEW',balloon='16-balloon-CUT',fomo='17-fomo-WAIT',tower='18-towers-BORING')
for N in CARD:
    x,sr=sf.read(f'v_{N}.wav');J=json.load(open(f't_{N}.json'));S={q['n']:q for q in J['segs']};b=np.zeros(len(x)+2*sr);r=np.random.default_rng(2);end=len(x)/sr
    exec(src.split('\n',0)[0] if 0 else '\n'.join(l for l in src.split('\n') if not l.startswith('x,sr')))
    def clack(a=.5,f=900):k=K(.09);return (np.sin(2*np.pi*f*k)*np.exp(-k*70)+noise(.09,600,6000)[:len(k)]*np.exp(-k*110)*.7)*a
    def beat(t0,t1,step,a=.3):
        u=t0;i=0
        while u<t1-.1:add(u,boom(a if i%2==0 else a*.55,46));add(u+step/2,click(.09));u+=step;i+=1
    def pad(t0,t1,fs,a=.10):k=K(t1-t0);add(t0,sum(np.sin(2*np.pi*f*k) for f in fs)/len(fs)*np.minimum(1,k/.3)*np.minimum(1,(t1-t0-k)/.3)*a)
    def ding(t,fs=(740,1110,1480),a=.16):
        for i,f in enumerate(fs):k=K(.6);add(t+i*.07,np.sin(2*np.pi*f*k)*np.exp(-k*8)*a)
    T=lambda n:S[n]['t'];LL=lambda n:S[n]['L'];u=np.random.default_rng(9)
    def fall(t,d,f=900,a=.13):k=K(d);add(t,np.sin(2*np.pi*(f*k-f*.42*k*k/d))*np.exp(-k*1.2)*a)
    def pop(t,a=1.):add(t,noise(.09,300,8000)*np.exp(-K(.09)*55)*a);add(t,boom(.5*a,80))
    if N=='newyear':
        E0=T('e')+.05;pad(.1,E0,(98,116.5,147),.09)
        for i in range(10):add(i*E0/10,clack(.22,1500 if i%2 else 1100))
        for n in 'bcd':d=T(n)+.28;add(d,whoosh(.3));add(d+.62,boom(1.,46));add(d+.62,noise(.25,200,3000)*np.exp(-K(.25)*18)*.6)
        add(E0,boom(1.1,42));ding(E0,(523,659,784,1047));pad(E0,end,(131,165,196,262),.15)
        for i in range(7):
            q=E0+.15+i*.33;add(q,noise(.5,120,1800)*np.exp(-K(.5)*9)*.35);add(q+.12,noise(.5,3000,10000)*np.exp(-K(.5)*7)*.12)
    if N=='balloon':
        C=T('b')+LL('b')*.62;P=T('c')+LL('c')+.72;add(0,boom(.5));pad(.1,P,(110,131,165),.08);add(T('b'),whoosh(.2));pop(C,.7);ding(C+.12,(880,),.1)
        t=C+.4;k=K(P-C-.4);add(t,np.sin(2*np.pi*(90*k+75*k*k/(k[-1])))*(k/k[-1])**1.5*.16)
        while t<P:u0=(t-C)/(P-C);add(t,noise(.13,900,2600)*np.hanning(len(K(.13)))*(.08+.16*u0));t+=.26-.1*u0
        pop(P,1.4);add(P,boom(1.3,36));add(P,noise(.8,100,3000)*np.exp(-K(.8)*6)*.6);add(P+.45,boom(.7,55));pad(T('e'),end,(131,196,262),.13);ding(T('e')+LL('e')-.2,(784,1047),.1)
    if N=='fomo':
        J0=T('b')+.75;TP=J0+.75;DR=T('b')+LL('b')+.12;LN=DR+.95;k=K(TP);add(0,np.sin(2*np.pi*(110*k+95*k*k/k[-1]))*.13*np.minimum(1,k/.2));beat(0,J0,.42,.3)
        add(J0,whoosh(.4));add(TP,boom(.8));ding(TP,(784,988),.12);add(DR,buzz(.32));fall(DR,.95,1000,.17);add(LN,boom(1.3,34));add(LN,noise(.6,80,2000)*np.exp(-K(.6)*8)*.6);pad(LN+.4,T('d'),(98,116.5,147),.1);pad(T('d'),end,(131,196,262,330),.13);[ding(T('d')+.4+i*.45,(660+220*i,),.12) for i in(0,1)]
    if N=='tower':
        F1=T('d')+LL('d')*.42;B2=T('d')+LL('d')+.25;pad(.1,F1,(131,165,196),.08);t=.35
        while t<end-.3:add(t,clack(.16,900+u.uniform(-60,60)));t+=.62 if t<T('c') else .3
        for q in(T('b')+.15,T('b')+.95,T('c')+.15,T('c')+1.1,B2):add(q+.28,boom(.95,42));add(q+.28,noise(.12,100,1500)*np.exp(-K(.12)*30)*.5)
        add(F1-.1,noise(.6,200,1200)*np.hanning(len(K(.6)))*.3)
        for q in(.45,.6,.72,.95):add(F1+q,boom(1.,40+20*q));add(F1+q,noise(.2,100,2500)*np.exp(-K(.2)*20)*.6)
        pad(T('e'),end,(131,196,262,330),.13);ding(T('e')+LL('e')-.1,(784,1047),.1)
    m=np.clip(x*.92+b[:len(x)]*.85,-1,1);m[-int(.08*sr):]*=np.linspace(1,0,int(.08*sr))
    c,_=sf.read(f'c_{CARD[N]}.wav');nv=round(J['dur']*30);m=np.pad(m,(0,max(0,int(nv/30*sr)-len(m))))[:int(nv/30*sr)]
    sf.write('m.wav',np.concatenate([m,c]),sr)
    w=CARD[N];subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'nr_{N}.mp4','-i',f'card_{w}.mp4','-i','m.wav','-filter_complex','[0:v]setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[s]','-map','[v]','-map','[s]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart',f'final/{OUT[N]}.mp4'],check=True)
