import json,sys,os,subprocess,numpy as np,soundfile as sf
C=dict(risk=('33-size-RISK',2),odds=('34-five-in-a-row-ODDS',2),twins=('35-revenge-twins-CLOSE',2),net=('36-safety-net-NET',1),fish=('37-the-300-fish-FISH',1),vault=('38-vault-VAULT',1),five=('39-five-traders-WHO',1),days=('40-one-year-DAYS',1),doors=('41-wrong-door-DOOR',1),wrap=('42-your-trading-year-YEAR',1),tank=('43-moved-his-stop-TANK',1),button=('44-dont-press-it-BUTTON',1),loss=('45-same-loss-FIVE',1),lives=('46-your-size-is-your-lives-LIVES',1),test=('47-patience-test-TEST',1),chat=('48-group-chat-CHAT',1),chair=('49-youre-comfortable-CHAIR',1),cage=('50-no-back-CAGE',1),copy=('51-copy-and-paste-GOAL',1),offa=('offer-a',1),offb=('offer-b',1),offc=('offer-c',1),resets=('52-six-resets-CHANGE',1),hours=('53-screen-time-ZERO',1),bingo=('54-trader-bingo-BINGO',1),trans=('55-what-you-say-MEANS',1),fingers=('56-finger-down-FINGERS',1),letter=('57-letter-from-your-account-LETTER',1),graves=('58-rest-in-peace-GRAVES',1),review=('59-performance-review-FIRED',1),search=('60-search-history-SEARCH',1),years=('61-your-year-in-one-chart-YEARS',1),tier=('62-excuse-tier-list-TIER',1),tread=('63-treadmill-TREAD',1),chain=('64-ball-and-chain-CHAIN',1),mirror=('65-meet-the-guy-MIRROR',1),hole=('66-still-digging-HOLE',1),train=('67-the-change-train-TRAIN',1),stone=('68-start-tomorrow-STONE',1),wall=('69-fortieth-time-WALL',1),twoyou=('70-two-of-you-TWO',1),boat=('71-tied-to-the-dock-BOAT',1),nail=('72-dog-on-a-nail-NAIL',1))
sr=24000;r=np.random.default_rng(3);K=lambda d:np.arange(int(d*sr))/sr
def noise(d,lo,hi):
    n=r.normal(size=int(d*sr));F=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/sr);F[(f<lo)|(f>hi)]=0;y=np.fft.irfft(F,len(n));return y/np.abs(y).max()
def sw(d,f0,f1,p=1):k=K(d);f=f0+(f1-f0)*(k/d)**p;return np.sin(2*np.pi*np.cumsum(f)/sr)
def env(d,a=.02,b=.1):k=K(d);return np.minimum(1,k/a)*np.minimum(1,(d-k)/b)
def boom(a=.6,f=44):k=K(.6);return np.sin(2*np.pi*(f*k+70*(1-np.exp(-k*22))/22))*np.exp(-k*8)*a
def clack(a,f):k=K(.09);return (np.sin(2*np.pi*f*k)*np.exp(-k*70)+noise(.09,600,6000)*np.exp(-k*110)*.7)*a
def seq(fs,st,dec,a):
    o=np.zeros(int((len(fs)*st+.8)*sr))
    for i,f in enumerate(fs):k=K(.7);j=int(i*st*sr);o[j:j+len(k)]+=np.sin(2*np.pi*f*k)*np.exp(-k*dec)*a
    return o
def mixl(*x):
    o=np.zeros(max(map(len,x)))
    for y in x:o[:len(y)]+=y
    return o
