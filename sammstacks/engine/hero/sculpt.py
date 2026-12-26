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
# ---------- HEAD (cm, then scaled)
HS=.0115;HO=ar(0,1.712,.018);h=.17;lo=(-10.5,-17,-13);P=grid(lo,(10.5,13.5,13.5),h);ax=[np.abs(P[0]),P[1],P[2]];EY=(3.05,1.0,6.75)
d=ell(P,(0,3,-1.5),(7.5,8.7,9.3));d=smin(d,ell(P,(0,-3.2,1.9),(5.9,7.6,6.7)),3);d=smin(d,ell(P,(0,-9.4,5.9),(2.5,1.8,2.0)),2.2);d=smin(d,ell(ax,(4.55,-6.0,.6),(1.55,3.0,2.8)),2.6);d=smin(d,ell(ax,(4.2,-1.0,4.9),(2.2,1.2,1.75)),2.4)
d=smin(d,cap(ax,(1.0,2.75,7.55),(4.9,3.0,5.4),.95,.8),1.7);d=smax(d,-ell(ax,(3.1,.9,9.3),(2.1,1.7,2.3)),1.5)
d=smin(d,cap(P,(0,2.3,7.5),(0,-1.7,9.7),.72,.92),1.5);d=smin(d,ell(P,(0,-2.2,9.75),(1.25,1.05,1.15)),.9);d=smin(d,ell(ax,(1.25,-2.6,8.75),(.8,.72,1.0)),.6);d=smax(d,-ell(ax,(.62,-3.2,9.35),(.36,.42,.6)),.3)
d=smin(d,ell(P,(0,-5.6,5.7),(3.1,2.6,2.55)),1.8);d=smax(d,-cap(P,(0,-3.7,8.95),(0,-4.5,8.85),.22),.5)
lipu=np.minimum(ell(ax,(.65,-4.98,8.05),(1.25,.50,.72)),ell(ax,(1.8,-5.2,7.55),(1.15,.33,.6)));lipl=ell(P,(0,-6.02,7.9),(1.95,.60,.80));d=smin(d,smin(lipu,lipl,.35),.5);x=ax[0];d=smax(d,-cap(ax,(0,-5.5,8.98),(2.7,-5.38,7.55),.10,.09),.22);d=smax(d,-ell(P,(0,-7.6,8.4),(1.9,.55,.7)),.9)
ex,ey,ez=ax[0]-EY[0],P[1]-EY[1],P[2]-EY[2];eyb=np.sqrt(ex*ex+ey*ey+ez*ez);tl=ey-.10*ex;ves=np.maximum(np.sqrt(ex*ex+(tl+1.45)**2),np.sqrt(ex*ex+(tl-1.42)**2))-2.0;opn=np.maximum(ves,-ez)
d=smin(d,eyb-1.64,.7);cre=np.abs(np.sqrt(ex*ex*.62+(tl+.55)**2)-1.75);d=np.where((tl>.3)&(ez>.2),d+.11*np.exp(-(cre/.16)**2),d);d=smax(d,-(eyb-1.36),.05);d=smax(d,-opn,.16)
er=ell([ax[0]-7.75+.25*P[1]*0,P[1],P[2]+1.2+.18*P[1]],(0,0,0),(.7,2.85,1.75));er=smax(er,-ell([ax[0]-8.45,P[1]-.2,P[2]+.8],(0,0,0),(.6,2.0,1.15)),.45);er=smin(er,tor([P[2]+1.2+.18*P[1],ax[0]-8.15,P[1]],(0,0,0),1.0,.24,1.40,2.45),.35);d=smin(d,er,.6)
d=smin(d,cap(P,(0,-5,-2.2),(0,-17.5,-2.8),5.0,5.3),2.2);d=smin(d,cap(ax,(3.9,-7.5,-1.5),(1.2,-17,2.2),1.1),1.6);d=d+.05*noise([p*.01 for p in P],9,1)
v,n,f,A=mesh(d,lo,h,(.35,1.0,2.2));X,Y,Z=np.abs(v[:,0]),v[:,1],v[:,2];G=lambda a,b,c,s:np.exp(-(((X-a)**2+(Y-b)**2+(Z-c)**2)/s**2))
skin=ar(.56,.305,.205);col=np.repeat(skin[None],len(v),0);red=.55*G(3.9,-1.8,6.6,2.4)+.62*G(0,-2.2,10.2,1.7)+.5*G(8,0,-1,3);col=col*(1-red[:,None]*ar(.08,.40,.42));lp_=np.clip(1-np.abs(Y+5.5+.02*X)/1.05-np.maximum(0,X-1.6)*.55,0,1)*(Z>6.6);col=col*(1-.75*np.clip(lp_*1.8,0,1)[:,None])+ar(.44,.155,.125)*(.75*np.clip(lp_*1.8,0,1))[:,None];col*=(1-.20*G(3.05,-.5,7.6,1.5))[:,None];stb=np.clip((-Y-2.6)/3,0,1)*(Z>-1.5)*np.clip((Z+1.5)/3,0,1)*(lp_<.12)*np.clip((Y+13)/2.5,0,1)
nz=noise([v[:,i]*.01 for i in range(3)],22);col*=(1+.07*nz)[:,None];hl0=np.where(Z>0,4.9+.35*np.cos(X*.55),np.where(Z>-3.0,4.9-(-Z)*1.3,-3.4));sc=np.clip((Y-hl0+.25)/.8,0,1)*~((X>6.6)&(np.abs(Z+1.2)<2.2)&(Y<3.0));col=col*(1-.86*sc[:,None]);c0=col*A[:,None]**1.15*(1-.20*stb[:,None]);W=v*HS+HO;hm=(W,n,f,c0,stb)
vi,f2,uv=boxuv(v*.01,n,f,14);wi=np.zeros((len(v),4));ww=np.zeros((len(v),4));t=np.clip((Y+15)/7,0,1);wi[:,0]=BN.index('head');wi[:,1]=BN.index('neck');wi[:,2]=BN.index('chest');ww[:,0]=t;ww[:,1]=(1-t);emit('head',W[vi],n[vi],f2,uv,c0[vi],wi[vi],ww[vi],[m[vi] for m in faces(W)])
CEN=HO.astype(float);r=np.random.default_rng(3)
area=lambda f:np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1)
def scatter(wt,N):
    p=area(f)*wt[f].mean(1);i=r.choice(len(f),N,p=p/p.sum());b=r.dirichlet((1,1,1),N);return (v[f[i]]*b[...,None]).sum(1),(n[f[i]]*b[...,None]).sum(1)
