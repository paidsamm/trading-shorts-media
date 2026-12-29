// @suits
indoor();S.background=new T.Color('#090c18');
{const f=new T.Mesh(new T.PlaneGeometry(30,24),pbr('wood',9,7,{color:'#6b4a42',ns:.9}));f.rotation.x=-PIx/2;f.receiveShadow=true;S.add(f);const w=pbr('snow',8,3,{color:'#3a4266',ns:.9});const a=new T.Mesh(new T.PlaneGeometry(30,9),w);a.position.set(0,4.5,8);a.rotation.y=PIx;S.add(a);[-1,1].forEach(s=>{const b=new T.Mesh(new T.PlaneGeometry(24,9),w);b.position.set(s*6,4.5,0);b.rotation.y=-s*PIx/2;b.receiveShadow=true;S.add(b)})}
// window wall with a city behind the boss
{const c=ctex(1024,640),g=c.g,r=rnd(8),q=g.createLinearGradient(0,0,0,640);q.addColorStop(0,'#0b1030');q.addColorStop(1,'#3a3a78');g.fillStyle=q;g.fillRect(0,0,1024,640);for(let i=0;i<26;i++){const x=r()*1024,w=40+r()*70,h=160+r()*360;g.fillStyle=`rgb(${12+r()*14|0},${16+r()*16|0},${40+r()*24|0})`;g.fillRect(x,640-h,w,h);for(let a=0;a<w-10;a+=12)for(let b=0;b<h-10;b+=16)if(r()>.58){g.fillStyle=`rgba(255,${190+r()*50|0},${110+r()*70|0},${.4+.6*r()})`;g.fillRect(x+6+a,640-h+8+b,6,8)}}c.t.colorSpace=T.SRGBColorSpace;c.t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(13,8.1),new T.MeshBasicMaterial({map:c.t,fog:false}));m.position.set(0,3.6,-6.4);S.add(m);const fr=met('#2b314c');[-6,-3.6,-1.2,1.2,3.6,6].forEach(x=>box(.12,7,.16,fr,x,3.5,-5.0,S,.02));[.35,3.7,6.6].forEach(y=>box(13,.12,.16,fr,0,y,-5.0,S,.02))}
// desk
const DY=.98,wdD=pbr('wood',3,1.2,{color:'#8b5748'});box(3.1,.1,1.35,wdD,0,DY-.05,-.55,S,.03);box(2.8,.86,.08,wdD,0,.46,-.05,S,.02);[-1.3,1.3].forEach(x=>box(.42,.88,1.15,wdD,x,.45,-.6,S,.03));
{const bx=1.18,bz=-.75,b=met('#c9a24a');cyl(.11,.13,.035,b,bx,DY+.02,bz,S,24);cyl(.014,.014,.44,b,bx,DY+.23,bz,S,8);const s=new T.Mesh(new T.ConeGeometry(.19,.18,28,1,true),new T.MeshStandardMaterial({color:'#2f7a56',emissive:'#1f6a46',emissiveIntensity:.6,side:T.DoubleSide}));s.position.set(bx,DY+.50,bz);S.add(s);const g=glow('#ffce8a',1.5,.55);g.position.set(bx,DY+.42,bz)}
const dk=new T.PointLight('#ffd09a',11,7,1.5);dk.position.set(1.05,DY+.5,-.5);S.add(dk);const tp=new T.SpotLight('#ffe0b8',95,9,.8,.7,1.3);tp.position.set(.3,5.2,1.0);tp.target.position.set(0,.9,-.3);tp.castShadow=true;tp.shadow.mapSize.set(1024,1024);tp.shadow.bias=-.0005;S.add(tp,tp.target);const rimL=new T.PointLight('#7f93ff',22,9,1.5);rimL.position.set(-2.6,3.0,-3.2);S.add(rimL);const frt=new T.PointLight('#a9b6ff',12,8,1.5);frt.position.set(-2.4,2.6,3.0);S.add(frt);
// name plate
const nP=plate(.62,.15,[['THE BOSS','#ffb347',1]],'#12141f',S,420);nP.position.set(-.95,DY+.09,.06);nP.rotation.x=-.18;box(.66,.18,.03,met('#c9a24a'),-.95,DY+.085,.035,S,.01);
// folders that slam
const FT=[.42,8.35,8.75,9.15,9.55],fdr=FT.map((_,i)=>{const g=grp(),m=new T.MeshStandardMaterial({color:['#d8b06a','#c99a52','#e0bd7c','#cfa35c','#d8b06a'][i],roughness:.8});box(.52,.028,.68,m,0,0,0,g,.008);box(.14,.03,.06,m,.12,0,-.36,g,.006);const p=box(.47,.012,.62,new T.MeshStandardMaterial({color:'#f4efe2'}),.012,.004,.01,g,.003);const c=ctex(400,520),l=new T.Mesh(new T.PlaneGeometry(.34,.17),new T.MeshStandardMaterial({map:c.t,roughness:.8}));c.g.fillStyle='#f8f4e8';c.g.fillRect(0,0,400,520);c.g.fillStyle='#b3182c';c.g.font='900 120px Montserrat';c.g.textAlign='center';c.g.textBaseline='middle';c.g.fillText(['RULE 1','MON','TUE','WED','FRI'][i],200,260,380);c.t.colorSpace=T.SRGBColorSpace;c.t.needsUpdate=true;l.rotation.x=-PIx/2;l.position.y=.016;g.add(l);return g});
// the write up
const wc=ctex(620,800),wp=new T.Mesh(new T.PlaneGeometry(.50,.645),new T.MeshStandardMaterial({map:wc.t,roughness:.9,emissive:'#fff',emissiveMap:wc.t,emissiveIntensity:.22}));wp.rotation.x=-PIx/2;wp.position.set(0,DY+.012,-.32);S.add(wp);let wl_=-1;const wr_=n=>{if(n==wl_)return;wl_=n;const g=wc.g;g.fillStyle='#f6f1e4';g.fillRect(0,0,620,800);g.fillStyle='#1b2136';g.textAlign='center';g.font='900 64px Montserrat';g.fillText('WARNING',310,96);g.fillRect(50,126,520,5);g.textAlign='left';['Down $300?','You are done','for the day.'].forEach((s,i)=>{const k=cl(n/12-i);if(k<=0)return;g.fillStyle='#b3182c';g.font='800 66px Montserrat';g.fillText(s.slice(0,Math.ceil(s.length*k)),50,270+i*104,540)});const k=cl(n/12-3.2);g.strokeStyle='#1b2136';g.lineWidth=5;g.beginPath();g.moveTo(50,700);g.lineTo(570,700);g.stroke();if(k>0){g.beginPath();for(let i=0;i<=60*k;i++){const x=80+i*7,y=665+26*Math.sin(i*.7)*Math.cos(i*.23);i?g.lineTo(x,y):g.moveTo(x,y)}g.lineWidth=7;g.stroke()}wc.t.colorSpace=T.SRGBColorSpace;wc.t.needsUpdate=true};wr_(0);
// screen on the wall for the day after
const cr=crowd(1,[{aL:.55,aR:.55,eB:.35},{aL:.2,aR:.2,eB:.1},{aL:2.0,aR:2.0,eB:1.25}]);
// the face under the mask
const m2=hero(LK.C);m2.g.scale.setScalar(1.12);m2.g.traverse(o=>{if(o.isMesh||o.isInstancedMesh){let p=o.parent,h=false;while(p){if(p===m2.B.head)h=true;p=p.parent}o.userData.hd=(h&&o.isInstancedMesh)||o===m2.m.hood||o===m2.m.hoodup}});
R.localClippingEnabled=true;const CLP=new T.Plane(new T.Vector3(0,1,0),-1.87);[m2.m.hood,m2.m.hoodup].forEach(o=>{if(!o)return;const f=m=>{const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.clippingPlanes=[CLP];return c};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)});const mask=new T.Mesh(hd,hM);mask.scale.setScalar(HB);mask.castShadow=true;S.add(mask);const gl2=glow('#ffd9a0',1.6,0);
// chair for him
{const c=pbr('cloth',1,1,{color:'#7a1f30'}),st=met('#5a6488');box(.62,.1,.58,c,0,.56,1.62,S,.04);box(.62,.72,.1,c,0,1.02,1.95,S,.05);[[-.26,1.38],[.26,1.38],[-.26,1.88],[.26,1.88]].forEach(([x,z])=>cyl(.022,.022,.54,st,x,.27,z,S,8))}
const drop=dropper([[8.8,0,.9,1.5,8,0],[10.4,0,1,1.4,10,0]]);
TX=[[-.9,2.1,'“You broke the rule.|[Again.]”'],[2.4,4.1,'“The market|was [weird.]”'],[4.4,6.0,'“You broke it|on [Tuesday.]”'],[6.3,7.9,'“I was [tired.]”'],[8.2,10.0,'“You broke it|[four times.]”'],[10.3,11.9,'“Then [fire me.]”'],[12.3,13.9,'The boss|[stood up.]'],[14.2,16.0,'And took off|the [mask.]'],[16.6,18.4,'It was [him.]'],[18.8,20.9,'You’re the trader.|[You’re the boss too.]'],[21.3,23.1,'So he wrote|[himself up.]'],[23.4,25.6,'Down $300?|[Go home.]'],[26.0,27.9,'Next day. Down $300.|[He went home.]'],[28.3,30.2,'“[Good work,]”|said the boss.'],[30.6,32.2,'Would you|[hire you?]'],[32.5,34.6,'Send this to the one who|[needs a boss.]']];OF=34.8;
scene=t=>{const e=a=>t-a;night(0,14,40);indoor();S.background=new T.Color('#090c18');S.fog.color.set('#0c1020');hemi.intensity=.36;S.environmentIntensity=.42;key.intensity=.12;key.position.set(-3,9,6);key.target.position.set(0,0,0);
const upM=t>=10.2&&t<26,late=t>=26,alone=t>=21.1&&t<26;let x=0,y=0,z=1.52,ry=PIx,o={},sit=1,hurt=t<2.3?.35:t<12?lp(.35,.95,cl(e(2.3)/8.5)):t<18.7?.95:lp(.95,.12,sm(e(18.7)/9));
if(t<10.2){const talk=(t>2.4&&t<4.2)||(t>6.3&&t<7.9);o={lift:.45,liftR:.45,bend:.9,bendR:.9,nod:-.12,lean:t<1.2?-.35*Math.exp(-e(.42)*2)*(t>.42?1:0):.04,turn:t>2.4&&t<4.2?.45*Math.sin(t*3):t>6.3&&t<7.9?-.5:0};if(talk){o.lift=.75+.25*Math.sin(t*6);o.liftR=.75-.25*Math.sin(t*5);o.bend=.8;o.bendR=.8}if(t>8.2)o.nod=-.05-.0,o.lean=-.12*cl(e(8.3)/1.2)}
else if(t<21.1){const u=sm(e(10.2)/.5);sit=1-u;z=lp(1.52,1.18,u);o={lean:.22*u,lift:lp(.45,.62,u),liftR:lp(.45,.62,u),bend:lp(.9,.1,u),bendR:lp(.9,.1,u),nod:-.14,crouch:.6*Math.sin(PIx*u)};if(t>14.4){const s=sm(e(16.0)/.6);z=lp(1.18,1.42,s);o.lean=lp(.22,-.12,s);o.lift=lp(.62,.3,s);o.liftR=lp(.62,.3,s);o.bal=.35*s*(1-sm(e(18.6)/.8))}}
else if(t<26){x=0;z=-1.62;ry=0;sit=0;o={lean:.42,nod:.42,lift:.75,bend:.75,liftR:.8,bendR:.8,crouch:.1};if(t>25.2)o.nod=.42-.5*sm(e(25.2)/.5)}
else if(t<28.1){sit=0;const w=e(26);x=-.6+0*w;z=1.3+1.5*w;ry=0;o={ph:w*7.6,am:.68}}
else if(t<30.4){sit=0;x=0;z=1.55;ry=PIx;o={nod:.0+.28*Math.max(0,Math.sin(e(28.9)*5))*(t>28.9&&t<30?1:0)}}
else{sit=0;x=.95;z=1.75;ry=lp(PIx,.1,sm(e(30.4)/.7));o={nod:.02}}
y=sit>0?-.40*sit:0;act(t,x,y,z,ry,{...o,hurt});const B=man.B;['L','R'].forEach((q,i)=>{if(sit>0){B['hp'+q].rotation.x=lp(B['hp'+q].rotation.x,-1.36,sit);B['hp'+q].rotation.z=(i?-1:1)*.12*sit;B['kn'+q].rotation.x=lp(B['kn'+q].rotation.x,1.38,sit)}else B['hp'+q].rotation.z=0});
if(alone){const w=t<25.1;ik(man,'R',V3(.08+.10*Math.sin(t*7)+(w?.02*Math.sin(t*29):0),DY+.10,-.52+.22*cl(e(21.4)/3.4)),V3(-1,-.4,-.6));ik(man,'L',V3(.36,DY+.07,-.62),V3(1,-.4,-.6))}
// boss
const BZ=-1.75,bs=!alone&&t<16.38,stU=sm(e(12.2)/.9),bow=t<12.2?.72:0,by=t<12.2?-.30*(1-stU):-.30*(1-stU)*(t<12.2?1:0)-(t<13.1?.30*(1-stU):0),mk=t<14.3?0:sm(e(14.45)/1.15),gone=t>=16.4,sl=FT.some(q=>t>q-.28&&t<q+.18)&&t<11;
if(bs){const Yb=t<13.1?-.30*(1-stU):0,ln=t<12.2?.16+(sl?.12:0):.10*(1-sm(e(16.2)/.6));cr.set(0,{x:0,y:Yb,z:BZ,ry:0,s:1,p:mk>0&&!gone?2:sl?0:t<12.2?0:1,rx:ln,hp:.05});}else cr.hide(0);cr.done();
const un=t>=14.3;cr.head(!un&&!alone);mask.visible=un&&!alone&&t<17.4;if(un){const up=mk,dn=sm(e(16.3)/.6),a=.10;mask.position.set(lp(0,.28,sm(up*1.2-.2)),lp(2.0,2.42,up)-1.15*dn,lp(BZ+.22,BZ+.45,up)+.5*dn);mask.rotation.set(.05-.55*up+.5*dn,.35*sm(up*1.4-.4),-.25*up);['L','R'].forEach(()=>0)}
const face=un&&!alone;m2.g.visible=face;if(face){CLP.constant=t<16.38?-1.87:20;m2.g.position.set(0,t<16.38?.06:0,BZ+.0);m2.g.rotation.set(.0,0,0);m2.pose({t,nod:t<18.7?-.06:0,lift:.5,liftR:.5,bend:.12,bendR:.12,lean:.10,bal:.12});m2.g.traverse(o=>{if(o.isMesh||o.isInstancedMesh)o.visible=t<16.38?!!o.userData.hd:true});if(t>=16.38&&m2.coat)m2.coat(true);m2.heat(t<20?.35:.12)}gl2.position.set(0,2.0,BZ-.4);gl2.material.opacity=.4*e01(t,15.6,18.4,.4,.6);
// folders
fdr.forEach((f,i)=>{const q=FT[i],u=t-q,ok=t<10.9||(t>=10.9&&t<21.0);f.visible=u>-.22&&ok;const h=u<0?lp(1.0,0,sm((u+.22)/.22)**2):.03*Math.exp(-u*9)*Math.abs(Math.sin(u*22));f.position.set([0,-.52,-.18,.22,.62][i]*1.0,DY+.02+(i?.034:0)+h,[-.30,-.42,-.30,-.46,-.32][i]);f.rotation.set(u<0?-.5*h:0,[.05,.25,-.12,.18,-.3][i],0)});wp.visible=t>=21.0;wr_(t<21.2?0:Math.min(54,Math.floor(e(21.5)*13.5)));
FT.forEach((q,i)=>jolt(t,q,i?.22:.4,8));jolt(t,10.45,.15,8);drop(t);
if(t<2.3)look([.85-.05*t,1.72,1.02],[-.08,1.42,-1.5],60);
else if(t<4.3)look([.85,1.7,-1.15],[-.02,1.45,1.6],50);
else if(t<6.15)look([-.75,1.62,1.35],[.02,1.75,-1.8],52);
else if(t<8.1)look([-.8,1.62,-1.0],[0,1.45,1.6],48);
else if(t<10.2)look([1.2,2.3,1.1],[0,1.42,-.95],58);
else if(t<12.1)look([-.95,1.35,-1.35],[.02,1.72,1.2],54);
else if(t<14.1)look([.75,1.25,1.05],[0,1.85,-1.75],54);
else if(t<16.4)look([-.35+.1*e(14.1),1.72,.55-.12*e(14.1)],[.05,2.12,-1.75],50);
else if(t<18.6)look([.05,1.95,.35-.12*e(16.4)],[0,2.13,-1.75],42);
else if(t<21.05)look([2.3,1.95,4.0],[-.25,1.72,.1],60);
else if(t<23.3)look([.95,1.75,.75],[0,1.6,-1.6],52);
else if(t<25.9)look([.02,1.95,.02],[0,DY,-.46],48);
else if(t<28.15)look([-1.5,1.55,5.6],[-.35,1.65,.4],54);
else if(t<30.4)look([.95,1.85,2.75],[-.08,1.85,-1.7],52);
else{const k=sm(e(30.4)/3);look([1.5-.15*k,1.6,4.3-.4*k],[.72,1.85,1.2],50)}LB=null}
}
