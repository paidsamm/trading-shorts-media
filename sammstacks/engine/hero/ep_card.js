// @suits
indoor();S.background=new T.Color('#0b0a14');
{const m=new T.Mesh(new T.PlaneGeometry(60,40),pbr('cloth',30,20,{color:'#5a2436',ns:1}));m.rotation.x=-PIx/2;m.receiveShadow=true;S.add(m);const w=pbr('wood',12,3,{color:'#5b3a34',ns:1.2});const a=new T.Mesh(new T.PlaneGeometry(40,8),w);a.position.set(0,4,-7);a.receiveShadow=true;S.add(a);const b=new T.Mesh(new T.PlaneGeometry(40,8),w);b.position.set(0,4,8);b.rotation.y=PIx;S.add(b)}
[-9,-6,-3,0,3,6,9].forEach(x=>{box(.22,7,.22,pbr('wood',1,3,{color:'#8b5a48'}),x,3.5,-6.85,S,.03);const b=box(.34,.5,.12,new T.MeshBasicMaterial({color:new T.Color('#ffc070').multiplyScalar(1.3),fog:false}),x+1.5,3.1,-6.8,S,.04);b.castShadow=false;const g=glow('#ff9d4a',2.2,.45);g.position.set(x+1.5,3.1,-6.6)});
// table: he sits at +z side, dealer at -z side
const TY=1.02,TT=grp();TT.scale.set(1.35,1,1);{const f=cyl(1.42,1.42,.1,pbr('cloth',5,5,{color:'#1f7a52',ns:1.2}),0,TY-.05,0,TT,64);const r=new T.Mesh(new T.TorusGeometry(1.46,.1,14,72),pbr('wood',14,1,{color:'#a5654c'}));r.rotation.x=PIx/2;r.position.y=TY-.03;r.castShadow=true;TT.add(r);cyl(.34,.5,.92,pbr('wood',3,1,{color:'#6d4336'}),0,.46,0,TT,24)}
{const s=new T.Mesh(new T.ConeGeometry(.95,.46,40,1,true),new T.MeshStandardMaterial({color:'#24543f',side:T.DoubleSide,roughness:.5,metalness:.3}));s.position.set(0,3.55,0);S.add(s);cyl(.02,.02,4,met('#c9a24a'),0,5.7,0,S,8);const b=ball(.16,new T.MeshBasicMaterial({color:new T.Color('#ffe2b0').multiplyScalar(1.8),fog:false}),0,3.42,0);b.castShadow=false;const g=glow('#ffcf90',3.6,.45);g.position.set(0,3.35,0)}
const TLt=new T.SpotLight('#ffdcae',62,11,.92,.55,1.35);TLt.position.set(0,3.4,0);TLt.target.position.set(0,0,0);TLt.castShadow=true;TLt.shadow.mapSize.set(1024,1024);TLt.shadow.bias=-.0004;S.add(TLt,TLt.target);const wl1=new T.PointLight('#ffb070',16,11,1.4);wl1.position.set(-4,3,3.5);S.add(wl1);const wl2=new T.PointLight('#8fa2ff',14,11,1.4);wl2.position.set(4,3,4.5);S.add(wl2);
// stool
{const st=pbr('wood',1,1,{color:'#8b5a48'});cyl(.27,.27,.09,pbr('cloth',1,1,{color:'#7a1f30'}),0,.66,2.02,S,28);for(let i=0;i<4;i++){const a=i*PIx/2+.8,l=cyl(.028,.034,.66,st,Math.cos(a)*.2,.32,2.02+Math.sin(a)*.2,S,8);l.rotation.set(Math.sin(a)*-.12,0,Math.cos(a)*.12)}}
// chips
const NCH=150,chg=new T.CylinderGeometry(.075,.075,.026,26),chm=new T.InstancedMesh(chg,new T.MeshStandardMaterial({color:'#fff',roughness:.45}),NCH),chs=new T.InstancedMesh(new T.CylinderGeometry(.0765,.0765,.010,12),new T.MeshStandardMaterial({color:'#f4efe2',roughness:.5}),NCH);[chm,chs].forEach(m=>{m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)});{const C=['#d3122c','#1e7a4c','#1b2136','#c98a2a'],c=new T.Color();for(let i=0;i<NCH;i++)chm.setColorAt(i,c.set(C[Math.floor(i/10)%4]))}
const cr2=rnd(12),CJ=[...Array(NCH)].map(()=>[cr2(),cr2(),cr2(),cr2()]),stk_=i=>{const s=Math.floor(i/10),h=i%10,a=(s%5)-2,b=Math.floor(s/5);return[a*.175+(CJ[i][0]-.5)*.014+(b%2)*.08,TY+.014+h*.0265,b*.17+(CJ[i][1]-.5)*.014]};
// a card
const cT=(f)=>{const c=ctex(360,500);f(c.g);c.t.colorSpace=T.SRGBColorSpace;c.t.needsUpdate=true;return c.t},back=cT(g=>{g.fillStyle='#f4efe2';g.fillRect(0,0,360,500);g.fillStyle='#1b2136';g.fillRect(18,18,324,464);g.strokeStyle='#ffb347';g.lineWidth=6;for(let i=0;i<9;i++){g.beginPath();g.moveTo(18,50+i*50);g.lineTo(342,50+i*50);g.stroke()}}),face=(s,c)=>cT(g=>{g.fillStyle='#faf6ea';g.fillRect(0,0,360,500);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='900 130px Montserrat';g.fillText(s,180,262)});
const FW=face('WIN','#1e9a5c'),FL=face('LOSS','#d3122c'),cdG=grp(),cf=new T.Mesh(new T.PlaneGeometry(.36,.5),new T.MeshStandardMaterial({map:FL,roughness:.5,emissive:'#fff',emissiveMap:FL,emissiveIntensity:.12})),cb_=new T.Mesh(new T.PlaneGeometry(.36,.5),new T.MeshStandardMaterial({map:back,roughness:.5}));cf.position.z=.003;cb_.rotation.y=PIx;cb_.position.z=-.003;[cf,cb_].forEach(m=>{m.castShadow=true;cdG.add(m)});const setF=w=>{const f=w?FW:FL;if(cf.material.map!=f){cf.material.map=cf.material.emissiveMap=f;cf.material.needsUpdate=true}};
const N=24,cr=crowd(N,[{},{ph:0},{aL:1.35,aR:.1,eB:.25},{aL:.95,aR:.95,eB:.75},{aL:2.3,aR:2.3,eB:.6}]),q_=rnd(44),CR=[...Array(N)].map((_,i)=>{const a=-1.25+(i%12)/11*2.5+(q_()-.5)*.06,R=3.35+Math.floor(i/12)*1.0+q_()*.18;return{x:Math.sin(a)*R*1.05,z:.55+Math.cos(a)*R,a,r:q_(),k:.95+q_()*.1}});
const drop=dropper([[10.35,0,.8,1.9,14,0],[.7,0,.8,1.9,8,0]]);
TX=[[-.9,2.2,'He bet it [all.]'],[2.5,4.3,'He’d won|[five in a row.]'],[4.6,6.4,'Everyone behind him|said [bigger.]'],[6.7,8.4,'So he pushed it|[all in.]'],[8.7,10.1,'One [card.]'],[10.6,12.7,'Five wins.|Gone in [one loss.]'],[13.1,15.0,'The dealer didn’t|get [better.]'],[15.3,17.2,'His bets|got [bigger.]'],[17.7,19.5,'Next night.|[Five wins.]'],[19.8,21.6,'“[Bigger,]” they said.'],[21.9,23.8,'He bet|[the same.]'],[24.2,25.8,'He [lost it.]'],[26.1,28.0,'He was still|[up four.]'],[28.5,30.7,'So he went home.|[They’re still there.]'],[31.0,33.6,'Send this to the friend who|[sizes up when he’s hot.]']];OF=33.8;
scene=t=>{const e=a=>t-a;night(0,14,40);indoor();S.background=new T.Color('#0b0a14');S.fog.color.set('#140e1c');hemi.intensity=.42;S.environmentIntensity=.42;key.intensity=.25;key.position.set(2,10,8);key.target.position.set(0,0,0);
const d2=t>=17.4,walk_=t>=28.2;let hurt=t<2.35?.7:t<10.2?.12:t<17.4?lp(.4,.95,sm(e(10.2)/1.2)):lp(.3,.1,sm(e(18)/8)),x=0,y=0,z=1.96,ry=PIx,o={},sit=1;
const reach=(a,b)=>e01(t,a,b,.3,.35);
if(t<2.35){const k=sm(e(.3)/.4);o={lift:1.15,liftR:1.15,bend:.25,bendR:.25,lean:.45-.1*k,nod:-.15}}
else if(t<4.45){const k=Math.abs(Math.sin(t*4));o={lift:.55,liftR:.55,bend:.9,bendR:.9,nod:-.1,lean:.08,turn:.2*Math.sin(t*2)}}
else if(t<6.55)o={turn:.85*Math.sin(e(4.45)*2.2),nod:-.05,lift:.45,liftR:.45,bend:.9,bendR:.9}
else if(t<8.55){const k=sm(e(7.0)/.9);o={lift:.75+.5*k,liftR:.75+.5*k,bend:.9-.75*k,bendR:.9-.75*k,lean:.12+.38*k,nod:-.05}}
else if(t<10.2)o={lift:.7,liftR:.7,bend:1.2,bendR:1.2,lean:.3,nod:-.05,roll:.008*Math.sin(t*37)}
else if(t<13.0){const k=sm(e(10.25)/.35);o={lift:lp(.7,1.75,k),liftR:lp(.7,1.75,k),bend:lp(1.2,2.0,k),bendR:lp(1.2,2.0,k),lean:.3+.1*k,nod:.35*k}}
else if(t<17.4)o={lift:.5,liftR:.5,bend:.8,bendR:.8,lean:.42,nod:t<15.2?-.15:.5}
else if(t<21.75)o={lift:.45,liftR:.45,bend:.9,bendR:.9,nod:-.05,turn:t>19.7?-.7*e01(t,19.8,21.2):0}
else if(t<24.0){const k=reach(22.0,23.2);o={lift:.45,bend:.9,liftR:.45+.75*k,bendR:.9-.7*k,lean:.08+.32*k,nod:.05}}
else if(t<28.2){o={lift:.45,liftR:.45,bend:.9,bendR:.9,nod:t<25.9?.15:-.08,lean:.08};if(t>27.4){const u=sm(e(27.4)/.7);sit=1-u;o.crouch=.8*Math.sin(PIx*u);o.lean=.3*Math.sin(PIx*u)}}
else{sit=0;const w=e(28.2);x=t<31?.9+1.0*w*.9:3.9;z=t<31?3.1+1.05*w:6.0;ry=t<31?.72:lp(.72,.05,sm(e(31)/.6));o={ph:w*7.6,am:t<30.95?.66:0}}
y=sit>0?-.42*sit+.0:0;act(t,x,y,z,ry,{...o,hurt});const B=man.B;['L','R'].forEach((q,i)=>{if(sit>0){B['hp'+q].rotation.x=lp(B['hp'+q].rotation.x,-1.3,sit);B['hp'+q].rotation.z=(i?-1:1)*.13*sit;B['kn'+q].rotation.x=lp(B['kn'+q].rotation.x,1.35,sit)}else B['hp'+q].rotation.z=0});
// chips: his pile near him, slides to the dealer when he loses
const n0=t<2.35?150:t<4.45?30+Math.floor(cl(e(2.5)/1.7)*5)*22:t<10.2?150:t<17.4?0:t<26?60:50,push=t<2.35?1:t<8.55?sm(e(7.0)/.9):t<10.2?1:0,take=t<2.35?sm(e(.3)/2.0):0;
const loss=t>=10.2&&t<17.4?sm(e(10.75)/1.1):0,one=t>=21.75;
for(let i=0;i<NCH;i++){let[a,h,b]=stk_(i),vis=i<n0,X=a,Y=h,Z=1.0+b*.8-.02,rx=0;if(t>=10.2&&t<13)vis=true;const p=Math.max(push,t>=10.2&&t<13?1:0);Z=lp(Z,.05+b*.8,p);const tk=Math.max(take,loss);if(tk>0){const j=CJ[i],k=cl(tk*1.5-j[2]*.5);Z=lp(Z,-2.1-j[3],k);X=lp(X,(j[0]-.5)*1.6,k);Y=lp(Y,TY+.02+j[1]*.1,Math.min(1,k*3))+.12*Math.sin(PIx*k);rx=k*(j[1]-.5)*3;if(Z<-1.35){Y=TY-.2-1.2*(-1.35-Z);if(Y<.02)vis=false}}
if(t>=13&&t<17.4)vis=false;if(d2&&i>=50&&i<60){const h2=i-50,out=sm(e(22.3)/.7),gone=sm(e(24.6)/.8);X=lp(a,0,out);Z=lp(1.0+b*.8,.30,out);Y=TY+.014+h2*.0265;Z=lp(Z,-1.25,gone);vis=t<25.5}
O3.position.set(X,vis?Y:-50,Z);O3.rotation.set(rx,CJ[i][2]*6,0);O3.scale.setScalar(vis?1:1e-4);O3.updateMatrix();chm.setMatrixAt(i,O3.matrix);chs.setMatrixAt(i,O3.matrix)}chm.instanceMatrix.needsUpdate=chs.instanceMatrix.needsUpdate=true;
// card
{const TC=d2?24.05:9.7,on=(t>=8.55&&t<15.2)||(t>=23.9&&t<26)||t<2.35||(t>=2.35&&t<4.45)||(d2&&t<19.7);cdG.visible=on;const w=(t>=2.35&&t<4.45)||(d2&&t<19.7);setF(w);if(w){const k=(t*2.2)%1;cdG.position.set(0,TY+.01+.25*Math.sin(PIx*cl(k*1.6)),-.45);cdG.rotation.set(-PIx/2+(1-cl(k*1.6))*PIx,0,0)}else{const f=t<2.35?1:sm(e(TC)/.42);cdG.position.set(0,TY+.012+.34*Math.sin(PIx*f),-.45);cdG.rotation.set(-PIx/2+(1-f)*PIx,0,0)}}
drop(t);jolt(t,10.15,.25,8);jolt(t,.35,.2,8);jolt(t,24.5,.06,8);
if(t<2.35)look([.95,2.25,-1.75],[-.02,1.12,.95],58);
else if(t<4.45)look([1.5,1.95,-.9],[-.05,1.3,1.5],54);
else if(t<6.55)look([.35,1.75,-1.5+.1*e(4.45)],[0,1.72,3],58);
else if(t<8.55)look([1.35,2.3,-1.35],[-.02,1.25,1.15],56);
else if(t<10.2)look([.45,1.75,1.15],[-.02,1.18,-.9],54);
else if(t<13.0)look([-.9,1.65,-1.05],[.0,1.42,1.9],54);
else if(t<15.2)look([.75,1.55,1.5],[.0,1.62,-1.75],50);
else if(t<17.4)look([1.5,2.6,-.5],[0,1.15,1.6],54);
else if(t<19.7)look([-1.5,1.95,-.9],[.05,1.3,1.5],54);
else if(t<21.75)look([-.4,1.75,-1.45],[0,1.72,3],58);
else if(t<24.0)look([-1.05,2.0,-1.2],[.08,1.25,1.2],54);
else if(t<26.0)look([-.5,1.75,1.2],[.02,1.18,-.9],54);
else if(t<28.2)look([.95,1.7,-1.0],[0,1.4,1.8],54);
else if(t<31.0)look([x+1.5,1.5,z+2.6],[x-.55,1.5,z-1.4],54);
else{const k=sm(e(31)/3);look([4.9-.3*k,1.5,9.0-.5*k],[3.6,1.75,5.4],52)}
// dealer = 0, crowd around
const lean=(t>4.4&&t<8.6)||(t>19.7&&t<21.8);CR.forEach((r,i)=>{if(i==0){cr.set(i,{x:0,y:.0,z:-2.0,ry:0,s:1.02,p:(t>8.9&&t<10.1)||(t>23.9&&t<25.3)||t<2.35?3:0,hp:.10});return}let X=r.x,Z=r.z,f=PIx+r.a,cx=X-cam.position.x,cz=Z-cam.position.z;if(Math.abs(X)<.55&&Z<4.3&&t<28.2){cr.hide(i);return}if(Math.hypot(cx,cz)<1.3||(t>=28.2&&Math.hypot(X-x,Z-z)<1.0)||(t>=31&&Z>4.2)){cr.hide(i);return}{const ax=x-cam.position.x,az=z-cam.position.z,L2=ax*ax+az*az,u=cl((cx*ax+cz*az)/L2),d=Math.hypot(ax*u-cx,az*u-cz);if(u>.02&&u<.9&&d<.62){cr.hide(i);return}}
const w=.5+.5*Math.sin(t*3+r.r*6);cr.set(i,{x:X-(lean?.18*w*Math.sin(r.a):0),y:0,z:Z-(lean?.18*w*Math.cos(r.a):0),ry:f,s:r.k,p:lean&&i%2?2:(t>2.4&&t<4.4||t>17.5&&t<19.6)&&i%3==0?4:0,rx:lean?.10+.05*w:.02,hp:.10})});cr.done();
const D=t>3&&t<4.4?'5 WINS':t>10.8&&t<12.8?'-$2,500':t>18&&t<19.6?'5 WINS':t>24.7&&t<25.9?'-$100':t>26.2&&t<28?'+$400':null;LB=D?g=>lab(g,540,t>24&&t<26?760:690,D,D[0]=='-'?'#ff5a6e':'#3dff9e',90)&&0:null}
}