# scalp hair: textured crop pushed forward & to the side
hl=np.where(Z>0,4.9+.35*np.cos(X*.55)-.00*X,np.where(Z>-3.0,4.9-(-Z)*1.3,-3.4));scalp=((Y>hl)&~((X>7.0)&(np.abs(Z+1.2)<2.2)&(Y<3.0))).astype(float);side=np.clip((5.5-Y)/3,0,1)
for nm,N,LL,cl_,cu in(('hair',9000,3.3,ar(.075,.040,.024),.35),):
    q,m=scatter(scalp*(1.0+.0*side),N);tp=np.clip((q[:,1]-3.0)/4.5,0,1);sw=np.stack([.55+.3*r.normal(size=N)*.8,.25+.0*tp,.75+.35*r.normal(size=N)],-1);back=np.stack([np.sign(q[:,0])*.05,-.8+0*tp,-.35+0*tp],-1);dr=sw*tp[:,None]+back*(1-tp[:,None]);d0=m*(.55+.5*tp[:,None])+dr*.7+r.normal(size=(N,3))*.18;d1=dr+m*(.18*tp[:,None]+.02)+r.normal(size=(N,3))*.28-np.array((0,.35,0))*tp[:,None];L=(.9+LL*tp*(.6+.6*r.random(N)))*HS
    strands(nm,(q-m*.1)*HS+HO,d0,d1,L,(.085+.10*tp)*HS*(.7+.6*r.random(N)),6,cl_*(.75+.6*r.random((N,1))),curl=cu*HS,seed=5)
