// @suits
indoor();S.background=new T.Color('#0a0e1e');
const flT=pbr('snow',16,8,{color:'#8d96b4',ns:.8}),HXX=5.2,HW=.85;const fl=(x0,x1,z0,z1)=>{const m=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),flT);m.rotation.x=-PIx/2;m.position.set((x0+x1)/2,0,(z0+z1)/2);m.receiveShadow=true;const u=m.geometry.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,(m.position.x+m.geometry.attributes.position.getX(i))/8,(m.position.z-m.geometry.attributes.position.getY(i))/8);S.add(m)};
// floor with a hole for the trapdoor in front of the TRY AGAIN door
fl(-30,HXX-HW,-5,9);fl(HXX+HW,30,-5,9);fl(HXX-HW,HXX+HW,-1.0,9);fl(HXX-HW,HXX+HW,-5,-2.6);{const sh=new T.Mesh(new T.BoxGeometry(HW*2,9,1.6),new T.MeshStandardMaterial({color:'#141a30',roughness:1,side:T.BackSide}));sh.position.set(HXX,-4.52,-1.8);S.add(sh);const g=glow('#ff3b4e',3,.5);g.position.set(HXX,-3.6,-1.8);const l=new T.PointLight('#ff2a3c',30,8,1.5);l.position.set(HXX,-2,-1.8);S.add(l)}
const flap=[-1,1].map(s=>{const g=grp();g.position.set(HXX+s*HW,-.03,-1.8);const m=box(HW,.06,1.58,met('#7c86a8',1,1),-s*HW/2,0,0,g,.01);const m2=box(HW*.98,.012,.1,new T.MeshStandardMaterial({color:'#ffb347',emissive:'#a35a10',emissiveIntensity:.4}),-s*HW/2,.035,.68,g,.004);g.s=s;return g});
const wl=pbr('snow',12,3,{color:'#4c587f',ns:1.1});{const w=new T.Mesh(new T.PlaneGeometry(60,9),wl);w.position.set(0,4.5,-4.6);w.receiveShadow=true;S.add(w)}[-15,-10,-5,0,11,16].forEach(x=>box(.4,7,.4,met('#5d688e',1,3,{metalness:.4}),x,3.5,-4.45,S,.04));
[-12,-7,-2,3,8,13].forEach(x=>{const b=box(2.2,.07,.35,new T.MeshBasicMaterial({color:new T.Color('#dbe6ff').multiplyScalar(1.6),fog:false}),x,5.6,-1.2,S,.02);b.castShadow=false;const g=glow('#a9c0ff',3.2,.3);g.position.set(x,5.55,-1.2)});const LL=[-9,-2,5,12].map(x=>{const l=new T.PointLight('#c3d2ff',34,13,1.5);l.position.set(x,5.1,.2);S.add(l);return l});
// booth
const bx=grp();bx.position.set(1.5,0,-2.9);const bm=met('#39436a',2,1,{metalness:.35});box(2.6,1.05,1.3,bm,0,.52,0,bx,.04);box(2.6,.09,1.6,met('#aab4d4'),0,1.1,.06,bx,.03);box(.16,2.0,1.2,bm,-1.25,2.05,-.05,bx,.03);box(.16,2.0,1.2,bm,1.25,2.05,-.05,bx,.03);box(2.8,.5,1.5,bm,0,3.2,0,bx,.05);const sg=sign(2.9,1.0,[['RESET','#fff',.9],['$150','#ffb347',1.3]],'#1a1226','#ffb347',.12);sg.position.set(1.5,3.95,-2.2);{const l=new T.PointLight('#ffcf90',14,5,1.6);l.position.set(1.5,2.7,-2.6);S.add(l)}
// door
{const d=box(1.35,2.5,.06,new T.MeshBasicMaterial({color:new T.Color('#b9ffd9').multiplyScalar(1.15),fog:false}),HXX,1.25,-4.5,S,.01);d.castShadow=false;const f=met('#8b95b8');box(.14,2.7,.2,f,HXX-.75,1.35,-4.48);box(.14,2.7,.2,f,HXX+.75,1.35,-4.48);box(1.7,.14,.22,f,HXX,2.72,-4.48);const g=glow('#6dffb0',4,.4);g.position.set(HXX,1.4,-4.2);const l=new T.PointLight('#6dffb0',18,8,1.5);l.position.set(HXX,1.7,-3.6);S.add(l);const s2=sign(1.9,.62,[['TRY AGAIN','#3dff9e',1]],'#0c1a16','#5cf0b0',.1);s2.position.set(HXX,3.3,-4.35)}
// chute over the back of the line
const CX=-8.2;{const t=new T.Mesh(new T.CylinderGeometry(.62,.62,3.4,28,1,true),met('#9aa4c6',2,2,{side:T.DoubleSide}));t.position.set(CX,6.0,0);t.castShadow=true;S.add(t);const r1=new T.Mesh(new T.TorusGeometry(.64,.07,10,32),new T.MeshStandardMaterial({color:'#ffb347',emissive:'#a35a10',emissiveIntensity:.5}));r1.rotation.x=PIx/2;r1.position.set(CX,4.3,0);S.add(r1);const s3=sign(2.5,.62,[['BACK OF THE LINE','#fff',1]],'#5a1020','#ff5a6e',.1);s3.position.set(CX+.75,3.25,-4.2)}
// rope posts
for(let i=0;i<9;i++){const x=-7+i*1.05*1.0;cyl(.03,.03,.95,met('#c9a24a'),x,.48,.75,S,10);ball(.05,met('#c9a24a'),x,.98,.75);cyl(.16,.18,.04,met('#c9a24a'),x,.02,.75,S,16);if(i<8){const c=new T.QuadraticBezierCurve3(V3(x,.88,.75),V3(x+.52,.58,.75),V3(x+1.05,.88,.75)),m=new T.Mesh(new T.TubeGeometry(c,14,.026,8),pbr('cloth',1,3,{color:'#b3182c'}));m.castShadow=true;S.add(m)}}
// the desk where he writes it down
const DKX=-3.2,DKZ=4.6;{const w=pbr('wood',1,1,{color:'#c79a80'});box(1.7,.08,.85,w,DKX,.98,DKZ,S,.02);[[-.75,-.34],[.75,-.34],[-.75,.34],[.75,.34]].forEach(([a,b])=>box(.08,.95,.08,w,DKX+a,.48,DKZ+b,S,.01));cyl(.1,.12,.04,met('#c9a24a'),DKX+.62,1.04,DKZ-.2,S,18);cyl(.015,.015,.42,met('#c9a24a'),DKX+.62,1.25,DKZ-.2,S,8);const s=new T.Mesh(new T.ConeGeometry(.17,.17,24,1,true),new T.MeshStandardMaterial({color:'#2f7a56',emissive:'#1f6a46',emissiveIntensity:.6,side:T.DoubleSide}));s.position.set(DKX+.62,1.5,DKZ-.2);S.add(s);const l=new T.PointLight('#ffce8a',9,5,1.5);l.position.set(DKX+.55,1.42,DKZ-.05);S.add(l);const g=glow('#ffce8a',1.3,.6);g.position.set(DKX+.62,1.42,DKZ-.2)}
const pc=ctex(700,900),PP=new T.Mesh(new T.PlaneGeometry(.40,.515),new T.MeshStandardMaterial({map:pc.t,roughness:.9,emissive:'#fff',emissiveMap:pc.t,emissiveIntensity:.25}));PP.rotation.x=-PIx/2;PP.position.set(DKX-.08,1.028,DKZ+.06);S.add(PP);let pL=-1;const paper=n=>{if(n==pL)return;pL=n;const g=pc.g;g.fillStyle='#f4efe2';g.fillRect(0,0,700,900);g.strokeStyle='#b9c3da';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(40,170+i*85);g.lineTo(660,170+i*85);g.stroke()}g.fillStyle='#1b2136';g.font='800 62px Montserrat';g.textAlign='left';g.fillText('What I did:',50,110);['Moved my stop','Moved my stop','Moved my stop','Moved my stop','Moved my stop'].forEach((s,i)=>{const k=cl(n/10-i);if(k<=0)return;g.fillStyle='#b3182c';g.font='700 56px Montserrat';g.fillText(`${i+1}. `+s.slice(0,Math.ceil(s.length*k)),50,235+i*100)});if(n>=60){g.strokeStyle='#d3122c';g.lineWidth=9;g.beginPath();g.ellipse(330,430,300,290,-.03,0,PI2*cl((n-60)/10));g.stroke()}pc.t.colorSpace=T.SRGBColorSpace;pc.t.needsUpdate=true};paper(0);
const N=22,cr=crowd(N,[{},{ph:0},{aL:.9,aR:.9,eB:.7}]),q_=rnd(9),CR=[...Array(N)].map((_,i)=>({r:q_(),k:.96+q_()*.1,p:0}));
const dr=[[.62,CX,0],[8.05,CX,0],[10.55,CX,0]],drop=dropper([[.38,CX,.1,0,8,0],[8.08,CX,.1,0,10,0],[11.3,CX,.1,0,14,0]]),pf=[...Array(10)].map(()=>glow('#dfe8ff',1,0));
TX=[[-.9,2.2,'Back of the line.|[Again.]'],[2.5,4.4,'He paid $150|to [try again.]'],[4.7,6.2,'The door [opened.]'],[6.4,7.7,'So did [the floor.]'],[8.4,10.1,'So he [paid again.]'],[10.4,12.0,'Same door.|[Same drop.]'],[12.3,14.2,'Five resets.|[$750.]'],[14.5,16.5,'Everyone in line|had [been here before.]'],[16.8,18.7,'Nobody asked|[why they fell.]'],[19.0,20.8,'So he [stepped out.]'],[21.1,23.0,'He wrote down|[what he did.]'],[23.3,25.4,'It was the same thing|[every time.]'],[25.7,27.4,'Ten minutes.|It cost [nothing.]'],[27.7,29.7,'This time he|[saw the floor.]'],[30.1,31.8,'And walked [through.]'],[32.1,34.4,'Send this to the one|on his [fifth reset.]']];OF=34.6;
const fallIn=(t,ti)=>{const u=t-(ti-.42);if(t<ti)return{y:4.6-4.6*Math.max(0,u/.42)**2,sit:1,air:1};const v=t-ti;return{y:.12*Math.exp(-v*6)*Math.abs(Math.sin(v*13)),sit:1-sm((v-.75)/.6),air:0}};
scene=t=>{const e=a=>t-a;night(0,18,60);indoor();S.background=new T.Color('#0a0e1e');S.fog.color.set('#10162c');hemi.intensity=.55;S.environmentIntensity=.6;
let x=0,y=0,z=0,ry=PIx/2,o={},sit=0,tf=0,air=0;let hurt=t<2.35?.5:t<6.2?.25:t<14?lp(.35,.95,cl(e(6.2)/6)):lp(.95,.12,sm(e(20)/8));
const FD=(ti)=>{const f=fallIn(t,ti);x=CX;z=0;sit=f.sit;air=f.air;y=f.y-.80*sit*(air?0:1)*1.0;ry=.5;o={lean:-.2*sit,bal:air?1.2:.25,lift:air?2+.8*Math.sin(t*20):-.5*sit,liftR:air?2-.8*Math.sin(t*20):-.5*sit,crouch:Math.sin(PIx*(1-sit))*.9*(air?0:1),nod:.1};if(!air&&sit<.05){o.nod=.35;o.lean=.1}};
if(t<2.35){FD(.36)}
else if(t<4.6){x=1.5;z=-1.55;ry=PIx-.12;const p=e01(t,2.8,4.2,.35,.4);o={liftR:1.35*p,bendR:.25,nod:.1,lean:.1*p}}
else if(t<7.75){const w=cl(e(4.6)/1.55);x=HXX;z=lp(1.2,-1.75,w);ry=PIx;const f=e(6.35);tf=sm(f/.12);if(f>0){y=-4.9*Math.max(0,f-.05)**2;o={bal:1.4,lift:2.6,liftR:2.6,ph:t*16,am:.6,nod:-.4}}else o={ph:t*8.4,am:w<1?.7:.0,nod:-.05,bal:.05}}
else if(t<8.4){FD(8.05)}
else if(t<10.25){x=1.5;z=-1.55;ry=PIx-.12;const p=Math.abs(Math.sin(e(8.4)*4.2));o={liftR:.6+.9*p,bendR:.4,nod:.25,lean:.18};hurt=.6}
else if(t<12.15){const u=e(10.25);if(u<.55){x=HXX;z=-1.8;ry=PIx;tf=1;y=-4.9*u*u;o={bal:1.4,lift:2.6,liftR:2.6,ph:t*16,am:.6,nod:-.4}}else FD(11.28)}
else if(t<14.35){x=CX;z=0;ry=lp(.5,PIx/2-.35,sm(e(12.6)/.8));o={nod:.5,lean:.22,crouch:.12+.05*Math.sin(t*3),lift:.1}}
else if(t<18.85){x=-3.5;z=0;ry=PIx/2-.2;o={nod:lp(.3,-.05,sm(e(14.6)/.6)),turn:-.8*e01(t,15,17)+.6*e01(t,17.2,18.6)}}
else if(t<21.0){const w=cl(e(19.0)/1.7);x=lp(-3.5,-3.2,w);z=lp(0,3.4,sm(w));ry=lp(PIx/2-.2,.05,sm(e(18.85)/.4));o={ph:t*8.2,am:w<1?.75*sm(e(18.95)/.2):0}}
else if(t<27.55){x=DKX-.05;z=DKZ-.72;ry=.0;const wr=t<25.4?1:0;o={nod:.55-.45*sm(e(25.6)/.6),lean:.42-.36*sm(e(25.6)/.6),lift:.75*(1-sm(e(25.6)/.6)),bend:.75,liftR:(.72+.05*Math.sin(t*17)*wr)*(1-sm(e(25.6)/.6)),bendR:.85+.06*Math.sin(t*23)*wr,crouch:.08}}
else if(t<32){const w=e(27.55);x=HXX;ry=PIx;tf=sm(e(28.55)/.15);if(w<1.0){z=lp(1.1,-.72,w/1.0);o={ph:t*8.4,am:.7}}else if(w<1.95){z=-.72;o={nod:.65*e01(t,28.6,29.35,.2,.2),crouch:.55*sm(e(29.1)/.35),lean:.3*sm(e(29.1)/.35),lift:-.5*sm(e(29.1)/.35),liftR:-.5*sm(e(29.1)/.35)}}else{const j=cl((w-1.95)/.62);z=lp(-.72,-2.95,j);y=.85*4*j*(1-j);o=j<1?{lift:1.6,liftR:1.6,bal:.3,ph:1.5,am:1.3,lean:.2}:{ph:t*7.8,am:.6};if(j>=1)z=lp(-2.95,-3.7,cl((w-2.57)/1.2))}}
else{x=HXX+.02;z=-3.55;ry=.12;tf=1;o={nod:.03}}
if(sit>0&&!air)y=Math.max(y,-.80*sit+y*0);act(t,x,y,z,ry,{...o,hurt});const B=man.B;['L','R'].forEach((q,i)=>{if(sit>0){B['hp'+q].rotation.x=lp(B['hp'+q].rotation.x,-1.42,sit);B['hp'+q].rotation.z=(i?-1:1)*.16*sit;B['kn'+q].rotation.x=lp(B['kn'+q].rotation.x,.4+(air?.5*Math.sin(t*19+i*2):0),sit)}else B['hp'+q].rotation.z=0});
flap.forEach(g=>g.rotation.z=-g.s*-1.5*tf*1);paper(t<21.1?0:t<25.45?Math.min(70,Math.floor((t-21.3)*17)):70);
[.36,8.05,11.28].forEach(q=>jolt(t,q,.45,6));jolt(t,6.38,.2,8);drop(t);{const T0=t<5?.36:t<9?8.05:11.28,u=t-T0;pf.forEach((p,i)=>{const a=i/10*PI2;if(u<0||u>1){p.material.opacity=0;return}const r=.4+1.6*(1-Math.exp(-u*3));p.position.set(CX+Math.cos(a)*r,.2+.3*u,Math.sin(a)*r);p.scale.setScalar(.7+1.5*u);p.material.opacity=.32*(1-u)})}
key.position.set(x+4,12,8);key.target.position.set(x,0,0);key.intensity=1.1;
if(t<2.35)look([CX-1.9,1.35,4.1],[CX+.15,1.45,-.2],56);
else if(t<4.6)look([3.4,1.75,.9],[1.45,1.62,-2.2],54);
else if(t<6.3)look([HXX+1.7,1.7,2.9],[HXX-.05,1.6,-2.6],54);
else if(t<7.75)look([HXX+1.0,3.3,1.0],[HXX,-.5,-1.75],58);
else if(t<8.4)look([CX+2.1,1.0,3.6],[CX,1.5,-.2],56);
else if(t<10.25)look([-.4,1.7,.9],[1.6,1.62,-2.1],54);
else if(t<10.82)look([HXX+.7,3.6,.2],[HXX,-1.5,-1.8],58);
else if(t<12.15)look([CX+.6,.85,3.7],[CX,1.6,-.2],58);
else if(t<14.35)look([CX+2.2,1.55,2.5],[CX+.05,1.6,0],50);
else if(t<16.7)look([-.2-.25*e(14.35),1.9,1.7],[-5.6,1.6,-.42],54);
else if(t<18.85)look([-6.3+.2*e(16.7),2.0,2.3],[-1.6,1.5,-.4],52);
else if(t<21.0)look([-1.2,1.6,5.6],[-3.35,1.45,1.0],54);
else if(t<23.2)look([DKX+1.35,1.75,DKZ+2.0],[DKX-.1,1.55,DKZ-.5],52);
else if(t<25.55)look([DKX-.08,1.95,DKZ+.34],[DKX-.08,1.0,DKZ-.045],40);
else if(t<27.55)look([DKX+.9,1.6,DKZ+2.0],[DKX-.05,1.72,DKZ-.6],50);
else if(t<29.75)look([HXX+2.2,2.3,2.2],[HXX-.35,1.35,-1.4],56);
else if(t<32)look([HXX+3.0,1.5,-.3],[HXX+.1,1.65,-2.3],56);
else{const k=sm(e(32)/3);look([HXX-.75+.1*k,1.5,.55-.25*k],[HXX+.05,2.45,-3.6],54)}
// the line
const CP=cam.position,look_=e01(t,14.7,18.9,.5,.3),clerk=true;CR.forEach((r,i)=>{let X,Z=0,yy=PIx/2+(r.r-.5)*.2,hp=.12,hy=0,p=0;
if(i==0){cr.set(i,{x:1.5,y:.12,z:-3.55,ry:0,s:1,p:t<4.6||(t>8.4&&t<10.25)?2:0,hp:.02});return}
if(i<14){X=-8.2+i*.92;if(t>=14.35&&t<18.9&&Math.abs(X+3.5)<.55){cr.hide(i);return}if(t>=14.35&&t<21&&Math.abs(X+3.5)<.55){cr.hide(i);return}if(X>.9){cr.hide(i);return}Z=(r.r-.5)*.16}
else{cr.hide(i);return}
if(Math.hypot(X-CP.x,Z-CP.z)<1.15){cr.hide(i);return}
if(look_>0){const a=wrapA(Math.atan2(-3.5-X,0-Z)-yy);hy=Math.max(-2.3,Math.min(2.3,a))*look_;hp=lp(.12,0,look_)}
cr.set(i,{x:X,y:0,z:Z,ry:yy+hy*.2,s:r.k,p,hy:hy*.8,hp})});cr.done();
const D=t>3.2&&t<4.5?'-$150':t>8.6&&t<10.1?(t<9.1?'-$300':t<9.6?'-$450':'-$600'):t>12.4&&t<14.2?'-$750':t>25.8&&t<27.4?'$0':null;LB=D?g=>{const[a,b]=proj(x+(t<10.2?.0:.0),y+(t>25?2.35:2.25),z);lab(g,Math.max(170,Math.min(910,a)),Math.max(690,b),D,D=='$0'?'#3dff9e':'#ff5a6e',84)}:null}
}
