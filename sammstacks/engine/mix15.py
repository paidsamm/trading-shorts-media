import json,numpy as np,soundfile as sf,subprocess,re
src=open('mix5.py').read().split("H=S['stuck']")[0].split('\n',2)[2]
import sys
CARD=dict(year_raw2='CHANGE',year_clean='CHANGE',evals_raw='EVAL',evals_clean='EVAL',receipt_clean='FIRST')
OUT=dict(year_raw2='20-your-year-CHANGE-uncut-v3',year_clean='20-your-year-CHANGE-clean-v3',evals_raw='22-why-you-blow-evals-EVAL-uncut-v3',evals_clean='22-why-you-blow-evals-EVAL-clean-v3',receipt_clean='21-receipt-FIRST-clean-v3')
for V in CARD:
    N=V.split('_')[0]
    x,sr=sf.read(f'v_{V}.wav');J=json.load(open(f't_{V}.json'));S={q['n']:q for q in J['segs']};b=np.zeros(len(x)+2*sr);r=np.random.default_rng(2);end=len(x)/sr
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
    def thud(q,a=1.):add(q,boom(a,42));add(q,noise(.5,60,1800)*np.exp(-K(.5)*9)*.45*a);add(q+.02,clack(.5*a,240))
    if N=='year':
        add(.1,whoosh(.3));thud(.14,.7);pad(.1,T('a'),(110,165,220),.08);add(T('a')-.12,whoosh(.35))
        pad(T('a'),T('c'),(131,196,262),.09)
        for f in(.12,.42,.72):q=T('b')+LL('b')*f;add(q,clack(.45,1300));ding(q,(880,),.10)
        for i,n in enumerate('cdef'):
            q=T(n)+LL(n)*.6;add(T(n)-.05,noise(.12,1500,8000)*np.exp(-K(.12)*30)*.3);fall(q-.28,.28,700,.10);thud(q,.8+.2*i);add(q,buzz(.12))
            for z in range([2,3,5,9][i]):add(q+.05+z*.055,clack(.45,300+40*(z%4)))
        pad(T('c'),T('g'),(73,87,110),.09);beat(T('c'),T('f')+LL('f'),.5,.3)
        pad(T('g'),T('h'),(131,165,196),.08);q=T('g')+LL('g')*.35;add(q,noise(.22,2500,9000)*np.sin(np.pi*K(.22)/.22)*.35);q=T('g')+LL('g')*.72;add(q,noise(.3,2500,9000)*np.sin(np.pi*K(.3)/.3)*.3)
        q=T('h')+LL('h')*.72;fall(q,.6,420,.14);thud(q+.62,.6);q=T('i')+.12;thud(q,1.4);pad(q,end,(131,196,262,330),.15);ding(q+.1,(523,659,784,1047),.15)
    elif N=='receipt':
        def prt(t0,d):
            u0=t0
            while u0<t0+d:add(u0,noise(.022,1800,7000)*.32);u0+=.034
        prt(.05,.3)
        for n in 'bcdef':prt(T(n)-.06,.26)
        prt(T('g')-.06,.44);prt(T('h')+LL('h')-.12,.44)
        def wat(n,w):
            q=S[n];R=q['s'].split();ex=lambda z:len(z)+1.6+(2.2 if z[-1] in '.,?' else 0);T0=sum(map(ex,R));c=0
            for z in R:
                if z.lower().startswith(w):return q['t']+c/T0*q['L']+.09
                c+=ex(z)
        for i,(n,f) in enumerate((('b','blown'),('c','blown'),('d','passed'),('e','blown'))):
            q=wat(n,f)
            if n=='d':ding(q,(659,880,1175),.15);add(q,clack(.5,500))
            else:thud(q,.9);add(q,buzz(.14))
        beat(T('b'),T('g'),.5,.26);pad(.1,T('g'),(82,110,123),.08);q=T('g')+LL('g')*.35;thud(q,1.5);add(q,noise(.8,80,2600)*np.exp(-K(.8)*6)*.5);ding(q,(196,185),.12)
        pad(T('h'),T('j'),(73,110,147),.08);q=T('i')+.02;add(q,boom(1.2,36));q=T('j')+LL('j')*.36;thud(q,1.3);pad(q,end,(131,196,262,330),.15);ding(q+.08,(523,659,784,1047),.15)
    else:
        n0=noise(end,40,240);k=K(end);b[:len(n0)]+=n0[:len(b)]*.10*(1+.3*np.sin(k*2.1))[:len(n0)]
        add(.08,boom(.9,48));ding(.1,(392,370),.10);pad(.1,T('d'),(98,117,147),.08)
        q=T('b')+.55;add(q,clack(.6,700));ding(q,(880,1175),.10);add(T('c')+LL('c')*.2,clack(.5,900));add(T('c')+LL('c')*.75,clack(.7,300))
        L1=T('d')+min(.5,LL('d')*.6);L2=T('e')+.42
        add(L1-.25,whoosh(.3));thud(L1,1.1);add(L1+.03,buzz(.14));add(L2-.25,whoosh(.3));thud(L2,1.5);fall(L2,1.1,620,.14)
        add(L2+.25,noise(1.3,120,3200)*np.exp(-K(1.3)*2.6)*.5);thud(T('f')+.1,.8)
        beat(T('d'),T('f'),.44,.3);pad(T('d'),T('g'),(73,87,104),.09);ding(T('g'),(523,659,784),.14);pad(T('g'),T('i'),(131,165,196),.10);pad(T('i'),end,(131,196,262,330),.14)
    # busy layer sounds
    def toast(q,a=1.):
        for i,f in enumerate((1318,1760)):k=K(.28);add(q+i*.075,np.sin(2*np.pi*f*k)*np.exp(-k*16)*.13*a)
    def steps(t0,t1,a=.3):
        z=t0
        while z<t1:add(z,clack(a*.55,170));z+=.155
    def amb(t0,t1,lo,hi,a):k=K(t1-t0);n0=noise(t1-t0,lo,hi)[:len(k)];k=k[:len(n0)];add(t0,n0*np.minimum(1,k/.15)*np.minimum(1,(t1-t0-k)/.15)*a)
    def crowd(q,d,a,ooh=False):
        k=K(d);n0=(noise(d,350,1100)*.8+noise(d,900,2600)*(.25 if ooh else .7))[:len(k)];k=k[:len(n0)]
        add(q,n0*np.minimum(1,k/.08)*np.exp(-k*(1.6 if ooh else 1.1))*(1+.35*np.sin(k*(23 if not ooh else 7)))*a)
    def bark(q,a=.3):
        for i in range(2):k=K(.12);f=520-1500*k;add(q+i*.2,np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*np.exp(-k*26)*a*.5+noise(.12,500,2500)[:len(k)]*np.exp(-k*30)*a)
    def whine(q,a=.1):k=K(.5);add(q,np.sin(2*np.pi*np.cumsum(900+260*np.sin(k*6.3*1.2))/sr)*np.sin(np.pi*k/.5)*a)
    def coins(q):
        for i in range(5):k=K(.16);add(q+i*.045,np.sin(2*np.pi*(2300+u.integers(0,1400))*k)*np.exp(-k*30)*.10)
    if N=='year':
        H=[T(n)+LL(n)*.6 for n in 'cdef'];NEW=T('i')+.12;MU=[S.get(z) for z in 'mno']
        W=[MU[0]['t']-.05 if MU[0] else H[0]+.25,MU[1]['t']-.05 if MU[1] else H[2]+.2,MU[2]['t']-.05 if MU[2] else H[3]+.45]
        for q in [T('a')+.5]+[h+.05 for h in H]+[T('g')+.5,NEW+.45]:toast(q)
        bark(.5,.16);bark(T('b')+.2,.12);bark(NEW+.5,.3);bark(NEW+1.1,.25);whine(H[1]+.35);whine(W[2]+.1,.12)
        steps(W[0]-.9,W[0]+1.5);steps(W[1]-.9,W[1]+1.6);steps(W[2],W[2]+1.3,.2);steps(NEW+.35,NEW+1.15)
        amb(T('c'),T('d'),200,900,.035);amb(T('d')-.05,T('e')-.05,1500,9000,.10);amb(T('e'),T('f'),80,500,.05);amb(T('f'),T('g'),250,1200,.05);add(H[1]+.08,noise(1.2,40,420)*np.exp(-K(1.2)*3)*.6)
        for i in range(4):q=NEW+.15+i*.28;add(q,noise(.4,300,7000)*np.exp(-K(.4)*11)*.28);add(q,boom(.35,70))
    elif N=='evals':
        F=T('g')
        crowd(.05,2.0,.10);crowd(T('b'),2.2,.07);crowd(T('c')+LL('c')*.6,1.4,.14);crowd(L1+.05,1.0,.2,True);crowd(L2+.05,1.5,.28,True);crowd(F,2.4,.22);crowd(T('i'),2.0,.09)
        for q in(.35,T('c')+.7,L1+.1,T('f')+.15,T('i')+.35):toast(q)
        z=.6
        while z<end:add(z,noise(.5,60,700)*np.exp(-K(.5)*7)*.18);z+=.9
        k=K(end);n0=np.sin(2*np.pi*82*k)*.5+np.sin(2*np.pi*123*k)*.3;add(0,n0*(.012+.010*np.sin(k*.9)))
    else:
        for n in 'bcdef':toast(T(n)+.03,.8);coins(T(n)+.05)
        toast(T('a')+.25);q=T('g')+LL('g')*.35;toast(q+.1)
        z=.35
        while z<T('j')+LL('j')*.36:k=K(.07);add(z,np.sin(2*np.pi*1180*k)*np.minimum(1,(.07-k)/.01)*.06);z+=.7
        amb(0,T('j')+LL('j')*.36,70,260,.05);steps(.2,T('g'),.13)
        for q in(wat('b','blown'),wat('c','blown'),wat('e','blown')):
            for i in range(3):add(q+.35+i*.09,clack(.4,190+40*i))
    k=np.arange(len(b))/sr
    for z in [z for z in 'mno' if z in S]:
        q=S[z];b*=1-.8*np.clip((k-q['t']+.08)/.08,0,1)*np.clip((q['t']+q['L']+.12-k)/.1,0,1)
    m=np.clip(x*.92+b[:len(x)]*.85,-1,1);m[-int(.08*sr):]*=np.linspace(1,0,int(.08*sr))
    c,_=sf.read(f'c_{CARD[V]}.wav');nv=round(J['dur']*30);m=np.pad(m,(0,max(0,int(nv/30*sr)-len(m))))[:int(nv/30*sr)]
    sf.write('m.wav',np.concatenate([m,c]),sr)
    w=CARD[V];subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'nr_{V}.mp4','-i',f'card_{w}.mp4','-i','m.wav','-filter_complex','[0:v]setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[s]','-map','[v]','-map','[s]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart',f'final/{OUT[V]}.mp4'],check=True)