q,m=scatter(np.clip(stb*1.5-.25,0,1)*(1+1.0*(Y<-6)),9500);N=len(q);dn=np.stack([q[:,0]*.03,-1+0*q[:,0],.25+0*q[:,0]],-1);bl=np.clip((-q[:,1]-4)/6,.15,1);strands('beard',(q-m*.05)*HS+HO,m*.6+dn*.8+r.normal(size=(N,3))*.2,dn+m*.12+r.normal(size=(N,3))*.32,(.5+1.5*bl*(.6+.6*r.random(N)))*HS,(.055+.03*r.random(N))*HS,4,ar(.095,.045,.024)*(.7+.7*r.random((N,1))),curl=.16*HS,seed=6)
q,m=scatter((np.clip(1-np.abs(Y-(3.35+.42*np.sin(np.clip((X-1)/4.6,0,1)*2.6)))/.42,0,1)*(X>1.15)*(X<5.5)*(Z>3)),1000);N=len(q);s=np.sign(q[:,:1]);sd=np.concatenate([s*1,.28-.12*np.abs(q[:,:1]),0*s],1);strands('brow',(q-m*.05)*HS+HO,m*.35+sd,sd+m*.05+r.normal(size=(N,3))*.1,(.75+.35*r.random(N))*HS,np.full(N,.05)*HS,3,ar(.05,.027,.017)*(.7+.6*r.random((N,1))),seed=7)
lx=np.linspace(-1.25,1.25,26);E=[]
for s in(1,-1):
    for x_ in lx:
        yy=np.sqrt(4-x_**2)-1.45+.10*x_;zz=np.sqrt(max(.05,1.56**2-x_*x_-yy*yy));E.append((s*(EY[0]+x_),EY[1]+yy,EY[2]+zz))
q=np.array(E);N=len(q);strands('lash',q*HS+HO,np.stack([0*q[:,0],.1+0*q[:,0],1+0*q[:,0]],-1),np.stack([.25*np.sign(q[:,0]),.8+0*q[:,0],.7+0*q[:,0]],-1),np.full(N,.55)*HS,np.full(N,.045)*HS,3,np.full((N,3),.02),seed=8)
# ---------- HOOD (up) + fur rim
h=.26;lo=(-15,-18,-17.5);P=grid(lo,(15,17.5,13),h);out=ell(P,(0,.6,-2.2),(10.9,13.2,12.6));out=smin(out,ell(P,(0,-12,-3),(9.5,5,9)),4);fold=.35*np.sin(P[1]*.9+2.2*noise([p*.01 for p in P],3,1)*3+P[2]*.25)*np.clip(-P[2]/8,0,1)+1.0*noise([p*.01 for p in P],3,1);o2=out-fold*.7;d=np.maximum(o2,-(out+1.05));rx,ry=7.7,10.2;op=(np.sqrt((P[0]/rx)**2+((P[1]+.4)/ry)**2)-1)*rx;d=smax(d,-np.maximum(op,-(P[2]-0)),.5);d=smax(d,-(P[1]+16),.3);seam=np.abs(P[0]);d=d+.18*np.exp(-(seam/.25)**2)*(P[2]<4)
v,n,f,A=mesh(d,lo,h,(.5,1.6,3.5));vi,f2,uv=boxuv(v*.01,n,f,14);c=np.repeat(A[:,None],3,1);wi=np.zeros((len(v),4));ww=np.zeros((len(v),4));t=np.clip((v[:,1]+15)/6,0,1);wi[:,0]=BN.index('head');wi[:,1]=BN.index('neck');ww[:,0]=t;ww[:,1]=1-t;emit('hood',(v*HS+HO)[vi],n[vi],f2,uv,c[vi],wi[vi],ww[vi])
N=7000;a=r.random(N)*2*np.pi;j=r.normal(size=N)*.42;xx=(rx+.1+j)*np.cos(a);yy=(ry+.1+j)*np.sin(a)-.4;zz=-2.2+12.6*np.sqrt(np.clip(1-(xx/10.9)**2-((yy-.6)/13.2)**2,.02,1))-.3+r.normal(size=N)*.25;rd=np.stack([np.cos(a),np.sin(a),0*a],-1);q=np.stack([xx,yy,zz],-1);strands('fur',q*HS+HO,rd*(.25+.8*r.random((N,1)))-rd*.35*(r.random((N,1))>.6)+ar(0,0,1)*.9+r.normal(size=(N,3))*.25,rd*(.9*r.random((N,1))+.2)+ar(0,-.35,.25)+r.normal(size=(N,3))*.4,(1.5+1.7*r.random(N))*HS,(.07+.05*r.random(N))*HS,5,ar(.62,.50,.36)*(.55+.6*r.random((N,1))),curl=.3*HS,seed=9)
# ---------- CLOTHES
def torso(P,g=0):
    x,y,z=P;d=ell(P,(0,1.30,-.012),(.195+g,.24+g,.128+g));d=smin(d,ell(P,(0,1.05,0),(.168+g,.24+g,.122+g)),.09);a=[np.abs(x),y,z];d=smin(d,cap(a,(.05,1.475,-.015),(.165,1.445,-.012),.062+g*.8),.05);return smin(d,cap(P,(0,1.42,-.01),(0,1.54,-.012),.062+g*.6),.04)