def sq(y):return np.sign(y)*.5+y*.5
def sfx(k,a,d):
    q=lambda D:d or D
    if k=='toast':return seq((1318,1760),.075,16,.12)
    if k=='thud':return mixl(boom(a,42),noise(.5,60,1800)*np.exp(-K(.5)*9)*.42*a,clack(.4*a,240))
    if k=='pop':return mixl(noise(.09,300,8000)*np.exp(-K(.09)*55)*a*.7,boom(.35*a,80))
    if k=='whoosh':D=q(.35);return noise(D,300,3500)*np.hanning(int(D*sr))**1.4*.4*a
    if k=='ding':return seq((880,1175),.07,8,.16)
    if k=='win':return seq((523,659,784,1047),.07,5,.16)
    if k=='buzz':z=K(.4);return sq(np.sin(2*np.pi*140*z))*np.exp(-z*4)*.24*a
    if k=='step':return clack(.28*a,170)
    if k=='tick':return clack(.35*a,1500)
    if k=='blip':z=K(.11);return np.sin(2*np.pi*(420*1.06**d)*z)*np.exp(-z*22)*.22*a
    if k=='coin':
        z=K(.3);return (np.where(z<.06,np.sin(2*np.pi*1568*z),np.sin(2*np.pi*2093*z)))*np.exp(-z*12)*.13*a
    if k=='glass':
        y=noise(1.0,2500,11000)*np.exp(-K(1.0)*7);z=K(1.0)
        for i in range(26):
            t0=r.exponential(.16);f=r.uniform(2500,8000);m=z>t0;y[m]+=.35*np.sin(2*np.pi*f*(z[m]-t0))*np.exp(-(z[m]-t0)*r.uniform(25,70))
        return y/np.abs(y).max()*.42*a
    if k=='fall':D=q(.5);return sw(D,1000,320)*env(D)*.14*a
    if k=='clank':z=K(.5);return sum(np.sin(2*np.pi*f*z)*np.exp(-z*g) for f,g in((610,9),(1430,12),(2270,16),(3380,22)))*.10*a+np.pad(clack(.4*a,500),(0,len(z)-int(.09*sr)))
    if k=='creak':z=K(.7);return sq(np.sin(2*np.pi*np.cumsum(170+60*np.sin(z*9))/sr))*(.5+.5*np.sin(2*np.pi*31*z))*np.sin(np.pi*z/.7)*.10*a
    if k in('crowd','ooh'):
        D=q(1.6);z=K(D);o=k=='ooh';n0=noise(D,350,1100)*.8+noise(D,900,2600)*(.25 if o else .7);return n0*np.minimum(1,z/.08)*np.exp(-z*(1.6 if o else 1.1))*np.minimum(1,(D-z)/.15)*(1+.35*np.sin(z*(7 if o else 23)))*.22*a
    if k=='bark':return mixl(*[np.pad((sq(sw(.12,520,340))*.5+noise(.12,500,2500))*np.exp(-K(.12)*28)*.38*a,(int(i*.2*sr),0)) for i in range(2)])
    if k=='whine':z=K(.5);return np.sin(2*np.pi*np.cumsum(900+260*np.sin(z*7.5))/sr)*np.sin(np.pi*z/.5)*.10*a
    if k=='squeak':return sw(.18,1300,2300)*np.sin(np.pi*K(.18)/.18)*.13*a
    if k=='boing':z=K(.45);return np.sin(2*np.pi*np.cumsum(260+170*np.sin(z*46)*np.exp(-z*5)+z*300)/sr)*np.exp(-z*7)*.26*a
    if k=='beep':z=K(.14 if d<3 else .4);return np.sin(2*np.pi*(660 if d<3 else 1320)*z)*env(len(z)/sr,.005,.03)*.15*a
    if k=='puff':return noise(.6,150,2400)*np.exp(-K(.6)*7)*.5*a
    if k=='motor':z=K(d);f=70+75*(z/d);return (sq(np.sin(2*np.pi*np.cumsum(f)/sr))*.5+np.sin(2*np.pi*np.cumsum(f*2.02)/sr)*.3)*env(d,.1,.03)*.15*a*(.6+.4*z/d)
    if k=='rumble':z=K(d);return noise(d,30,260)*(.3+.7*z/d)*env(d,.2,.15)*.62*a
    if k=='wind':z=K(d);return noise(d,250,1500)*(.6+.4*np.sin(z*2.3))*env(d,.1,.3)*.13*a
    if k=='servo':D=q(.8);z=K(D);return sq(np.sin(2*np.pi*np.cumsum(230+50*np.sin(z*8))/sr))*env(D)*.055*a
    if k=='arcade':
        D=d;o=np.zeros(int(D*sr)+sr);N=[523,659,784,1047,784,659,587,698,880,1175,880,698];i=0;t=0
        while t<D-.1:z=K(.12);j=int(t*sr);o[j:j+len(z)]+=np.sign(np.sin(2*np.pi*N[i%12]*z))*np.exp(-z*16)*.035*a;t+=.125;i+=1
        return o[:int(D*sr)]
    if k=='chirp':return mixl(*[np.pad(sw(.08,2600,3600)*np.sin(np.pi*K(.08)/.08)*.14*a,(int(i*.11*sr),0)) for i in range(3)])
    if k=='powerup':return seq((392,523,659,784,1047),.05,14,.13*a)
    if k=='splat':return mixl(noise(.35,80,1200)*np.exp(-K(.35)*13)*.6*a,sw(.3,300,90)*np.exp(-K(.3)*9)*.3*a)
    if k=='firework':return mixl(boom(.45*a,70),noise(.5,300,7500)*np.exp(-K(.5)*9)*.3*a)
    if k=='rocket':z=K(d);return noise(d,40,900)*(.55+.25*np.sin(z*31))*env(d,.12,.04)*.5*a
    if k=='alarm':return mixl(*[np.pad(sq(sw(.1,980,980))*env(.1,.005,.02)*.16*a,(int(i*.14*sr),0)) for i in range(3)])
    if k in('growl','roar'):
        D=q(1.2);z=K(D);ro=k=='roar';f=(95 if ro else 62)+(45 if ro else 12)*np.sin(np.pi*z/D)+6*np.sin(z*57);ph=2*np.pi*np.cumsum(f)/sr;y=sum(np.sin(ph*h+h)/h**.7 for h in range(1,9))*(.55+.45*np.sin(2*np.pi*(27 if ro else 19)*z));y=y/np.abs(y).max()+noise(D,120,1800)*(.6 if ro else .2);return np.tanh(y*1.6)*np.minimum(1,z/.07)*np.minimum(1,(D-z)/.35)*(.5 if ro else .26)*min(a,1.3)
    if k=='drip':return sw(.12,700,1500)*np.exp(-K(.12)*20)*.2*a
    print('?? sound',k);return np.zeros(10)
