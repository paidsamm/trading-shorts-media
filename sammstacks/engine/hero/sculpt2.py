# Sculpts the character from signed distance fields -> smooth meshes, skin weights, baked shading, hair strands
import numpy as np,json,sys
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates,gaussian_filter
F=np.float32;ar=lambda *a:np.array(a,F)
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
def ell(P,c,r):q=[(P[i]-c[i]) for i in range(3)];k0=np.sqrt(sum((q[i]/r[i])**2 for i in range(3)))+1e-6;k1=np.sqrt(sum((q[i]/r[i]**2)**2 for i in range(3)))+1e-6;return k0*(k0-1)/k1
def cap(P,a,b,ra,rb=None,ret=False):
    rb=ra if rb is None else rb;a=np.array(a,float);b=np.array(b,float);v=b-a;t=np.clip(sum((P[i]-F(a[i]))*F(v[i]) for i in range(3))/F(v@v),0,1);d=np.sqrt(sum((P[i]-F(a[i])-t*F(v[i]))**2 for i in range(3)))-(ra+(rb-ra)*t);return (d,t) if ret else d
def rbox(P,c,b,r):q=[np.abs(P[i]-c[i])-(b[i]-r) for i in range(3)];return np.sqrt(sum(np.maximum(x,0)**2 for x in q))+np.minimum(np.maximum(np.maximum(q[0],q[1]),q[2]),0)-r
def tor(P,c,R,r,sx=1,sz=1):x=(P[0]-c[0])/sx;z=(P[2]-c[2])/sz;q=np.sqrt(x*x+z*z)-R;return np.sqrt(q*q+(P[1]-c[1])**2)-r
def grid(lo,hi,h):return np.meshgrid(*[np.arange(a,b,h,dtype=F) for a,b in zip(lo,hi)],indexing='ij')
rg=np.random.default_rng(4);NZ=[gaussian_filter(rg.normal(size=(64,64,64)),s,mode='wrap') for s in(1.6,3)];NZ=[(n/np.abs(n).max()).astype(F) for n in NZ]
def noise(P,f,k=0):return map_coordinates(NZ[k],[(P[i]*f*16)%64 for i in range(3)],order=1,mode='grid-wrap')
def mesh(d,lo,h,ao=(.01,.03,.07)):
    v,f,_,_=marching_cubes(d,0);g=np.gradient(d);n=np.stack([map_coordinates(q,v.T,order=1) for q in g],-1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    A=np.ones(len(v));
    for i,s in enumerate(ao):q=v+n*(s/h);A-=np.clip(s-map_coordinates(d,q.T,order=1,mode='nearest'),0,s)/s*(.42,.34,.3)[i]
    return v*h+np.array(lo),n,f,np.clip(A,.12,1)
def boxuv(v,n,f,s):
    fn=np.abs(n[f].sum(1));ax=fn.argmax(1);key=f.astype(np.int64)*3+ax[:,None];u,inv=np.unique(key.ravel(),return_inverse=True);vi=u//3;a=u%3;p=v[vi]
    uv=np.where((a==0)[:,None],p[:,[2,1]],np.where((a==1)[:,None],p[:,[0,2]],p[:,[0,1]]))*s;return vi,inv.reshape(-1,3),uv
OUT={};BIN=[];off=0
def faces(W,lash=False):
    q=(W-HO)/HS;X=np.abs(q[:,0]);s=np.sign(q[:,0]);Y=q[:,1];Z=q[:,2];g=lambda a,b,c,sg:np.exp(-((X-a)**2+(Y-b)**2+(Z-c)**2)/sg**2);O=[]
    ex,ey,ez=X-3.05,Y-1.0,Z-6.75;r=np.sqrt(ex*ex+ey*ey+ez*ez);tl=ey-.1*ex;f=np.ones(len(q)) if lash else np.clip((2.0-r)/.3,0,1)*np.clip((1.8-tl)/1.2,0,1)*np.clip((tl-.02)/.25,0,1)*np.clip(ez/.4,0,1);a=.66*f;d=np.zeros_like(q);d[:,1]=ey*np.cos(a)-ez*np.sin(a)-ey;d[:,2]=ez*np.cos(a)+ey*np.sin(a)-ez;O.append(d)
    b=np.exp(-((Y-3.3)/1.5)**2)*np.clip((Z-2)/2,0,1);d=np.zeros_like(q);d[:,1]=b*(.85*np.exp(-((X-1.2)/1.7)**2)-.30*np.exp(-((X-4.9)/1.5)**2));O.append(d)
    d=np.zeros_like(q);d[:,1]=-b*.62*np.exp(-((X-1.2)/2.0)**2);d[:,0]=-s*b*.22*np.clip(X/1,0,1);O.append(d)
    c=g(2.7,-5.4,7.4,1.7);k=g(4.2,-1.5,5.5,2.2);d=np.zeros_like(q);d[:,0]=s*.42*c;d[:,1]=.72*c+.28*k;d[:,2]=-.18*c+.15*k;O.append(d)
    d=np.zeros_like(q);d[:,1]=-.62*c-.12*k;d[:,0]=s*.08*c;O.append(d);return [o*HS for o in O]
def emit(name,v,n,f,uv,col,wi=None,ww=None,mo=None):
    global off
    e=dict(nv=len(v),nf=len(f));
    for k,a in(('p',v.astype(F)),('n',n.astype(F)),('uv',uv.astype(F)),('c',col.astype(F)),('i',f.astype(np.uint32)))+((('si',wi.astype(np.uint16)),('sw',ww.astype(F))) if wi is not None else ())+tuple((f'm{i}',m.astype(F)) for i,m in enumerate(mo or [])):
        b=a.tobytes();b+=b'\0'*(-len(b)%4);e[k]=[off,a.size,a.dtype.name];BIN.append(b);off+=len(b)
    OUT[name]=e;print(name,len(v),len(f),flush=True)
# ---------- skeleton (metres, arms 28 degrees out)
sn,cs=np.sin(np.radians(28)),np.cos(np.radians(28));J=dict(hip=(0,.97,0),spine=(0,1.12,0),chest=(0,1.30,0),neck=(0,1.52,-.012),head=(0,1.60,0))
for s,q in((1,'L'),(-1,'R')):
    S=np.array((s*.178,1.445,-.01));d=np.array((s*sn,-cs,0));J.update({'sh'+q:S,'el'+q:S+d*.285,'ha'+q:S+d*.545,'hp'+q:(s*.095,.93,0),'kn'+q:(s*.10,.50,.012),'an'+q:(s*.10,.09,-.01)})
J={k:tuple(float(x) for x in v) for k,v in J.items()};BN=list(J);PAR=dict(hip=None,spine='hip',chest='spine',neck='chest',head='neck',**{a+q:p+(q if p not in('chest','hip') else '') for q in 'LR' for a,p in(('sh','chest'),('el','sh'),('ha','el'),('hp','hip'),('kn','hp'),('an','kn'))})
SEG=dict(hip=((0,.90,0),(0,1.02,0),.13),spine=((0,1.06,0),(0,1.18,0),.14),chest=((0,1.24,0),(0,1.44,0),.16),neck=((0,1.50,0),(0,1.56,0),.07),head=((0,1.62,0),(0,1.8,0),.1))
for q,s in(('L',1),('R',-1)):
    h=np.array(J['ha'+q]);SEG.update({'sh'+q:(J['sh'+q],J['el'+q],.065),'el'+q:(J['el'+q],J['ha'+q],.055),'ha'+q:(h,h+np.array((s*sn,-cs,0))*.12,.04),'hp'+q:(J['hp'+q],J['kn'+q],.09),'kn'+q:(J['kn'+q],J['an'+q],.07),'an'+q:(J['an'+q],(s*.105,.05,.13),.05)})
def weights(v,allow,sig=.02):
    P=[v[:,i].astype(F) for i in range(3)];D=np.stack([cap(P,SEG[b][0],SEG[b][1],SEG[b][2]) if b in allow else np.full(len(v),9.,F) for b in BN],-1);w=np.exp(-(D-D.min(1,keepdims=True))/sig);i=np.argsort(-w,1)[:,:4];w=np.take_along_axis(w,i,1);return i,w/w.sum(1,keepdims=True)
def cloth(name,d,lo,h,allow,uvs,colf=None,sig=.02):
    v,n,f,A=mesh(d,lo,h);vi,f2,uv=boxuv(v,n,f,uvs);wi,ww=weights(v,allow,sig);c=np.repeat(A[:,None],3,1)
    if colf is not None:c=c*colf(v,n)
    emit(name,v[vi],n[vi],f2,uv,c[vi],wi[vi],ww[vi])
# ---------- strands (hair, beard, brows, fur): 3-sided tapered tubes
def strands(name,root,d0,d1,L,w,segs,col,bone='head',curl=0,seed=1):
    r=np.random.default_rng(seed);N=len(root);d0=d0/np.linalg.norm(d0,axis=1,keepdims=True);d1=d1/np.linalg.norm(d1,axis=1,keepdims=True);p=root.copy();V=[];Nn=[];C=[];ph=r.random((N,1))*6
    for s in range(segs+1):
        t=s/segs;d=d0*(1-t)+d1*t;d/=np.linalg.norm(d,axis=1,keepdims=True)
        if s:p=p+d*(L/segs)[:,None]
        a=np.cross(d,ar(.3,.9,.2));a/=np.linalg.norm(a,axis=1,keepdims=True)+1e-6;b=np.cross(d,a);wd=w[:,None]*(1-t)**.7+1e-5;pc=p+(a*np.sin(ph+t*5)+b*np.cos(ph+t*5))*curl*t
        for k in range(3):an=k*2.0944;o=a*np.cos(an)+b*np.sin(an);V.append(pc+o*wd);Nn.append(o*.55+ (root-CEN)/np.linalg.norm(root-CEN,axis=1,keepdims=True)*.6);C.append(col*(.45+.7*t))
    V=np.stack(V,1);Nn=np.stack(Nn,1);C=np.stack(C,1);fc=[]
    for s in range(segs):
        for k in range(3):a=s*3+k;b=s*3+(k+1)%3;fc+=[(a,b,a+3),(b,b+3,a+3)]
    fc=np.array(fc);f=(fc[None]+(np.arange(N)*V.shape[1])[:,None,None]).reshape(-1,3);V=V.reshape(-1,3);Nn=Nn.reshape(-1,3);Nn/=np.linalg.norm(Nn,axis=1,keepdims=True);wi=np.zeros((len(V),4));wi[:,0]=BN.index(bone);ww=np.zeros((len(V),4));ww[:,0]=1;emit(name,V,Nn,f,V[:,:2]*8,C.reshape(-1,3),wi,ww,[np.repeat(m,(segs+1)*3,0) for m in faces(root,name=='lash')] if name in('beard','brow','lash') else None)

HS=.0115;HO=ar(0,1.712,.018);CEN=HO.astype(float)
def man(P,g=0):
    x,y,z=P;a=[np.abs(x),y,z];S,E,H,HP,K,A_=[np.array(J[k]) for k in('shL','elL','haL','hpL','knL','anL')]
    d=ell(P,(0,1.33,-.012),(.176,.195,.112));d=smin(d,ell(P,(0,1.08,-.002),(.148,.21,.100)),.09);d=smin(d,ell(a,(.08,1.385,.040),(.095,.075,.058)),.06);d=smin(d,ell(a,(.105,1.36,-.06),(.075,.11,.05)),.05);d=smin(d,cap(a,(.03,1.50,-.02),(.180,1.450,-.012),.050,.062),.045);d=smin(d,ell(P,(0,.95,-.006),(.152,.095,.098)),.06);d=smin(d,ell(a,(.07,.92,-.05),(.078,.085,.07)),.03)
    d=smin(d,cap(P,(0,1.44,-.014),(0,1.60,-.004),.058,.052),.035);arm=smin(ell([a[0]-S[0]-.004,a[1]-S[1]+.02,a[2]-S[2]],(0,0,0),(.068,.080,.066)),cap(a,S,E,.054,.043),.03);arm=smin(arm,cap(a,E,E+(H-E)*.35,.041,.043),.02);arm=smin(arm,cap(a,E+(H-E)*.35,H,.043,.027),.02);dn=np.array((sn,-cs,0));kn=np.array((-cs,-sn,0));hd=smin(cap(a,H,H+dn*.055,.028,.034),cap(a,H+dn*.06,H+dn*.095+kn*.012,.032,.024),.02);hd=smin(hd,cap(a,H+dn*.095+kn*.012,H+dn*.092+kn*.045,.022,.017),.012);hd=smin(hd,cap(a,H+dn*.03+np.array((0,0,.022)),H+dn*.078+kn*.028+np.array((0,0,.030)),.014,.011),.012);arm=smin(arm,hd,.018);d=smin(d,arm,.025)
    leg=smin(cap(a,HP,HP+(K-HP)*.45,.083,.074),cap(a,HP+(K-HP)*.45,K,.074,.054),.02);leg=smin(leg,smin(cap(a,K,K+(A_-K)*.35,.052,.055),cap(a,K+(A_-K)*.35,A_,.055,.034),.02),.02);leg=smin(leg,ell(a,(.10,.36,-.03),(.042,.10,.036)),.03);d=smin(d,leg,.03);d=smin(d,smin(ell(a,(.105,.032,.09),(.042,.030,.085)),ell(a,(.103,.045,-.025),(.035,.043,.045)),.04),.03);d=smax(d,-y,.006)
    q=[(P[i]-HO[i])/HS for i in range(3)];h=ell(q,(0,2.6,-1.2),(7.2,8.6,8.8));h=smin(h,ell(q,(0,-3.2,1.6),(5.2,7.3,6.0)),4);h=smin(h,cap(q,(0,2.6,7.0),(0,-2.6,7.6),.55,1.0),2.6);h=smin(h,ell([np.abs(q[0]),q[1],q[2]],(2.7,3.0,6.0),(2.6,.8,1.4)),2.4)
    return smin(d,h*HS,.025)-g
ALL=BN;mlo=(-.52,-.02,-.2);mhi=(.52,1.88,.24)
h=.0062;P=grid(mlo,mhi,h);D=man(P);v,n,f,A=mesh(D,mlo,h);vi,f2,uv=boxuv(v,n,f,1.0);wi,ww=weights(v,BN,.014);c=np.repeat(A[:,None],3,1);emit('mann',v[vi],n[vi],f2,uv,c[vi],wi[vi],ww[vi])
h2=.047;P=grid(mlo,mhi,h2);d2=man(P,.012);v,f,_,_=marching_cubes(d2,0);v=v*h2+np.array(mlo);T3=v[f].reshape(-1,3);fn=np.cross(T3[1::3]-T3[::3],T3[2::3]-T3[::3]);fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-9;cn=T3.reshape(-1,3,3).mean(1);wi,ww=weights(T3,BN,.02);cc=np.repeat((.75+.25*r_.random((len(fn),1)) if False else .72+.28*np.random.default_rng(2).random((len(fn),1))),3,0)*np.ones(3);emit('poly',T3,np.repeat(fn,3,0),np.arange(len(T3)).reshape(-1,3),T3[:,:2]*2,cc,wi,ww)
# candles that fill the body
r=np.random.default_rng(12);cell=.030;C=[]
for x in np.arange(-.51,.515,cell):
    for z in np.arange(-.17,.21,cell):
        ys=np.arange(0,1.86,.006,dtype=F);dd=man([np.full_like(ys,x),ys,np.full_like(ys,z)]);ins=dd<-.004;k=0
        while k<len(ys):
            if ins[k]:
                e=k
                while e<len(ys) and ins[e]:e+=1
                y=ys[k];top=ys[e-1]
                while y<top-.02:
                    H_=min(top-y,r.uniform(.045,.15));
                    if top-y-H_<.03:H_=top-y
                    cy=y+H_/2;_w=weights(np.array([[x,cy,z]]),BN,.01)[0][0,0];C.append([x+r.normal()*.002,cy,z+r.normal()*.002,H_*.80,int(r.random()<.5),BN[int(_w)]]);y+=H_
                k=e
            else:k+=1
print('candles',len(C))
# cloak + deep hood
h=.0075;lo=(-.62,.0,-.55);P=grid(lo,(.62,2.02,.52),h);x,y,z=P;t=np.clip((1.52-y)/1.5,0,1);an=np.arctan2(x,z+.02);nn=noise(P,.9,1)
aa=[np.abs(x),y,z];S,E,H=[np.array(J[k]) for k in('shL','elL','haL')]
t=np.clip((1.40-y)/1.4,0,1);rad=.165+.15*t**1.25;fold=(np.sin(an*8+nn*5+t*1.2)*.6+np.sin(an*15+nn*8)*.3)*.024*np.clip(t*1.7-.12,0,1);q_=np.sqrt((x/1.12)**2+((z+.015)/.78)**2);d=(q_-rad-fold)*.78;d=smax(d,y-1.36,.12)
d=smin(d,ell(P,(0,1.36,-.015),(.205,.15,.135)),.07);d=smin(d,cap(aa,(.03,1.50,-.02),(.17,1.45,-.012),.062,.072),.05);sl=cap(aa,S,E,.074,.076);ln_=.004*np.sin(nn*22+y*60);sl2,ts=cap(aa,E,H*.94+E*.06,.074,.098,True);dn=np.array((sn,-cs,0));ho=cap(aa,E+(H-E)*.7,H+dn*.2,.05,.085);sl2=smax(sl2,((aa[0]-H[0])*dn[0]+(aa[1]-H[1])*dn[1])+.012,.01);sl2=smax(sl2,-ho,.01);d=smin(d,smin(sl,sl2,.03)+ln_,.045)
hd=ell(P,(0,1.735,-.02),(.128,.165,.150));hd=smin(hd,cap(P,(0,1.82,-.09),(0,1.80,-.20),.055,.022),.07);hd=smin(hd,cap(P,(0,1.86,.02),(0,1.83,.115),.03,.02),.05);d=smin(d,hd,.075);cw=tor([x,y-.25*z,z],(0,1.515,-.01),.115,.035,1.05,.9);d=smin(d,cw,.035);d-=.006*nn;d=smax(d,-ell(P,(0,1.715,.115),(.082,.125,.125)),.02);d=smax(d,.012-y,.01)
d=d+.004*np.exp(-((y-1.02)/.012)**2);bl=np.maximum(np.abs((q_-rad-fold)*.78-.004)-.006,np.abs(y-1.02)-.020);d=smin(d,bl,.004)
v,n,f,A=mesh(d,lo,h,(.015,.045,.1));vi,f2,uv=boxuv(v,n,f,3.2);wi,ww=weights(v,['hip','spine','chest','neck','head','hpL','hpR','shL','elL','shR','elR'],.03);yy=v[:,1];hm=np.clip((yy-1.52)/.08,0,1);c=np.repeat(A[:,None],3,1);emit('cloak',v[vi],n[vi],f2,uv,c[vi],wi[vi],ww[vi])
json.dump(dict(parts=OUT,candles=C),open('char/alt.json','w'),default=float);open('char/alt.bin','wb').write(b''.join(BIN))