def jacket(name,puff,hem=.80,g=.03,hoodbulk=False,up=False):
    h=.0055;lo=(-.56,.74,-.24);P=grid(lo,(.56,1.64,.26),h);x,y,z=P;a=[np.abs(x),y,z];d=torso(P,g);S,E,H=[np.array(J[k]) for k in('shL','elL','haL')];d1,t1=cap(a,S,E,.070+g*.5,.060+g*.5,True);d2,t2=cap(a,E,H,.060+g*.5,.047+g*.45,True);arm=smin(d1,d2,.03);sa=np.where(d1<d2,t1*.285,.285+t2*.26);nn=noise(P,1.4,1);n2=noise(P,3.2,0)
    if puff:B=lambda s,p:np.abs(np.sin(np.pi*s/p))**.55;d=d-.017*(B(y+.004*nn,.082)-.6)*np.clip((1.47-y)/.05,0,1);arm=arm-.012*(B(sa+.012+.003*nn,.078)-.6);d-=.006*nn+.004*n2;arm-=.005*nn+.003*n2
    else:
        fw=np.exp(-((sa-.285)/.07)**2)+.9*np.exp(-((sa-.50)/.05)**2);arm=arm-.0065*fw*np.sin(sa*150+nn*7+z*20)-.006*nn;d=d-.007*nn-.0065*np.exp(-((y-.93)/.09)**2)*np.sin(y*120+nn*9+x*14)-.004*np.sin((y*.7+np.abs(x))*75+nn*8)*np.exp(-((np.abs(x)-.16)/.06)**2)*np.exp(-((y-1.32)/.08)**2)
    d=smin(d,arm,.022 if puff else .03);d=smax(d,-(y-hem),.008);d=smax(d,sa-.545+0*x,.004) if 0 else d;top=ell(P,(0,1.60,.0),(.082,.12,.085));d=smax(d,y-1.60,.012);d=smax(d,-top,.012)
    hb=tor(P,(0,hem+.018,0),1,.020,.168+g,.122+g)
    base=torso(P,g+ (.008 if puff else .002));zp=np.maximum(np.abs(base)-.009,np.abs(x)-.0065);d=d if up else np.where((z>0),smin(d,np.maximum(zp,y-1.57),.003),d)
    if up:pk=np.maximum(np.maximum(np.abs(torso(P,g+.006))-.011,np.abs(x)-(.135-.45*np.clip(y-.99,0,1))),np.abs(y-.95)-.085);d=np.where(z>0,smin(d,pk,.004),d);d=smin(d,tor(P,(0,1.515,.0),.105,.030,1.02,.95),.03);d=np.minimum(d,cap(a,(.036,1.50,.135),(.040,1.375,.166),.0042));d=np.minimum(d,ell(a,(.040,1.368,.166),(.006,.014,.006)))
    elif hoodbulk:hd=smin(ell(P,(0,1.50,-.135),(.125,.075,.060)),tor([x,y-.35*z,z],(0,1.525,-.028),.092,.030,1.08,.95),.04)-.006*nn-.004*np.sin(x*60+nn*8);hd=smax(hd,-ell(P,(0,1.585,-.075),(.07,.06,.055)),.02);d=smin(d,hd,.008);pk=np.maximum(np.maximum(np.abs(torso(P,g+.006))-.011,np.abs(x)-(.135-.45*np.clip(y-.99,0,1))),np.abs(y-.95)-.085);d=np.where(z>0,smin(d,pk,.004),d);[None for _ in(1,)];ds=cap(a,(.040,1.50,.118),(.045,1.30,.158),.0042);d=np.minimum(d,ds)
    else:pk=np.maximum(np.maximum(np.abs(torso(P,g+.010))-.014,np.abs(a[0]-.105)-.05),np.abs(y-.93)-.055);fl=np.maximum(np.maximum(np.abs(torso(P,g+.016))-.013,np.abs(a[0]-.105)-.054),np.abs(y-.978)-.016);d=np.where(z>0,smin(d,smin(pk,fl,.003),.004),d);d=smin(d,tor(P,(0,1.545,-.005),.098,.026,1,.95),.02)
    cloth(name,d,lo,h,['hip','spine','chest','neck','shL','elL','shR','elR'],3.2,sig=.016)
