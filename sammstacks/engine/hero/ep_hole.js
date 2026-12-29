const TL_=[[0,-1.95],[6.6,-1.95],[8.2,-3.4],[10.1,-5.6],[12.1,-8.6],[14.2,-12],[99,-12]],fl=t=>walk(t,TL_),HW=1.25,ZF=.95;
const hf=(x,z)=>.12*hN(x*1.2,z*1.2)*sm((Math.hypot(x,z)-2)/3)+sm((-z-9)/14)*(1.5+.8*hN(x*.5,z*.5))-.0;
{const g=terr(hf,-26,26,-34,-1.2,220,150);terr(hf,-26,-HW,-1.2,ZF,110,12);terr(hf,HW,26,-1.2,ZF,110,12)}
{const L=[],r=rnd(31);for(let i=0;i<34;i++)L.push([-22+r()*44,-15-r()*18,.9+r()*1.3]);forest(L,hf)}
const erT=(()=>{const c=ctex(1024,1024),g=c.g,r=rnd(8),C=['#5a4236','#4c372f','#3f2e2a','#523c33','#372a29','#463430'];for(let i=0;i<14;i++){g.fillStyle=C[i%6];g.beginPath();g.moveTo(0,i*76);for(let x=0;x<=1024;x+=32)g.lineTo(x,i*76+14*Math.sin(x/1024*PI2*(1+i%3)+i));g.lineTo(1024,1100);g.lineTo(0,1100);g.fill()}for(let i=0;i<900;i++){const v=r();g.fillStyle=v>.6?`rgba(190,160,140,${.08+.2*r()})`:`rgba(10,6,8,${.1+.3*r()})`;g.beginPath();g.ellipse(r()*1024,r()*1024,2+r()*9,1+r()*6,r()*3,0,7);g.fill()}c.t.wrapS=c.t.wrapT=T.RepeatWrapping;c.t.colorSpace=T.SRGBColorSpace;c.t.anisotropy=8;c.t.needsUpdate=true;return c.t})();
const eM=(rx,ry)=>{const c=erT.clone();c.repeat.set(rx,ry);c.needsUpdate=true;const n=TS.snow[1].clone();n.wrapS=n.wrapT=T.RepeatWrapping;n.repeat.set(rx*2,ry*2);n.needsUpdate=true;return new T.MeshStandardMaterial({map:c,normalMap:n,normalScale:new T.Vector2(1.3,1.3),roughness:1,color:'#e6d2c6'})};
const slab=(x0,x1,z0,z1,rx)=>{const m=new T.Mesh(new T.BoxGeometry(x1-x0,30,z1-z0),eM(rx,5));m.position.set((x0+x1)/2,-15.24,(z0+z1)/2);m.receiveShadow=m.castShadow=true;S.add(m)};slab(-26,-HW,-6,ZF,4);slab(HW,26,-6,ZF,4);slab(-HW,HW,-6,-1.2,.5);
const flr=new T.Mesh(new T.BoxGeometry(HW*2,18,ZF+1.2),eM(.5,3));flr.receiveShadow=true;S.add(flr);const ftop=new T.Mesh(new T.PlaneGeometry(HW*2,ZF+1.2),pbr('snow',1.2,1,{color:'#7d5747',ns:1.6}));ftop.rotation.x=-PIx/2;ftop.receiveShadow=true;S.add(ftop);const snC=pbr('snow',3,.4,{ns:.9});[[-26,-HW],[HW,26]].forEach(([a,b])=>box(b-a,.36,.22,snC,(a+b)/2,-.13,ZF-.09,S,.08));[-1,1].forEach(q=>box(.2,.36,2.1,snC,q*(HW+.1),-.13,-.1,S,.08));box(HW*2+.4,.36,.2,snC,0,-.13,-1.3,S,.08);const tint=new T.Mesh(new T.PlaneGeometry(HW*2,18),new T.MeshBasicMaterial({color:'#0a0608',transparent:true,opacity:.35}));S.add(tint);
{const r=rnd(5),L=[];for(let i=0;i<120;i++){const s=r()>.5?1:-1;L.push([[s*(HW+.15+r()*8),-.5-r()*16,ZF+.02],[r()*3,r()*3,0],.05+r()*.16])}inst(new T.DodecahedronGeometry(1,1),pbr('metal',1,1,{color:'#7b7484',metalness:0}),L)}
// rope, always there
const rm_=pbr('cloth',1,8,{color:'#e0b87e',ns:1.4,emissive:'#7a4a18',emissiveIntensity:.35}),rope=cyl(.032,.032,3.1,rm_,-.86,-1.0,.15,S,8);cyl(.07,.09,1.1,pbr('wood',1,1,{color:'#b98a74'}),-1.7,.35,.15,S,10);{const r=cyl(.032,.032,.95,rm_,-1.28,.55,.15,S,8);r.rotation.z=1.45}const knot=ball(.075,rm_,-.86,-2.52,.15);
const sh=grp();cyl(.022,.022,1.15,pbr('wood',1,2,{color:'#c99a80'}),0,.1,0,sh,8);box(.26,.34,.03,pbr('metal',1,1,{metalness:.9,color:'#b8bece'}),0,-.62,0,sh,.02);box(.2,.04,.04,pbr('wood',1,1,{color:'#c99a80'}),0,.68,0,sh,.015);
const lm=new T.PointLight('#ff9f42',26,11,1.5);S.add(lm);const lgl=glow('#ff9d3a',1.6,.8),lbx=box(.16,.22,.16,new T.MeshBasicMaterial({color:new T.Color('#ffb85a').multiplyScalar(1.7),fog:false}),0,0,0,S,.02);lbx.castShadow=false;const shaft=glow('#9fb4ff',5,.25),top=new T.PointLight('#aebcff',20,9,1.4);top.position.set(0,.6,.3);S.add(top);
const NC=90,cq=rnd(66),CQ=[...Array(NC)].map(()=>[cq(),cq(),cq(),cq()]),cl_=new T.InstancedMesh(new T.DodecahedronGeometry(.06,0),new T.MeshStandardMaterial({color:'#6b4c3e',roughness:1}),NC);cl_.frustumCulled=false;S.add(cl_);
const drop=dropper([[.72,.1,-1.9,.1,5,-1.95],[9.2,.2,-4.6,.1,8,-12],[11.2,.1,-7,.1,10,-12],[13.4,.1,-10.6,.1,10,-12]]);
const DG=t=>t>6.4&&t<14.3,rate=t=>t<8.2?1.5:t<10.1?2.4:3.4,CLB=[[22.0,-11.95],[25.6,-8.6],[25.61,-6.2],[28.0,-2.6],[28.01,-1.7],[29.6,-.2],[30.4,.06],[99,.06]];
TX=[[-.9,2.2,'He fell in|a [small hole.]'],[2.45,4.2,'The rope was|[right there.]'],[4.4,6.3,'He wouldn’t climb out|[down $100.]'],[6.55,8.0,'So he [dug.]'],[8.25,10.0,'Then he dug [faster.]'],[10.2,12.1,'He called it|[averaging down.]'],[12.3,14.4,'The sky got [smaller.]'],[14.7,16.8,'Now the rope|doesn’t [reach.]'],[17.1,19.5,'The hole didn’t do this.|[The shovel did.]'],[19.8,21.6,'So he [put it down.]'],[22.0,24.6,'And climbed.|[One small step.]'],[25.7,28.0,'It took [all winter.]'],[28.6,30.8,'But he got out.'],[31.0,33.2,'First rule of a hole:|[stop digging.]'],[33.5,36.0,'Send this to the one|who’s [still digging.]']];OF=36.2;
const MK=[[-1.95,'-$100'],[-3.4,'-$250'],[-5.6,'-$600'],[-8.6,'-$1,200'],[-12,'-$2,000']];
scene=t=>{const dn=sm((t-24)/6);night(dn,26,110);const e=a=>t-a,f=fl(t),out=t>=22;flr.position.set(0,f-9,(ZF-1.2)/2);ftop.position.set(0,f+.004,(ZF-1.2)/2);tint.position.set(0,f-9,ZF+.01);tint.visible=false;
let x=.15,y=f,z=.05,ry=.2,mo={},hurt=t<6.4?.12:t<14.3?lp(.18,.95,cl((t-6.4)/7.6)):lp(.95,.14,sm((t-20.5)/9));
if(t<.62){const u=t/.62;y=lp(-.55,-1.95,u*u);mo={lift:2.2,liftR:2.4,bal:1.2,ph:t*14,am:.8,lean:-.2}}
else if(t<2.4){const k=Math.exp(-e(.62)*2.2);mo={crouch:1.1*k,lean:.4*k,nod:.3*k,turn:-.6*sm(e(1.5)/.5)}}
else if(t<6.4){const k=e01(t,4.4,6.2);mo={turn:-.75+.75*sm(e(4.1)/.4)+.35*Math.sin(t*9)*k,nod:-.25*(1-k),lift:.5*e01(t,2.7,3.9),bend:.6*e01(t,2.7,3.9)};ry=-.25}
else if(DG(t)){const p=(t*rate(t))%1,s=Math.sin(p*PI2);ry=.75;x=-.05;mo={crouch:.55+.3*s,lean:.55+.35*s,lift:.75-.45*s,liftR:.95-.5*s,bend:.5,bendR:.35,nod:.2}}
else if(t<17){ry=.1;const k=sm(e(14.5)/.6);mo={nod:-.95*k,lean:-.12*k,lift:1.9*sm(e(15.2)/.6),bend:.2,crouch:.1}}
else if(t<22){x=.25;ry=.15;const st=sm(e(20.9)/.8);mo={crouch:lp(1.5,.1,st),lean:lp(.5,0,st),nod:lp(.75,-.2,st),lift:.3*(1-st),liftR:.3*(1-st),bend:.3,bendR:.3};y=f-.28*(1-st)}
else if(t<30.4){y=walk(t,CLB);x=lp(.62,.9,sm(e(29.4)/.9));if(t>29.4){x=.62+1.35*sm(e(29.4)/.9);y=Math.max(y,lp(-.9,.05,sm(e(29.4)/.7)))}ry=PIx/2;const p=t*4.2;mo={lift:1.9+.75*Math.sin(p),liftR:1.9-.75*Math.sin(p),bend:.45-.35*Math.sin(p),bendR:.45+.35*Math.sin(p),ph:p,am:.75,nod:-.45,crouch:.25}}
else{x=2.05;y=hf(2.05,.2)+.05;z=.2;ry=lp(PIx/2,.35,sm(e(30.5)/.7));mo={nod:.25*e01(t,31,33.2)}}
act(t,x,y,z,ry,{...mo,hurt});
// shovel
sh.visible=t>4.6;if(t<6.4){sh.position.set(.72,f+.72,-.1);sh.rotation.set(.1,0,-.22)}else if(DG(t)){const p=(t*rate(t))%1,s=Math.sin(p*PI2);sh.position.set(x+.42+.08*s,f+.62-.16*s,z+.42);sh.rotation.set(-.55-.25*s,.75,-.35-.35*s)}else if(t<19.9){sh.position.set(x+.45,f+.68,z+.25);sh.rotation.set(-.1,0,-.12)}else{const k=cl(e(19.9)/.5);sh.position.set(.72,lp(f+.68,f+.07,k*k),.45);sh.rotation.set(0,.3,-.12-1.42*k*k)}
CQ.forEach((q,i)=>{const T0=6.5+q[0]*7.6,u=t-T0;if(u<0||u>1.5||t>15){O3.scale.setScalar(1e-4);O3.position.set(0,-99,0)}else{const f0=fl(T0);O3.position.set(cl((x+.3+(q[1]-.7)*1.6*u+HW)/(2*HW))*2*HW-HW,Math.max(f+.05,f0+.5+(3.2+2.2*q[2])*u-5*u*u),.1+(q[3]-.3)*.9*u);O3.rotation.set(t*5*q[1],i,t*4);O3.scale.setScalar(.35+.7*q[2])}O3.updateMatrix();cl_.setMatrixAt(i,O3.matrix)});cl_.instanceMatrix.needsUpdate=true;
const ly=out&&t<30?y+.2:t>=30?.1:f;lbx.position.set(t>=30?1.35:-.75,ly+.16,.45);lm.position.set(lbx.position.x+.1,ly+.55,.75);lm.intensity=(28+3*Math.sin(t*13)*Math.sin(t*7))*(t>=30?.4:t>=22?.8:1);lgl.position.copy(lbx.position);shaft.position.set(0,.8,-.3);shaft.material.opacity=.22;lbx.visible=lgl.visible=!(t>=22&&t<30);
[.62].forEach(q=>jolt(t,q,.45,6));if(DG(t))jolt(t,Math.floor(t*rate(t))/rate(t)+.1,.07+.05*cl(e(8)/5),10);jolt(t,20.4,.15);drop(t);flakes(t,0,Math.max(y,-1),0);sun(x,Math.max(y,-4),0,dn,4,15,10);
LB=t>=6.4&&t<21.6?g=>{MK.forEach(([q,s],i)=>{if(f<=q+.05){const[a,b]=proj(1.42,q,ZF);if(b>560&&b<1750)lab(g,Math.min(940,a+95),b-8,s,i>1?'#ff5a6e':'#ffc9b0',t>12.2&&t<14.5?40:56)}})}:null;
if(t<2.4)look([.9,-.3,6.4-.2*t],[.05,-.75,0],50);
else if(t<4.3)look([-.1,-.2,4.9],[-.3,-.6,0],50);
else if(t<6.4)look([.35,-.5,4.7-.1*e(4.3)],[.1,-.55,0],46);
else if(t<10.1)look([1.5,f+1.9,5.2],[.15,f+1.0,0],50);
else if(t<12.2)look([.6,f+.75,3.7],[.05,f+.95,0],52);
else if(t<14.6){const k=sm(e(12.2)/2);look([1.5,-6.5,17+2.5*k],[.2,-5.2,0],50)}
else if(t<17)look([.75,f+.4,1.9],[-.25,f+3.4,-.35],64);
else if(t<21.9)look([1.1-.1*e(17),f+1.15,3.9],[.18,f+.72,0],46);
else if(t<25.6)look([.2,y+1.3,4.6],[.5,y+1.15,0],48);
else if(t<28.2)look([-.6,y+1.0,6.5],[.4,y+1.5,0],52);
else if(t<30.8)look([1.2,1.9,6.4],[.9,.55,0],50);
else{const k=sm(e(30.8)/4);look([2.4-.2*k,1.55,6.2-.9*k],[1.7,1.2,-.4],48)}}
}
