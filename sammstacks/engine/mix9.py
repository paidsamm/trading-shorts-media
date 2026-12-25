import json,numpy as np,soundfile as sf,subprocess,re
src=open('mix5.py').read().split("H=S['stuck']")[0].split('\n',2)[2]
CARD=dict(vital='ALIVE');OUT=dict(vital='19-four-rules-ALIVE')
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
    IN=[T(n)+LL(n)*.52 for n in 'bcde'];O=T('f')+.62;B=T('f')+LL('f')+.18;G=T('g')+.02
    def heart(t0,t1,step,a):
        t=t0
        while t<t1-.05:add(t,boom(a,50));add(t+.16,boom(a*.6,46));k=K(.09);add(t,np.sin(2*np.pi*980*k)*np.minimum(1,(.09-k)/.02)*np.minimum(1,k/.005)*.07);t+=step
    heart(.12,IN[1],.91,.42);heart(IN[1]+.45,O,.527,.42);heart(O+.1,B-.1,.30,.55)
    pad(.1,IN[1],(82,87,123),.08);pad(IN[1],O,(98,147,196),.08)
    for i,q in enumerate(IN):
        add(q-.45,whoosh(.28));add(q,clack(.8,420));add(q,boom(.8,52));add(q+.02,buzz(.10));k=K(.7);add(q+.05,np.sin(2*np.pi*(220*k+(110+70*i)*k*k))*np.sin(np.pi*k/.7)*.10)
        if i==3:ding(q+.3,(523,659,784,1047),.12)
    add(O,clack(.8,300));add(O,buzz(.35));fall(O,B-O,520,.16);k=K(G-B);add(B,np.sin(2*np.pi*960*k)*np.minimum(1,(G-B-k)/.03)*.11)
    add(B,boom(1.4,34));add(B,noise(.8,80,2600)*np.exp(-K(.8)*6)*.6)
    add(G+.18,clack(.9,420));add(G+.18,boom(1.1,48));pad(G+.2,end,(131,196,262,330),.14);ding(G+.3,(523,659,784,1047),.14);heart(G+.45,end,.527,.35)
    m=np.clip(x*.92+b[:len(x)]*.85,-1,1);m[-int(.08*sr):]*=np.linspace(1,0,int(.08*sr))
    c,_=sf.read(f'c_{CARD[N]}.wav');nv=round(J['dur']*30);m=np.pad(m,(0,max(0,int(nv/30*sr)-len(m))))[:int(nv/30*sr)]
    sf.write('m.wav',np.concatenate([m,c]),sr)
    w=CARD[N];subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'nr_{N}.mp4','-i',f'card_{w}.mp4','-i','m.wav','-filter_complex','[0:v]setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[s]','-map','[v]','-map','[s]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart',f'final/{OUT[N]}.mp4'],check=True)
