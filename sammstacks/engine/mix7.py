import json,numpy as np,soundfile as sf,subprocess,re
src=open('mix5.py').read().split("H=S['stuck']")[0].split('\n',2)[2]
CARD=dict(marble='SURVIVE',boat='LEAK',bridge='RULES',miner='DIG');OUT=dict(marble='11-marbles-SURVIVE',boat='12-boat-LEAK',bridge='13-bridge-RULES',miner='14-miners-DIG')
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
    if N=='marble':
        add(.42,whoosh(.3));add(.45,boom(.6));t=.6
        while t<T('e')+.9:
            d=26 if t<T('c') else 14 if t<T('d') else 7
            add(t,clack(u.uniform(.05,.16),u.uniform(1400,3400)));t+=u.exponential(1/d)
        for n,c in(('b',20),('c',12),('d',8)):
            add(T(n)+.55,boom(.8,48))
            for i in range(c):add(T(n)+.45+u.uniform(0,1.1),noise(.05,400,5000)*np.exp(-K(.05)*80)*u.uniform(.12,.3))
        pad(.1,T('e'),(98,147,196),.09);pad(T('e'),end,(131,196,262,330),.13);ding(T('e')+.95,(523,659,784,1047));beat(T('b'),T('e'),.46,.25)
    if N=='boat':
        w=noise(end,150,900)[:len(K(end))];k=K(end);add(0,w[:len(k)]*(.05+.03*np.sin(k*2.2)))
        for h in(.02,T('c')+.1,T('c')+.85,T('c')+1.45):
            add(h,clack(.6,500));d=T('d')+.2-h;add(h,noise(d,1800,7000)*np.minimum(1,K(d)/.2)*(.05 if h<1 else .11))
        s0=T('d')+.2;add(s0,noise(1.6,60,900)*np.hanning(len(K(1.6)))*.8);add(s0+.1,boom(.9,38))
        for i in range(26):f=u.uniform(300,900);k=K(.09);add(s0+.5+u.uniform(0,2.4),np.sin(2*np.pi*(f*k+f*2.5*k*k))*np.hanning(len(k))*.16)
        pad(.1,T('c'),(147,185,220),.08);pad(T('c'),s0+1,(110,116.5,165),.11);add(T('e')+.12,boom(.7,40));ding(T('e')+.3,(440,392),.1)
    if N=='bridge':
        pad(.1,T('e'),(110,165),.09);t=.2
        while t<T('e')+1.2:add(t,clack(.14,420));t+=.35
        for n in 'bcd':
            h=T(n)+LL(n)*.72;add(T(n)-.05,buzz(.22));add(h,noise(.14,300,4500)*np.exp(-K(.14)*32)*.9);add(h,boom(.6,58));k=K(.7);add(h+.05,np.sin(2*np.pi*(700*k-420*k*k))*np.exp(-k*3)*.09)
        f=T('e')+LL('e')*.86+.25;k=K(.95);add(f,np.sin(2*np.pi*(1100*k-480*k*k))*np.exp(-k*1.2)*.17);add(f+.05,whoosh(.4));add(T('f')-.12,boom(1.0,36));pad(T('f'),end,(98,147,196),.12)
    if N=='miner':
        pad(.1,T('d'),(110,138.6,165),.08);t=.2
        while t<T('d')+LL('d')-.1:
            q=T('d')<=t
            if not q:add(t,clack(.32,2300)+0);add(t+.01,noise(.09,200,2500)*np.exp(-K(.09)*40)*.35)
            t+=.42 if t<T('b') or t>T('c') else .3
        for i in range(4):add(T('b')-.2+i*(T('c')-T('b')+.2)/4,whoosh(.26))
        add(T('c')-.1,boom(.8));add(T('d')-.05,whoosh(.3));add(T('d')+.4,boom(.9,42));e0=T('d')+LL('d');add(e0,boom(.9));ding(e0,(523,659,784,1047));add(e0,noise(.4,1500,9000)*np.exp(-K(.4)*8)*.2);pad(e0,end,(131,196,262,330),.13)
    m=np.clip(x*.92+b[:len(x)]*.85,-1,1);m[-int(.08*sr):]*=np.linspace(1,0,int(.08*sr))
    c,_=sf.read(f'c_{CARD[N]}.wav');nv=round(J['dur']*30);m=np.pad(m,(0,max(0,int(nv/30*sr)-len(m))))[:int(nv/30*sr)]
    sf.write('m.wav',np.concatenate([m,c]),sr)
    w=CARD[N];subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'nr_{N}.mp4','-i',f'card_{w}.mp4','-i','m.wav','-filter_complex','[0:v]setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[s]','-map','[v]','-map','[s]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart',f'final/{OUT[N]}.mp4'],check=True)
