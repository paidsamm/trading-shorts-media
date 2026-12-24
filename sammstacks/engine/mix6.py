import json,numpy as np,soundfile as sf,subprocess,re
src=open('mix5.py').read().split("H=S['stuck']")[0].split('\n',2)[2]
CARD=dict(race='RACE',chain='CHAIN',press='PLAN');OUT=dict(race='8-race-RACE',chain='9-dominoes-CHAIN',press='10-press-PLAN')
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
    if N=='race':
        t1,t2,t3,t4=(S[n]['t'] for n in('mot','rev','dis','end'));fall=t2+S['rev']['L']*.62;stop=t1+S['mot']['L']*.78
        add(0,boom(.8));beat(.1,fall,.46,.34);beat(t3,t4,.46,.36);pad(.1,fall,(110,165,220));pad(t3,end,(131,196,262,330),.13)
        add(t1,whoosh(.3));k=K(.5);add(stop,np.sin(2*np.pi*(420*k-330*k*k))*np.exp(-k*4)*.2);add(t2,whoosh(.35))
        k=K(.75);add(fall,np.sin(2*np.pi*(900*k-520*k*k))*np.exp(-k*1.5)*.16);add(fall+.62,boom(1.,40));add(t4,boom(.9));ding(t4,(523,659,784,1047));add(t4,noise(.5,1500,9000)*np.exp(-K(.5)*8)*.25)
    if N=='chain':
        b0,c0,d0=S['b']['t'],S['c']['t'],S['d']['t'];ST=[.62,1.25,b0+.25,b0+.95,c0+.45,c0+1.15,d0+.42,d0+1.05,d0+1.62,d0+2.15];LAND=d0+S['d']['L']+.62
        for i,t in enumerate(ST):add(t,clack(.45+.05*i,1500*.8**i));add(t,boom(.12+.08*i,60-2*i))
        pad(.1,LAND,(82,87),.10);k=K(LAND-ST[9]);add(ST[9],noise(LAND-ST[9],60,900)[:len(k)]*(k/k[-1])**2*.45)
        add(LAND,boom(1.3,34));add(LAND,noise(.7,60,1800)*np.exp(-K(.7)*7)*.6);add(S['f']['t']-.02,boom(.7,40));ding(S['f']['t']+.75,(440,),.12)
    if N=='press':
        def hiss(t,d,a=.2):y=noise(d,2500,9000);add(t,y*np.hanning(len(y))*a)
        def hyd(t,d,a=.2):k=K(d);add(t,(np.sign(np.sin(2*np.pi*(70+25*k/d)*k))*.35+np.sin(2*np.pi*(140+60*k/d)*k)*.5)*np.minimum(1,k/.08)*np.minimum(1,(d-k)/.05)*a)
        h=lambda n:S[n]['t']+S[n]['L']*.62;hyd(.1,1.35,.18)
        for n in('stop','rev','ego'):hyd(S[n]['t']-.1,h(n)-S[n]['t']+.1)
        add(h('stop')+.16,glass(.8));add(h('stop')+.2,boom(.9));hiss(h('stop')+.75,.4)
        k=K(.5);add(h('rev'),noise(.5,80,700)*np.hanning(len(k))*.7);add(h('rev')+.38,boom(.7,52));hiss(h('rev')+.95,.4)
        add(h('ego')+.3,noise(.12,300,7000)*np.exp(-K(.12)*40)*.9);add(h('ego')+.32,boom(.9));hiss(h('ego')+.72,.35)
        BR=S['plan']['t']+S['plan']['L']+.42;a=h('plan');hyd(S['plan']['t']-.1,a-S['plan']['t']+.1);add(a,clack(.6,500));k=K(BR-a);add(a,np.sin(2*np.pi*(180*k+260*k*k/(BR-a)))*(k/k[-1])**1.5*.22+noise(BR-a,300,2500)[:len(k)]*(k/k[-1])**2*.2)
        add(BR,boom(1.3,38));add(BR,glass(.5));add(BR,noise(.5,200,3500)*np.exp(-K(.5)*9)*.7);pad(S['end']['t']-.1,end,(131,196,262,330),.13);ding(S['end']['t']+S['end']['L']-.1,(784,1047),.1)
    m=np.clip(x*.92+b[:len(x)]*.85,-1,1);m[-int(.08*sr):]*=np.linspace(1,0,int(.08*sr))
    c,_=sf.read(f'c_{CARD[N]}.wav');nv=round(J['dur']*30);m=np.pad(m,(0,max(0,int(nv/30*sr)-len(m))))[:int(nv/30*sr)]
    sf.write('m.wav',np.concatenate([m,c]),sr)
    w=CARD[N];subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'nr_{N}.mp4','-i',f'card_{w}.mp4','-i','m.wav','-filter_complex','[0:v]setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[s]','-map','[v]','-map','[s]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart',f'final/{OUT[N]}.mp4'],check=True)