jacket('parka',True);jacket('hoodie',False,hem=.86,g=.022,hoodbulk=True);jacket('hoodup',False,hem=.86,g=.022,up=True)
h=.0055;lo=(-.27,.03,-.2);P=grid(lo,(.27,1.06,.2),h);x,y,z=P;a=[np.abs(x),y,z];H,K,A_=[np.array(J[k]) for k in('hpL','knL','anL')];nn=noise(P,1.5,1);d=smin(cap(a,H,K,.092,.066),cap(a,K,A_,.066,.060),.03);d=smin(d,ell(P,(0,.96,-.005),(.160,.115,.112)),.05);d=smin(d,ell(a,(.075,.93,-.055),(.085,.09,.085)),.04);d-=.0075*nn+.0046*np.exp(-((y-.50)/.075)**2)*np.sin(y*118+nn*16+z*55+x*30)+.0055*np.exp(-((y-.16)/.06)**2)*np.sin(y*140+nn*14+z*40)+.005*np.exp(-((y-.83)/.05)**2)*np.sin((y-np.abs(x))*110+nn*7);d+=.0025*np.exp(-((z+.0)/.003)**2)*(np.abs(x)>.12);d=smax(d,.055-y,.006);cloth('pants',d,lo,h,['hip','hpL','knL','hpR','knR','anL','anR'],3.2);cloth('pantsT',smax(d,.262-y,.01),lo,h,['hip','hpL','knL','hpR','knR'],3.2)
def boots(name,boot):
    h=.004;lo=(-.2,-.012,-.13);P=grid(lo,(.2,.34 if boot else .17,.24),h);x,y,z=P;a=[np.abs(x)-.105,y,z];nn=noise(P,2,1);d=smin(ell(a,(0,.052,.115),(.048,.044,.085)),ell(a,(0,.055,-.012),(.041,.052,.06)),.05);d=smin(d,cap(a,(0,.06,.085),(-.003,.13,.0),.040,.047),.035)
    if boot:d=smin(d,cap(a,(-.004,.12,-.01),(-.005,.27,-.01),.055,.066),.03);d=smin(d,tor(a,(-.005,.275,-.01),.062,.017),.008);d-=.004*nn+.003*np.sin(y*170+nn*5)*np.exp(-((y-.16)/.05)**2)
    else:d=smin(d,tor(a,(-.003,.125,-.012),.045,.012),.012);d=smax(d,-cap(a,(-.003,.13,-.012),(-.003,.3,-.012),.036),.006)
    for k in range(5):yy=.108-.0*k+(k*.024 if boot else .008*k*.0);zz=(.098-.021*k) if not boot else (.090-.020*k if k<3 else .055);yl=.086+.0125*k if not boot else .092+.028*k;zl=.128-.021*k if not boot else (.120-.023*k if k<3 else .062);d=np.minimum(d,cap(a,(-.026,yl,zl-.006),(.026,yl+.004,zl-.006),.0042))
    so=np.maximum(smin(ell([a[0],a[2],a[2]*0],(0,.105,0),(.052,.098,1)),ell([a[0],a[2],a[2]*0],(0,.0,0),(.045,.068,1)),.04),np.abs(y-.014)-.0145)-.004;tr=.0022*np.clip(np.sin(z*420)*3,-1,1)*(y<.009);d2=so+tr;d=smax(d,.02-y,.004);D=np.minimum(d,d2)
    cloth(name,D,lo,h,['knL','anL','knR','anR'],6,lambda v,n:np.where((v[:,1]<.0325)[:,None],(ar(.62,.55,.46) if boot else ar(1.5,1.5,1.5)),ar(1,1,1)),sig=.008)
