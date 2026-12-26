# original tileable texture maps: colour, normal, roughness
import numpy as np,cv2
from scipy.spatial import cKDTree
N=1024;r=np.random.default_rng(5)
def fb(b,ax=1,ay=1,seed=0):
    g=np.random.default_rng(seed).normal(size=(N,N));F=np.fft.fft2(g);fy=np.fft.fftfreq(N)[:,None]*N*ay;fx=np.fft.fftfreq(N)[None]*N*ax;f=np.hypot(fx,fy);f[0,0]=1e9
    y=np.fft.ifft2(F*f**-b*(f>1.5)).real;y-=y.min();return y/y.max()
def edge(n,seed):
    p=np.random.default_rng(seed).random((n,2))*N;P=np.concatenate([p+[a*N,b*N] for a in(-1,0,1) for b in(-1,0,1)]);yy,xx=np.mgrid[:N,:N];w=(fb(1.6,seed=seed+9)-.5)*90;w2=(fb(1.6,seed=seed+19)-.5)*90
    d,_=cKDTree(P).query(np.stack([yy+w,xx+w2],-1).reshape(-1,2),k=2);return (d[:,1]-d[:,0]).reshape(N,N)
def nrm(h,s):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=np.sqrt(dx*dx+dy*dy+1);return np.stack([-dx/l,dy/l,1/l],-1)*.5+.5
def sv(n,a):
    a=np.clip(a*255,0,255).astype(np.uint8)
    if a.ndim==2:a=np.repeat(a[...,None],3,2)
    cv2.imwrite(f'tex/{n}.jpg',a[...,::-1],[1,93])
ln=lambda a,b,k:np.array(a)*(1-k[...,None])+np.array(b)*k[...,None]
ss=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
# ice
A=np.exp(-edge(16,1)/2.6);B=np.exp(-edge(70,2)/1.5)*ss(fb(1.8,seed=3),.4,.62);fr=ss(fb(2.0,seed=4),.46,.68);fi=fb(1.0,seed=6);v=np.clip(A*.9+B*.6,0,1)
c=ln((.07,.15,.31),(.20,.36,.58),fb(2.1,seed=7));c=c+(np.array((.72,.82,.96))-c)*np.clip(fr*.62*(.6+.7*fi)+v*.75,0,1)[...,None]
sv('ice_c',c);sv('ice_n',nrm(fr*fi*1.2+v*.5+fb(1.7,seed=8)*2.2,5));sv('ice_r',np.clip(.10+fr*.55*(.5+fi)+v*.4,0,1))
# snow
s=fb(1.1,seed=10);s2=fb(1.9,seed=11);sp=(r.random((N,N))>.9985).astype(float);sp=cv2.GaussianBlur(sp,(0,0),.8)*4;sv('snow_c',ln((.70,.77,.92),(.96,.98,1),np.clip(s*.7+s2*.4,0,1)));sv('snow_n',nrm(s*1.4+s2*3,7));sv('snow_r',np.clip(.92-sp*.8,0,1))
# wood
g=fb(1.25,ax=.09,ay=1.6,seed=12);k=np.exp(-edge(9,13)/9);h=g*1.4-k*.2;sv('wood_c',ln((.17,.09,.06),(.52,.32,.2),ss(g,.25,.8)));sv('wood_n',nrm(h,14));sv('wood_r',.55+.4*(1-g))
# cloth: twill weave
y,x=np.mgrid[:N,:N];p=2*np.pi*48/N;w=np.maximum(np.sin(p*x)*np.cos(p*.5*(x+y)),np.sin(p*y)*np.sin(p*.5*(x+y)));w=(w+1)/2;f=fb(1.0,seed=14);sv('cloth_c',np.clip(.62+.3*w+.25*(f-.5),0,1));sv('cloth_n',nrm(w*.9+f,5));sv('cloth_r',.72+.25*f)
# worn metal
m=fb(1.0,ax=.04,ay=2,seed=15);ru=ss(fb(1.7,seed=16),.55,.75);sv('metal_c',ln((.62,.58,.52),(.34,.18,.10),ru*.8));sv('metal_n',nrm(m*.35+ru*fb(.8,seed=17)*.8,7));sv('metal_r',np.clip(.22+.3*m+ru*.5,0,1))
