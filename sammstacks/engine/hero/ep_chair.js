// @suits
const hf=(x,z)=>{const d=Math.hypot(x*.8,z);return sm((d-9)/22)*(1.2+2.6*hN(x*.13,z*.13))+.10*hN(x*.8,z*.8)*sm((d-1.6)/3)-.02};
terr(hf,-60,60,-60,46,300,260);{const L=[],r=rnd(33);for(let i=0;i<260&&L.length<90;i++){const x=-56+r()*112,z=-56+r()*98;if(Math.abs(z)<17&&Math.abs(x)<60||z>17&&Math.abs(x)<9||Math.hypot(x,z)<22)continue;L.push([x,z,1+r()*1.6])}forest(L,hf)}
// the chair
{const c=pbr('cloth',1,1,{color:'#a5243b'}),st=met('#8a94b8');box(.62,.1,.58,c,0,.56,0,S,.04);box(.62,.74,.1,c,0,1.02,-.33,S,.05);[[-.26,.24],[.26,.24],[-.26,-.28],[.26,-.28]].forEach(([x,z])=>cyl(.022,.022,.56,st,x,.27,z,S,8))}
// flying candles
const GN=new T.MeshStandardMaterial({color:'#04895c',emissive:'#0fae78',emissiveIntensity:.75,roughness:.4}),RD=new T.MeshStandardMaterial({color:'#d3122c',emissive:'#e0263e',emissiveIntensity:.75,roughness:.4}),cnd=(m,w,h)=>{const g=grp();box(w,h,w,m,0,0,0,g,w*.12);box(w*.16,h*1.75,w*.16,m,0,h*.06,0,g,.01);return g};
const rf=rnd(71),FL=[...Array(34)].map((_,i)=>{const s=.18+rf()*.34,far=i%3==0;return{g:cnd(i%2?GN:RD,s*(far?2.2:1),s*(far?6:3.2)),z:(i%4<2?-1:1)*(1.7+rf()*(far?14:3.4)),y:.7+rf()*(far?7:2.9),d:i%5<3?1:-1,v:13+rf()*13,ph:rf()*70,r:[rf()*6,rf()*6,rf()*5+2]}});
const BG=cnd(GN,.62,2.3),BR=cnd(RD,.62,2.3),HK=cnd(RD,.5,1.9);
const cr=crowd(30,RUN),RN=[...Array(30)].map((_,i)=>({z:(i%2?-1:1)*(1.75+rf()*5.5),d:i%2?1:-1,v:6.2+rf()*2.4,x:-34+rf()*68,ph:rf()*8,s:.94+rf()*.12}));
// his trade: a small green candle on two legs
const TR=grp(),trB=grp(TR);{box(.34,.74,.34,GN,0,.72,0,trB,.05);box(.06,1.24,.06,GN,0,.80,0,trB,.01)}const tLg=[-1,1].map(s=>{const g=grp(TR);g.position.set(s*.10,.40,0);box(.05,.34,.05,GN,0,-.17,0,g,.01);box(.10,.05,.17,GN,0,-.355,.04,g,.015);return g});const tG=glow('#7dffc4',2.4,0);
const cap=[[.0,.0],[1,.0],[-1,0],[.5,1],[-.5,1]].map(()=>{const m=new T.Mesh(new T.SphereGeometry(1,20,14),pbr('snow',1,1,{color:'#eef3ff'}));m.castShadow=true;S.add(m);return m});
const drop=dropper([[13.3,0,1.2,0,5,0]]);
TX=[[-.9,2.0,'The hardest thing|he [ever did.]'],[2.3,3.9,'He [sat down.]'],[4.2,6.0,'A green one flew by.|He [sat.]'],[6.3,8.1,'A red one flew by.|He [sat.]'],[8.4,10.3,'Everyone was running.|He [sat.]'],[10.6,12.4,'His legs were|[shaking.]'],[12.8,14.9,'So he sat|on his [hands.]'],[15.4,17.6,'Two hours.|[Nothing.]'],[18.0,19.9,'Then his trade|[walked up.]'],[20.2,22.0,'And stopped right|in [front of him.]'],[22.3,23.9,'He [stood up.]'],[24.2,26.3,'One trade.|Then he [went home.]'],[26.7,28.7,'The job is|the [chair.]'],[29.1,31.4,'Send this to the one who|[can’t sit still.]']];OF=31.7;
scene=t=>{const e=a=>t-a,nx=t>=28.95,dn=t<15?.0:t<26.6?lp(.12,.62,sm(e(15)/8)):t<28.95?.72:.0;night(dn,26,110);
const ch=nx?1:t<15?1:t<24.1?0:.0,busy=t<15.05||nx;
// chaos
FL.forEach((f,i)=>{const g=f.g;g.visible=busy&&!(nx&&f.z>0)&&!(f.z>2&&f.y<2.4);if(!g.visible)return;const x=f.d*(((t*f.v+f.ph)%40)-20);g.position.set(x,f.y+.5*Math.sin(t*2+i),f.z);g.rotation.set(f.r[0]+t*f.r[2],f.r[1]+t*2,1.2*f.d+t*f.r[2]*.5)});
const pass=(g,t0,sd)=>{const u=(t-t0)/1.0;g.visible=u>0&&u<1;g.position.set(sd*lp(-13,13,u),1.75+.25*Math.sin(u*3),-.95);g.rotation.set(u*2,u*3,sd*(1.35+u*1.2))};pass(BG,4.45,1);pass(BR,6.55,-1);{const u=e(.05)/.85;HK.visible=u<1;HK.position.set(lp(-3.2,1.6,u),lp(1.7,1.9,u),lp(-9,5.2,u));HK.rotation.set(1.5+u*2,u*4,u*2)}
RN.forEach((q,i)=>{const run=busy||t>24.1&&t<26.6;if(!run){cr.hide(i);return}const x=q.d*((((q.d*q.x+t*q.v)+22)%44+44)%44-22),zz=t>24&&t<26.6?-Math.abs(q.z)-(i%2?4:1):q.z>0&&i%4==2?-q.z-1:q.z;if(zz>0&&busy&&!(t>8.35&&t<10.55&&zz<4.8)){cr.hide(i);return}const p=Math.floor(t*11*(q.v/7)+q.ph)%8;cr.set(i,{x,y:hf(x,zz)+.05*Math.abs(Math.sin((t*11*(q.v/7)+q.ph)/8*PI2)),z:zz,ry:q.d*PIx/2,s:q.s,p,rx:.12})});cr.done();
// him
const hurt=t<2?.35:t<13?lp(.3,.75,cl(e(2)/9)):t<15?.75:lp(.75,.06,sm(e(15)/7));let x=0,y=0,z=.02,ry=0,sit=1,o={lift:.35,liftR:.35,bend:.85,bendR:.85,nod:0};
if(t<2.1){sit=0;const u=cl(t/2.1);x=0;z=lp(2.6,.62,u);ry=lp(PIx,PIx*.96,u);o={ph:t*7,am:.55,lean:.22+.08*Math.sin(t*9),lift:.9+.5*Math.sin(t*8)*.3,bend:1.4}}
else if(t<3.0){const u=sm(e(2.25)/.55);sit=u;z=lp(.55,.02,u);o.lean=.3*Math.sin(PIx*u)}
else if(t<6.2){const w=Math.exp(-(e(4.95)**2)*9);o.turn=lp(-.6,.75,sm(e(4.55)/.8))*(t>4.4&&t<6.0?1:0);o.lean=.10*w;o.bal=.5*w}
else if(t<8.3){const w=Math.exp(-(e(7.05)**2)*9);o.turn=lp(.6,-.75,sm(e(6.65)/.8))*(t>6.4&&t<8.0?1:0);o.lean=-.10*w;o.bal=.5*w}
else if(t<10.5){o.turn=.6*Math.sin(t*2.4);o.nod=.08}
else if(t<12.65){o.nod=.32;o.lean=.12}
else if(t<15.05){const u=sm(e(12.9)/.5);o.nod=lp(.32,-.05,u);o.lean=.05+.03*Math.sin(t*20)*u}
else if(t<17.9){o.nod=.10+.03*Math.sin(t*1.3)}
else if(t<22.2){o.nod=t<19?lp(.10,-.05,sm(e(18.2)/.4)):.16*sm(e(19.6)/.6)}
else if(t<24.1){const u=sm(e(22.35)/.65);sit=1-u;z=lp(.02,.5,u);o.lean=.3*Math.sin(PIx*u);o.nod=.2}
else if(t<26.6){sit=0;x=-.55;z=2.2+1.35*e(24.1);o={ph:t*7,am:.6}}
else if(!nx){sit=0;x=0;z=-300}
else{o.nod=0;o.bal=0}
y=sit>0?-.40*sit:0;act(t,x,y,z,ry,{...o,hurt:nx?.08:hurt});const B=man.B,shk=t>10.4&&t<12.65?1:t<15&&t>8.3?.35:0;['L','R'].forEach((q,i)=>{const s=shk*(.10*Math.sin(t*34+i*2.1));if(sit>0){B['hp'+q].rotation.x=lp(B['hp'+q].rotation.x,-1.36+s*.6,sit);B['hp'+q].rotation.z=(i?-1:1)*.12*sit;B['kn'+q].rotation.x=lp(B['kn'+q].rotation.x,1.38+s*1.2,sit)}else B['hp'+q].rotation.z=0});
if(sit>.98&&t>2.9){const lap=(s)=>V3(s*.17,.86,.36),und=s=>V3(s*.33,.66,.06);let k=t<12.9?0:t<15.05?sm(e(12.95)/.55):t<22?1:1;if(nx)k=1;let rch=t>11.4&&t<12.65?sm(e(11.4)/.5):0;[['L',1],['R',-1]].forEach(([q,s])=>{const a=lap(s).lerp(und(s),k);if(q=='R'&&rch)a.lerp(V3(-.42,1.18,.62+.05*Math.sin(t*26)),rch);a.y+=shk*.02*Math.sin(t*34+s);ik(man,q,a,V3(s,-.2,-.7))})}
// snow piling up while he waits
const w=t>15.3&&t<22.35?sm(e(15.3)/2.0):0,hp=B.head.getWorldPosition(V3(0,0,0)),fall=t>22.35&&t<23.1?e(22.35):0,on=w>0||fall>0;cap.forEach((c,i)=>{c.visible=on;if(!on)return;const P=[[hp.x,hp.y+.235,hp.z-.03,.115,.075,.12],[.20,1.265,-.02,.075,.05,.08],[-.20,1.265,-.02,.075,.05,.08],[.12,.815,.24,.065,.04,.11],[-.12,.815,.24,.065,.04,.11]][i];const k=fall?1:w;c.position.set(P[0]+fall*(i%2?.8:-.8)*(i?1:.2),P[1]-4.5*fall*fall,P[2]+fall*.6);c.scale.set(P[3]*k+.001,P[4]*k+.001,P[5]*k+.001)});
// trade
const tv=t>17.6&&t<26.6;TR.visible=tv;tG.material.opacity=0;if(tv){let zz=lp(10.5,1.55,sm(e(17.7)/2.5)),mv=t<20.1?1:0,xx=0,rr=PIx;if(t>24.1){xx=.45;zz=2.35+1.35*e(24.1);mv=1;rr=0}const p=t*13;TR.position.set(xx,.03+mv*.07*Math.abs(Math.sin(p)),zz);TR.rotation.y=rr;trB.rotation.z=mv*.10*Math.sin(p);const wv_=t>20.6&&t<21.6?.10*Math.abs(Math.sin(e(20.6)*9)):0;trB.position.y=wv_;tLg.forEach((l,i)=>l.rotation.x=mv*.8*Math.sin(p+i*PIx));tG.position.set(xx,.85,zz-.1);tG.material.opacity=.35}
drop(t);flakes(t,0,0,2,busy?5:.7);sun(0,0,z>-50?z:0,dn,8,17,11);moon.position.set(16,40,-120);mg.position.set(16,40,-119);stars.position.set(0,0,0);if(t<15.05)jolt(t,Math.floor(t*4)/4,.02,12);
if(t<2.1)look([.85-.1*t,1.15,5.9-.35*t],[0,1.35,0],56);
else if(t<4.15)look([-1.5+.1*e(2.1),1.55,4.0],[0,1.25,0],52);
else if(t<6.25)look([.25,1.5,3.35-.1*e(4.15)],[0,1.45,0],56);
else if(t<8.35)look([-.35,1.5,3.35-.1*e(6.25)],[0,1.45,0],56);
else if(t<10.55)look([.2+.3*e(8.35),2.6,7.4],[0,1.35,0],54);
else if(t<12.65)look([1.1,1.1,2.35],[-.03,1.22,.2],56);
else if(t<15.05)look([-1.05,1.45,2.25],[0,1.18,0],52);
else if(t<17.85)look([1.0-.12*e(15.05),1.65,3.3],[0,1.30,0],52);
else if(t<20.15)look([-.72,1.95,-1.55],[.12,1.15,3.6],56);
else if(t<22.2)look([4.5,1.35,1.5],[0,1.25,.78],50);
else if(t<24.1)look([-1.35,.95,3.9],[.05,1.30,.6],54);
else if(t<26.6)look([0,1.7,8.6+.6*e(24.1)],[0,1.15,2.6+e(24.1)],52);
else if(t<28.95)look([.9-.12*e(26.6),1.15,3.3-.15*e(26.6)],[0,.95,0],50);
else look([.15,1.55,3.7-.08*e(28.95)],[0,1.42,0],52);
LB=null}
}