boots('boots',True);boots('sneak',False)
# gloves / hands: relaxed curl, left hand grips a handle
def hands(name,g):
    h=.0026
    for s,q in((1,'L'),(-1,'R')):
        W=np.array(J['ha'+q]);dn=np.array((s*sn,-cs,0));fw=np.array((0,0,1.));sd=np.cross(dn,fw)*s;lo=W+np.array((-.075,-.16,-.075));P=grid(lo,W+np.array((.075,.045,.085)),h);at=lambda u,f_,o:W+dn*u+fw*f_+sd*o
        # sd points to the body side(palm)
        pal=-1;d=cap(P,at(-.03,0,0),at(.012,0,0),.029+g,.031+g)
        d=smin(d,np.minimum(cap(P,at(.030,-.018,0),at(.075,-.024,0),.0165+g),cap(P,at(.030,.018,0),at(.078,.024,0),.0165+g)),.03);d=smin(d,cap(P,at(.05,-.02,0),at(.055,.022,0),.0185+g),.02)
        curl=1.0 if s>0 else .55
        for k,(fz,L_) in enumerate(((.029,.95),(.0105,1.05),(-.0085,1.0),(-.026,.8))):
            p=at(.078,fz,0);an=.35*curl+.15;pts=[p]
            for m_,ln in enumerate((.036,.026,.020)):pts.append(pts[-1]+(dn*np.cos(an)+sd*pal*-1*np.sin(an)*-1*-1)*ln*L_);an+=(.95 if m_==0 else .8)*curl
            for m_ in range(3):d=smin(d,cap(P,pts[m_],pts[m_+1],(.0098-.0009*m_)+g,(.0092-.0009*m_)+g),.0045)
        t0=at(.02,.028,0);t1=t0+(dn*.6+fw*.75+sd*.35)*.034;t2=t1+(dn*.85+fw*.1+sd*.6)*.030;t3=t2+(dn*.8-fw*.15+sd*.6)*.022;d=smin(d,cap(P,t0,t1,.0145+g,.0115+g),.014);d=smin(d,cap(P,t1,t2,.0112+g,.0102+g),.005);d=smin(d,cap(P,t2,t3,.0102+g,.0085+g),.004)
        if g>.002:d=d-.0016*noise(P,5,0);cu=cap(P,at(-.034,0,0),at(-.012,0,0),.040);d=smin(d,cu-.002*np.sin(((P[0]-W[0])*dn[0]+(P[1]-W[1])*dn[1])*900),.004)
        v,n,f,A=mesh(d,lo,h,(.004,.012,.028));vi,f2,uv=boxuv(v,n,f,7);wi=np.zeros((len(v),4));ww=np.zeros((len(v),4));t=np.clip(((v-W)@dn+.03)/.04,0,1);wi[:,0]=BN.index('ha'+q);wi[:,1]=BN.index('el'+q);ww[:,0]=t;ww[:,1]=1-t;c=np.repeat(A[:,None],3,1)*(1 if g>.002 else skin);emit(name+q,v[vi],n[vi],f2,uv,c[vi],wi[vi],ww[vi])
hands('glove',.0045);hands('hand',0)
# backpack with straps that follow the jacket surface
h=.0055;lo=(-.24,.86,-.40);P=grid(lo,(.24,1.62,.26),h);x,y,z=P;a=[np.abs(x),y,z];nn=noise(P,1.6,1);d=smin(rbox(P,(0,1.20,-.235),(.135,.21,.075),.06),rbox(P,(0,1.10,-.305),(.105,.085,.045),.032),.012);d=smin(d,rbox(P,(0,1.385,-.235),(.142,.045,.085),.035),.008)-.006*nn;tt=torso(P,.05);st=np.maximum(np.abs(tt)-.0075,np.abs(a[0]-.105-.12*np.clip(1.28-y,0,1)*0+.05*np.clip(y-1.3,0,.3))-.021);st=np.maximum(st,-(y-1.03));st=np.maximum(st,-(z+.22));cs2=np.maximum(np.maximum(np.abs(tt)-.0065,np.abs(y-1.30)-.0105),np.abs(x)-.10);st=np.where(z>-.12,st,np.maximum(st,1.2-y));d=np.minimum(d,st);d=np.where(z>0,np.minimum(d,cs2),d);roll,rt=cap(P,(-.17,1.475,-.235),(.17,1.475,-.235),.056,None,True);roll=roll+.003*np.sin(x*50);bd=np.maximum(np.abs(roll-.003)-.004,np.abs(a[0]-.085)-.011);d2=np.minimum(roll,bd)
cloth('pack',d,lo,h,['chest','spine'],3.2);cloth('roll',d2,lo,h,['chest'],3.2)
json.dump(dict(parts=OUT,bones=[[b,PAR[b],J[b]] for b in BN],eye=[float(EY[i]*HS+HO[i]) for i in range(3)],er=1.36*HS),open('char/char.json','w'));open('char/char.bin','wb').write(b''.join(BIN));print(off/1e6,'MB')