def music(end,turn,fast,seed):
    b=np.zeros(int(end*sr)+sr);step=.42 if fast else .5;root=[73.4,82.4,65.4,69.3][seed%4]
    def add(t,s):
        i=int(t*sr);s=s[:max(0,len(b)-i)];b[i:i+len(s)]+=s
    t=.0;i=0
    while t<end-.15:
        maj=t>=turn;add(t,boom(.30 if i%2==0 else .16,48));add(t+step/2,noise(.04,5000,11000)*np.exp(-K(.04)*110)*.07)
        z=K(step*.9);n=[1,1,1.5,1,1.189,1,1.5,1.335] if not maj else [1,1.26,1.5,2,1.5,1.26,1.5,2];f=root*n[i%8];add(t,(np.sin(2*np.pi*f*z)+.4*np.sin(4*np.pi*f*z)+.2*np.sin(6*np.pi*f*z))*np.exp(-z*3.5)*.13)
        if maj and i%2==0:
            for m in(4,5.04,6):z=K(step*2);add(t,np.sin(2*np.pi*root*m*z)*np.exp(-z*2)*.035)
        t+=step;i+=1
    return b
for si,m in enumerate(sys.argv[1:] or C):
    J=json.load(open(f't16_{m}.json'));E=json.load(open(f'e16_{m}.json'));end=J['dur'];nv=round(end*30);n=int(nv/30*sr);fx=np.zeros(n+3*sr)
    for e in E['ev']:
        if e['t']<0 or e['t']>=end:continue
        y=sfx(e['k'],e['a'],e['d']);i=int(e['t']*sr);y=y[:len(fx)-i];fx[i:i+len(y)]+=y
    bed=music(end,E['bed'].get('turn',end) or end,E['bed'].get('fast',0),si)[:n]
    name,nvr=C[m]
    if nvr==1:bed=bed*1.25
    for v,tag in(('u','uncut'),('c','clean'))[:nvr]:
        x,_=sf.read(f'v16_{m}_{v}.wav');x=np.pad(x,(0,max(0,n-len(x))))[:n];e2=np.convolve(np.abs(x),np.ones(1200)/1200,'same');du=1-.42*np.clip(e2/.06,0,1)
        q=x*.95+np.tanh(fx[:n]*.8)*.8*du+bed*.9*(1-.35*np.clip(e2/.06,0,1));q=np.clip(q,-1,1);q[-int(.08*sr):]*=np.linspace(1,0,int(.08*sr));sf.write(f'm17_{m}{v}.wav',q,sr)
        out=f'final/{name}'+(f'-{tag}' if nvr==2 else '')+'.mp4';subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'r16_{m}_{v}.mp4','-i',f'm17_{m}{v}.wav','-map','0:v','-map','1:a','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],check=True)
        p=subprocess.run(['ffprobe','-v','error','-show_entries','stream=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout.split();print(name,tag,p,round(os.path.getsize(out)/1e6,1),'MB',flush=True)
