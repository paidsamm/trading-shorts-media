src=open('sculpt.py').read();exec(src[:src.index("# ---------- HEAD (cm, then scaled)")].split("# ---------- skeleton")[0])
def emit0(name,d,lo,h,piv=(0,0,0)):
    v,n,f,A=mesh(d,lo,h,(.01,.04,.09));vi,f2,uv=boxuv(v,n,f,2);c=np.repeat(A[:,None],3,1);v=v-np.array(piv);wi=np.zeros((len(v),4));ww=np.zeros((len(v),4));ww[:,0]=1;emit(name,v[vi],n[vi],f2,uv,c[vi],wi[vi],ww[vi])
fur=lambda P,a=1:-.012*a*np.abs(noise([P[0]*1.0,P[1]*.8+P[2]*.5,P[2]*.45],5,0))-.010*a*noise(P,3,1)
h=.012;lo=(-.32,.30,-1.0);P=grid(lo,(.32,1.32,.62),h);x,y,z=P;a=[np.abs(x),y,z]
d=ell(P,(0,.80,.28),(.17,.235,.27));d=smin(d,ell(P,(0,.79,-.12),(.135,.165,.34)),.12);d=smin(d,ell(P,(0,.80,-.42),(.145,.18,.19)),.10);d=smin(d,cap(P,(0,.92,.34),(0,1.08,.52),.15,.115),.10);d=smin(d,ell(P,(0,1.0,.20),(.12,.10,.24)),.08)
d=smin(d,cap(P,(0,.82,-.55),(0,.60,-.80),.055,.085),.05);d=smin(d,cap(P,(0,.60,-.80),(0,.42,-.90),.08,.02),.04);d+=fur(P,2.2);emit0('wbody',d,lo,h)
h=.008;lo=(-.2,.88,.38);P=grid(lo,(.2,1.44,1.06),h);x,y,z=P;a=[np.abs(x),y,z];d=ell(P,(0,1.13,.60),(.115,.115,.135));d=smin(d,cap(P,(0,1.11,.68),(0,1.065,.90),.068,.042),.05);d=smin(d,cap(P,(0,1.05,.66),(0,1.02,.84),.045,.028),.02);d=smin(d,ell(P,(0,1.088,.925),(.026,.022,.022)),.01);d=smin(d,ell(a,(.10,1.07,.55),(.055,.10,.09)),.05);er=cap(a,(.062,1.20,.55),(.085,1.355,.545),.046,.006);er=smax(er,-cap(a,(.066,1.22,.60),(.085,1.34,.59),.026,.004),.01);d=smin(d,er,.02);d=smax(d,-ell(a,(.052,1.145,.715),(.026,.014,.03)),.012);d+=fur(P,.7);emit0('whead',d,lo,h,(0,1.06,.50))
h=.008
for nm,top,kn,an in(('wfu',(0,.74,0),(0,.42,.02),None),('whu',(0,.76,0),(0,.44,.05),None)):
    lo=(-.13,.34,-.16);P=grid(lo,(.13,.95,.18),h);d=smin(ell(P,(0,.72,0),(.07,.15,.11)),cap(P,top,kn,.07,.040),.05)+fur(P,.9);emit0(nm,d,lo,h,(0,.74,0))
for nm,b in(('wfl',(0,.05,0)),('whl',(0,.05,-.02))):
    lo=(-.09,-.02,-.16);P=grid(lo,(.09,.52,.16),h);d=cap(P,(0,.44,0),(0,.24,-.05 if nm=='whl' else 0),.042,.030);d=smin(d,cap(P,(0,.24,-.05 if nm=='whl' else 0),b,.030,.026),.02);d=smin(d,ell(P,(0,.03,b[2]+.035),(.042,.032,.065)),.02);d=smax(d,-y_ if False else -P[1],.004)+fur(P,.4);emit0(nm,d,lo,h,(0,.43,0))
json.dump(dict(parts=OUT),open('char/wolf.json','w'),default=float);open('char/wolf.bin','wb').write(b''.join(BIN))
