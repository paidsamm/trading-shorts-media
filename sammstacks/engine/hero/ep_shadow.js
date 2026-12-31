{// own scope: The Shadow
hideSnowWorld();
const s1=K_(-33),s2=K_(-30.4),s3=K_(-27),s4=K_(-23.6),q2=10.95,q3=12.95,q4=14.75,q5=17.2,q6=18.75,d1=K_(4),d2=K_(8.5),d3=K_(12);window.CUTS=[s1,s2,s3,s4,q2,q3,q4,q5,q6,DROP,d1,d2,d3,GAP,OT,LND,REV0,G2,K32];
const FIN_=ending({s1:'FEEL THE URGE',s2:'WAIT IT OUT',ground:'#c98a62'}),W1=grp(),ZS=35,EZ=ZS+.75;
const zR=t=>{const u=Math.max(0,t-DROP);return ZS+4.2*(u-.25*(1-Math.exp(-u/.25)))},HP=[1,4,7,10,13].map(k=>K_(k)),hop=t=>HP.reduce((a,b)=>{const u=(t-b+.32)/.64;return a+(u>0&&u<1?4*.95*u*(1-u):0)},0),ZG=zR(GAP);
const VD=5.6,zM=t=>t<s1?2+1.5*t:t<s2?4.58+.35*sm((t-s1)/.4):lp(4.93,ZS,Math.min(1,(ei(cl((t-s2)/.5))*.5+Math.max(0,t-s2-.5)*1)/(XC-s2)*1.0/(1)));
const zD=t=>{const T=XC-s2,u=t-s2,a=.35,v=(ZS-4.93)/(T-a/2);return u<a?4.93+v*u*u/(2*a):4.93+v*(u-a/2)};
// ---- his shadow: a second him, painted flat on the ground, that can stand up
const F=hero(LK.C),BLK_=new T.MeshBasicMaterial({color:'#170d2a',fog:false,side:T.DoubleSide});F.g.scale.setScalar(MS);const SHG=grp();S.remove(F.g);SHG.add(F.g);SHG.matrixAutoUpdate=false;F.g.traverse(o=>{if(o.isMesh||o.isSkinnedMesh){o.material=BLK_;o.castShadow=o.receiveShadow=false}});man.g.traverse(o=>{if(o.isMesh)o.castShadow=false});
const eyM=new T.MeshBasicMaterial({color:new T.Color('#fff3d0').multiplyScalar(1.6),fog:false}),EY=[1,-1].map(s=>{const e=ball(.024,eyM,s*.040,.085,.135,F.B.head);e.castShadow=false;return e}),FV=ball(.112,BLK_,0,.07,.02,F.B.head);FV.scale.set(.95,1.25,1);FV.castShadow=false;
// flat: a,b = how far it stretches per metre of height; up 0..1 = how far it has stood up
const flat_=(a,b,z0,up=0,y0=.02)=>{const k=1-up,M=new T.Matrix4();M.set(1,a*k,0,0, 0,lp(.002,1,up),.012*k,y0*k-.012*k*z0, 0,b*k,1,0, 0,0,0,1);SHG.matrix.copy(M);SHG.matrixWorldNeedsUpdate=true;SHG.updateMatrixWorld(true)};
const unflat=()=>{SHG.matrix.identity();SHG.updateMatrixWorld(true)};
const copyP=()=>{unflat();F.g.position.copy(man.g.position);F.g.quaternion.copy(man.g.quaternion);for(const k in man.B){F.B[k].position.copy(man.B[k].position);F.B[k].quaternion.copy(man.B[k].quaternion)}F.g.updateMatrixWorld(true)};
const armG=(G,q,o,a,k=.5)=>ik(G,q,lc(o,a[0],a[1],a[2]),lc({x:0,z:0,ry:o.ry},-.5,q=='L'?k:-k,-.6),1);
const stand=(G,t,x,z,ry,o={})=>{const B={t,x,y:0,z,ry,hip:.955+.004*Math.sin(t*2.1),lean:.05,hn:0,hy:0,ws:0,...o};B.feet=o.feet_?o.feet_(B):[lc(B,.05,.13,.115),lc(B,-.05,-.13,.115)];body(G,MS,B);return B};
const walk=(G,t,x,z,ry,d,o={})=>{const L=1.15,B={t,x,y:0,z,ry,hip:.95-.018*Math.cos(d/L*PI2*2),lean:.08,hn:0,tw:.12*Math.sin(d/L*PI2),yaw:-.07*Math.sin(d/L*PI2),ws:0,...o},ft=(p,s)=>{const u=mm(d/L+p,1);if(u<.6)return lc(B,lp(.34,-.33,u/.6),s,.115);const v=(u-.6)/.4;return lc(B,lp(-.33,.34,sm(v)),s,.115+.15*Math.sin(PIx*v))};B.feet=[ft(0,.11),ft(.5,-.11)];body(G,MS,B);const w=Math.sin(d/L*PI2);armG(G,'L',B,[.10-.26*w,.35,.95+.05*Math.abs(w)]);armG(G,'R',B,[.10+.26*w,-.35,.95+.05*Math.abs(w)]);return B};
const run=(G,t,x,z,ry)=>{const f=t/BP*1.15,B={t,x,y:0,z,ry,hip:.90-.03*Math.cos(f*PI2*2),lean:.42,hn:.1,tw:.28*Math.cos(f*PI2),ws:0},ft=(p,s)=>{const u=mm(f+p,1);return lc(B,fX(u)*1.15,s,fY(u))};B.feet=[ft(.5,.10),ft(0,-.10)];body(G,MS,B);const w=Math.cos(f*PI2);armG(G,'L',B,[.15+.36*w,.30,1.10+.18*w]);armG(G,'R',B,[.15-.36*w,-.30,1.10-.18*w]);return B};
// ---- the desert
const rk=(c,rx=2,ry=2)=>pbr('snow',rx,ry,{color:c,ns:1.5}),gM=rk('#dc9468',22,30),RC=['#c9724e','#b8623f','#d98a5c'].map(c=>rk(c));
{const top=box(80,18,60,gM,0,-9,EZ-30,W1,.02);top.receiveShadow=true;const g=new T.Mesh(new T.PlaneGeometry(320,320),rk('#7a5a86',30,30));g.rotation.x=-PIx/2;g.position.set(0,-17.5,EZ+90);W1.add(g);const rv=new T.Mesh(new T.PlaneGeometry(7,260),new T.MeshPhysicalMaterial({color:'#6aa8d8',roughness:.08,metalness:.2}));rv.rotation.set(-PIx/2,0,.5);rv.position.set(8,-17.3,EZ+40);W1.add(rv);
const r=rnd(23);for(let i=0;i<16;i++){const s=i%2?1:-1,h=16+r()*16,w=9+r()*12,x=s*(26+r()*46),z=EZ+16+r()*95;[[1,0],[.86,h*.55],[.7,h*.8]].forEach(([k,y],j)=>{const m=new T.Mesh(new T.CylinderGeometry(w*k*.46,w*k*.52,h*(j?.3:.6),9),RC[(i+j)%3]);m.position.set(x,-17+y+h*(j?.15:.3),z);m.rotation.y=r()*3;m.castShadow=m.receiveShadow=true;W1.add(m)})}
for(let i=0;i<10;i++){const s=i%2?1:-1,h=9+r()*12,w=8+r()*8,x=s*(22+r()*24),z=-26+r()*30;const m=new T.Mesh(new T.CylinderGeometry(w*.42,w*.52,h,9),RC[i%3]);m.position.set(x,h/2,z);W1.add(m);const m2=new T.Mesh(new T.CylinderGeometry(w*.34,w*.38,h*.35,9),RC[(i+1)%3]);m2.position.set(x,h*1.1,z);W1.add(m2)}
const cac=pbr('cloth',2,3,{color:'#5f9a62'});for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*(2.6+r()*8),z=-6+(i>>1)*3.2+r()*1.6,h=1.1+r()*1.5,g=grp(W1);if(z>EZ-1.5)continue;if(r()>.45){const c=new T.Mesh(new T.CapsuleGeometry(.16,h,6,14),cac);c.position.y=h/2+.1;c.castShadow=true;g.add(c);[-1,1].forEach(k=>{if(r()<.25)return;const y=h*(.4+.25*r());const a=new T.Mesh(new T.CapsuleGeometry(.09,.26,5,12),cac);a.rotation.z=PIx/2;a.position.set(k*.27,y,0);g.add(a);const b=new T.Mesh(new T.CapsuleGeometry(.09,.42,5,12),cac);b.position.set(k*.42,y+.24,0);b.castShadow=true;g.add(b)})}else{const m=new T.Mesh(new T.DodecahedronGeometry(.35+r()*.5,1),RC[i%3]);m.scale.y=.7;m.position.y=.15;m.rotation.y=r()*5;m.castShadow=true;g.add(m)}g.position.set(x,0,z)}
const L=[...Array(170)].map(()=>[[(r()-.5)*14,.02,-4+r()*(EZ+3)],[r()*3,r()*3,0],.03+r()*.05]);inst(new T.DodecahedronGeometry(1,0),std('#b86f4a',.95),L,W1);
// stepping slabs across the drop
}const SLB=grp(W1);{const ed=[];HP.forEach((h,i)=>{const a=zR(h)+(i?.60:.75),b=i<HP.length-1?zR(HP[i+1])-.60:ZG+.55;ed.push([a,b])});ed.forEach(([a,b],i)=>{const m=box(2.7,17,b-a,RC[i%3],0,-8.5,(a+b)/2,SLB,.12);const c=box(2.9,.22,b-a+.1,gM,0,-.108,(a+b)/2,SLB,.05)})}
const MST=[...Array(16)].map((_,i)=>{const r=rnd(i+5),s=glow('#b48ab8',9+r()*6,.0);s.p=[(r()-.5)*16,-2.6-r()*2.5,EZ+2+i*2.2,r()];return s});
// sky that turns from dusk to noon
const skC=ctex(16,512);let skk=-1;const DU_=[[0,'#3a2a78','#2f7fd8'],[.40,'#a0508c','#7fbcf0'],[.56,'#ff8a4a','#c8e6fa'],[.70,'#ffc06a','#f4ecd0'],[1,'#ffd08a','#f7e6c0']];const skP=k=>{k=Math.round(k*50)/50;if(k===skk)return;skk=k;const q=skC.g.createLinearGradient(0,0,0,512);DU_.forEach(([p,a,b])=>q.addColorStop(p,'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString()));skC.g.fillStyle=q;skC.g.fillRect(0,0,16,512);skC.t.needsUpdate=true};
const SUN=ball(6.5,new T.MeshBasicMaterial({color:'#fff0c8',fog:false,toneMapped:false}),0,0,0,W1);SUN.castShadow=false;const SG=glow('#ff9a50',80,.8);
const CLD=[[-18,21,EZ+80,3.4],[18,27,EZ+90,4],[-2,31,EZ+95,3],[-20,20,-70,3.4],[22,25,-80,4]].map(a=>cloud(...a));
const DSTT=[];for(let u=s2+.1;u<XC;u+=.16)DSTT.push([u,0,.1,zD(u)-.2,9,1.3,1.5,0]);const DST=burst(DSTT.concat([[XC,0,.1,ZS+.5,26,2.2,2.0,0],[DROP,0,.05,ZS,18,2.2,1.8,0]],HP.map(h=>[h+.32,0,.05,zR(h+.32),14,1.7,1.8,0])),std('#e8b088',1),.05),drp=dropper([[XC+.05,0,.8,ZS-.3,20,0]]);
const STR=new T.Mesh(new T.PlaneGeometry(1,1),BLK_);STR.rotation.x=-PIx/2;S.add(STR);const FLP=new T.PointLight('#ffd0a0',6,9,1.4);S.add(FLP);
const NO_=t=>t<13.35?0:sm((t-13.35)/4.4);
scene=t=>{const e=a=>t-a,D2=t>=OT,GO=t>=DROP,k=NO_(t),B=man.B;JG.value.set(0,0,0);W1.visible=!D2;man.g.visible=true;SLB.visible=t>=q4;man.heat(t<s2?lp(.05,.25,t/s2):t<XC?lp(.3,.95,sm(e(s2)/4)):t<q3?.95:t<DROP?lp(.95,.18,sm(e(q3+.2)/5.2)):t<OT?lp(.18,0,sm(e(DROP)/3)):0);
let P={x:0,y:0,z:0},o=null,up=0,a=.06,b=t<s2?1.30:1.75,sync=0;const el=lp(.30,1.42,k);STR.visible=false;let eye=t<2.05?0:1;unflat();
if(t<s1){const z=zM(t);o=walk(man,t,0,z,0,1.5*t);P.z=z;walk(F,t+.42,0,z,0,1.5*(t+.42))}
else if(t<s2){// he lifts a hand; the shadow already has
const z=lp(4.58,4.93,sm(e(s1)/.4)),h1=sm(e(s1+.62)/.28)*(1-sm(e(s1+1.15)/.2)),h0=sm(e(s1+.12)/.28),wv=u=>.10*Math.sin(u*15);o=stand(man,t,0,z,0,{hn:.35*sm(e(s1+.3)/.3),lean:.10});armG(man,'L',o,[.10,.35,.95]);armG(man,'R',o,[lp(.10,.26,h1),lp(-.35,-.42,h1)+wv(t)*h1,lp(.95,1.72,h1)]);P.z=z;const g=sm(e(s1+.9)/.3),q=stand(F,t,0,z,0,{hy:0,hn:-.1});armG(F,'L',q,[lp(.10,.2,g),lp(.35,.50,g),lp(.95,1.75,g)+.06*Math.sin(t*20)*g]);armG(F,'R',q,[lp(.10,.26,h0),lp(-.35,-.42,h0)+wv(t+.5)*h0,lp(.95,1.72,h0)])}
else if(t<XC){// dragged by the feet
const z=zD(t),f=sm(e(s2)/.30),y=lp(.95,.24,ei(f))+.05*Math.abs(Math.sin(t*13))*f,sw=.16*Math.sin(t*5.3)*f;hipP(t,{x:sw*.5,y,z:z-.35*f,p:lp(-.05,-1.40,f),ry:.25*Math.sin(t*4.1)*f,r:.18*Math.sin(t*6.1)*f,l:.30*f,hn:.45*f});legP(-.18-.12*Math.sin(t*12),.25+.15*Math.sin(t*12),-.05+.12*Math.sin(t*12),.22,.12);const c=hw('chest');['L','R'].forEach((q,i)=>{const s=i?-1:1;manIK(q,V3(c.x+s*(.42+.12*Math.sin(t*11+i*2)),c.y+.10+.28*Math.abs(Math.sin(t*8+i*1.6)),c.z-.42*f+.1),V3(s,.3,-.3))});P={x:sw*.5,y:0,z};run(F,t,sw,z+.62,0);b=1.35;a=.10+.2*Math.sin(t*3)*f}
else if(t<q3){// tug of war at the edge
const u=e(XC),r=sm((u-.10)/.55),pl=.5+.5*Math.sin(t*4.2),sl=t>=q2?.10*sm(e(q2+.3)/.25)+.09*sm(e(q2+1.2)/.2):0,z=ZS-.12+sl,ge=sm(u/.45);o={t,x:0,y:0,z:z-.20-.07*pl,ry:0,hip:lp(.40,.80-.03*pl,ge),lean:lp(.3,-.20-.08*pl,ge),hn:.30,hy:.1*Math.sin(t*9),ws:0};o.feet=[lc({x:0,y:0,z,ry:0},.30,.16,.115),lc({x:0,y:0,z,ry:0},.10,-.17,.115)];body(man,MS,o);P={x:0,y:0,z};
const q=stand(F,t,0,ZS+.70+sl*.6+.06*pl*r,PIx,{hip:.86,lean:-.20-.08*pl,hn:.25,hy:.12*Math.sin(t*7),feet_:B_=>[lc(B_,.32,.18,.115),lc(B_,.05,-.18,.115)]});const m=V3(0,1.22+.03*Math.sin(t*11),ZS+.17+sl*.7);manIK('L',V3(.10,m.y,m.z),V3(1,-.6,0),ge);manIK('R',V3(-.10,m.y-.05,m.z),V3(-1,-.6,0),ge);ik(F,'L',V3(-.10,m.y+.03,m.z+.05),V3(-1,-.6,0),1);ik(F,'R',V3(.10,m.y-.02,m.z+.05),V3(1,-.6,0),1);up=r;a=0;b=-.6;STR.visible=true;STR.position.set(0,.022,ZS+.6);STR.scale.set(.34,1.15,1)}
else if(t<DROP){// he stops pulling, and waits
const lg_=sm(e(q3+.15)/.35),fo=sm(e(q3+.75)/.45)*(1-sm(e(q5+.55)/.4)),dn=sm(e(q5+.15)/.4)*(1-sm(e(19.55)/.3)),wu=sm(e(19.6)/.35),z=lp(ZS+.07,ZS,lg_);o=stand(man,t,0,z,0,{hip:lp(.80,.957,lg_)-.07*wu,lean:lp(-.34,.03,lg_)+.22*wu,hn:.42*dn-.08*fo,hr:0,feet_:B_=>[lc(B_,lp(.30,.05,lg_)+.12*wu,.13,.115),lc(B_,lp(.10,-.05,lg_)-.22*wu,-.13,.115)]});const L0=lp(.62,.10,lg_);armG(man,'L',o,[lp(L0,.27,fo),lp(.36,-.10,fo),lp(.95,1.16,fo)+.2*(1-lg_)],lp(.5,1.1,fo));armG(man,'R',o,[lp(L0,.30,fo),lp(-.36,.12,fo),lp(.95,1.10,fo)+.2*(1-lg_)],lp(.5,1.1,fo));P={x:0,y:0,z};
const fall=sm(e(q3+.1)/.18)*(1-sm(e(q3+.55)/.3)),tn=t*9,sink=sm(e(q4-.05)/.7),fus=1-sm(e(17.6)/1.2);const q=stand(F,t,.10*Math.sin(tn*.7)*(1-sink)*(1-fall),lp(ZS+.98,ZS,sink),lp(PIx,0,sink>.5?1:0),{hip:.94-.10*Math.abs(Math.sin(tn))*fus,lean:.10-.5*fall+.15*Math.sin(tn*.5)*fus,hy:.3*Math.sin(tn*.8)*fus,hn:-.05,tw:.35*Math.sin(tn*.5)*fus});const w1=Math.sin(tn),w2=Math.sin(tn+1.8);armG(F,'L',q,[.30+.12*w2,.40,lp(1.05,1.40,fus)+.40*w1*fus]);armG(F,'R',q,[.30+.12*w1,-.40,lp(1.05,1.40,fus)+.40*w2*fus]);up=1-sink;a=lp(0,.10,k);b=lp(2.4,.16,sm(e(q4+.2)/3.6))*sink+(1-sink)*-.6;STR.visible=sink<.98;STR.position.set(0,.022,ZS+.5);STR.scale.set(.34*(1-sink)+.001,1,1)}
else if(t<GAP){const z=zR(t),y=hop(t);dash(t,0,y,z,0);P={x:0,y,z};sync=1}
else if(t<OT){const u=e(GAP)/(OT-GAP),z=ZG+3.6*u,y=1.75*Math.sin(u*PIx/2);leapP(t,0,y,z,0,lp(.05,.62,u),1);P={x:0,y,z};sync=1}
else{P=FIN_.man(t);sync=2}
if(sync){copyP();a=sync==2?.10:.12;b=sync==2?.55:.35;const gp=sync==1&&(P.z>EZ-.1&&HP.some((h,i)=>Math.abs(P.z+.4*P.y-zR(h))<(i?.70:.85))||t>GAP);F.g.visible=!gp}else F.g.visible=true;
const y0=sync==2?HY+.035:.022;flat_(a,b,F.g.position.z+ (sync==2?0:0),up,sync==2?y0:.022);if(sync==2){const m=SHG.matrix.elements;m[12]=-a*HY;m[14]=-b*HY;SHG.updateMatrixWorld(true);if(t<LND)F.g.visible=P.y<1.6}
{const bl=(Math.sin(t*1.9)>.97)?.1:1;eye=sync?(sync==2?1:.0):eye*(t<2.4?sm(e(2.05)/.2):1);EY.forEach(q=>q.scale.set(1,Math.max(.01,1.35*eye*bl),1));EY.forEach(q=>q.visible=eye>.02)}
// light
skP(D2?1:k);if(!D2){S.background=skC.t;const hz=new T.Color('#e8875a').lerp(new T.Color('#e8dcc4'),k);S.fog.color.copy(hz);S.fog.near=lp(26,34,k);S.fog.far=lp(120,170,k);const c=new T.Color('#ff9a55').lerp(new T.Color('#fff4dc'),k);lights({hi:lp(.72,1.05,k),hc:'#'+new T.Color('#d8a0d8').lerp(new T.Color('#eaf4ff'),k).getHexString(),hg:'#8a5040',env:lp(.45,.7,k),kc:'#'+c.getHexString(),ki:lp(2.9,3.2,k),kp:[P.x+lp(2.2,2.5,k),lp(3.6,11,k),P.z-lp(9,2.2,k)],kt:[P.x,.6,P.z]});FLP.color.set(k>.5?'#fff0dc':'#ffc8a0');FLP.position.set(P.x+(t>=XC&&t<q3?1.7:1.2),1.9,P.z+(t>=XC&&t<q3?.4:1.9));FLP.intensity=7}else FLP.intensity=0;
SUN.visible=SG.visible=!D2;const R_=130;SUN.position.set(10-6*k,R_*Math.sin(el)*lp(.55,1,k),P.z-R_*Math.cos(el));SG.position.copy(SUN.position).multiplyScalar(1).add(V3(0,0,3));SG.material.color.set(k>.5?'#fff0c0':'#ff9a50');CLD.forEach(c=>c.visible=!D2);
MST.forEach(s=>{const h=1-sm((t-15.4)/3);s.visible=!D2&&h>.02;s.position.set(s.p[0]+Math.sin(t*.4+s.p[3]*7),s.p[1],s.p[2]);s.material.opacity=.13*h});
DST(D2?-9:t);drp(D2||GO?-9:t);FIN_.draw(t);if(D2&&t>=G2){/* his own small shadow keeps him company */}
jolt(t,s2,.16,8);jolt(t,XC,.28,7);[q2+.35,q2+1.25].forEach(u=>jolt(t,u,.08,10));jolt(t,DROP,.22,7);HP.forEach(u=>jolt(t,u+.32,.08,9));if(t>s2&&t<XC)jolt(t,Math.floor((t-s2)/.28)*.28+s2,.05,9);fl(t,DROP,.45);lg.visible=lg2.visible=false;shot(t,P,o)};
const shot=(t,P,o)=>{let p,q,f=56;const z=P.z;
if(t<s1){const k=W_(t,0,s1);p=[lp(1.4,1.0,k),lp(3.7,3.4,k),z+lp(6.6,6.2,k)];q=[0,.42,z+1.0];f=50}
else if(t<s2){const k=sm(W_(t,s1,s2));p=[lp(1.0,.7,k),lp(4.3,4.0,k),z+lp(5.9,5.6,k)];q=[0,.35,z+1.25];f=lp(50,47,k)}
else if(t<s3){const k=W_(t,s2,s3);p=[lp(2.2,1.9,k),lp(2.7,2.4,k),z+lp(5.6,5.0,k)];q=[0,.30,z+.9];f=56}
else if(t<s4){const k=W_(t,s3,s4);p=[lp(-2.9,-2.3,k),lp(3.0,2.8,k),z+lp(6.4,6.0,k)];q=[-.05,.1,z+1.0];f=54}
else if(t<XC){const k=W_(t,s4,XC);p=[lp(.8,.6,k),lp(2.4,2.1,k),z-lp(3.6,3.0,k)];q=[0,.1,z+lp(4.5,3.2,k)];f=lp(62,68,k)}
else if(t<q2){const k=sm(W_(t,XC,q2));p=[lp(4.1,3.6,k),lp(1.25,1.4,k),ZS+lp(.1,.35,k)];q=[0,lp(.85,.95,k),ZS+.22];f=lp(58,56,k)}
else if(t<q3){const k=sm(W_(t,q2,q3));p=[lp(1.05,.85,k),lp(1.75,1.65,k),ZS+lp(2.35,2.1,k)];q=[-.02,1.05,ZS-.1];f=lp(60,56,k)}
else if(t<q4){const k=sm(W_(t,q3,q4));p=[lp(3.2,2.9,k),lp(1.3,1.45,k),ZS+lp(1.9,2.3,k)];q=[0,.98,ZS+.35];f=lp(58,56,k)}
else if(t<q5){const k=sm(W_(t,q4,q5));p=[lp(1.5,1.1,k),lp(3.1,2.5,k),ZS+lp(4.7,3.9,k)];q=[0,lp(.45,.80,k),ZS+lp(.9,.25,k)];f=lp(56,50,k)}
else if(t<q6){const k=sm(W_(t,q5,q6));p=[lp(.75,.55,k),lp(2.05,1.75,k),ZS+lp(1.5,1.25,k)];q=[.02,lp(.25,.10,k),ZS+.15];f=lp(50,44,k)}
else if(t<DROP){const k=sm(W_(t,q6,DROP));p=[lp(-1.5,-1.1,k),lp(.55,.75,k),ZS+lp(2.7,3.1,k)];q=[0,lp(1.0,1.1,k),ZS-.1];f=lp(58,54,k)}
else if(t<d1){const k=W_(t,DROP,d1);p=[lp(3.6,3.0,k),lp(1.5,1.9,k),z+lp(2.6,1.6,k)];q=[-.1,.75+.4*P.y,z+.1];f=64}
else if(t<d2){const k=W_(t,d1,d2);p=[lp(.9,.4,k),lp(2.3,2.6,k),z-lp(4.0,4.6,k)];q=[0,lp(.9,1.1,k),z+3.4];f=64}
else if(t<d3){const k=W_(t,d2,d3);p=[lp(1.2,.7,k),lp(1.7,1.6,k),z+lp(3.7,4.0,k)];q=[0,.95+.4*P.y,z-.4];f=60}
else if(t<GAP){const k=W_(t,d3,GAP);p=[lp(-3.3,-2.9,k),lp(1.6,1.3,k),z+lp(1.9,2.4,k)];q=[.1,.85+.4*P.y,z];f=62}
else if(t<OT){const k=W_(t,GAP,OT);p=[lp(-3.4,-3.0,k),lp(.9,1.2,k),ZG+lp(2.0,2.8,k)];q=[0,P.y+.9,z];f=60}
else return FIN_.shot(t,P);look(p,q,f)};
tell(2.4,5.4,[9.7,.95],[['THE SHADOW IS','EVERY BAD IMPULSE','r'],['FIGHT IT','AND IT PULLS HARDER','r'],['STAND STILL','IT GETS SMALL','g']]);
}
}
