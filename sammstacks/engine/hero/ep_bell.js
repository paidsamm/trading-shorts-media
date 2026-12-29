// @suits
indoor();moon.visible=true;stars.visible=true;
const gnd=new T.Mesh(new T.PlaneGeometry(120,60),pbr('snow',34,17,{color:'#9aa2c0',ns:1.2}));gnd.rotation.x=-PIx/2;gnd.position.z=-4;gnd.receiveShadow=true;S.add(gnd);
const winT=(sd,lit)=>{const c=ctex(512,1024),g=c.g,r=rnd(sd);g.fillStyle='#10142a';g.fillRect(0,0,512,1024);for(let y=0;y<24;y++)for(let x=0;x<12;x++){const on=r()<lit;g.fillStyle=on?`rgba(255,${190+r()*40|0},${110+r()*60|0},${.55+.45*r()})`:'#1a2040';g.fillRect(8+x*42,10+y*42,26,28)}c.t.colorSpace=T.SRGBColorSpace;c.t.needsUpdate=true;return c.t};
const bld=(x,z,w,h,d,sd)=>{const t=winT(sd,.34),m=new T.MeshStandardMaterial({color:'#5a648c',map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.55,roughness:.85});const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,h/2,z);S.add(b)};
[[-34,-15,11,34,8,1],[-23,-17,9,46,8,2],[-13,-19,9,38,8,3],[13,-19,9,42,8,4],[23,-17,10,30,8,5],[34,-15,11,44,8,6],[0,-26,16,56,8,7],[-45,-13,10,28,8,8],[46,-13,10,34,8,9]].forEach(a=>bld(...a));
// the exchange: steps, columns, pediment, clock board
const stn=pbr('snow',3,2,{color:'#aeb6d6',ns:1.3});[[0,.18],[.55,.54],[1.1,.9]].forEach(([d,y])=>box(17-d*2,.36,4.4-d*1.4,stn,0,y,-10.4-d*.4,S,.04));for(let i=0;i<8;i++)cyl(.36,.42,6.2,stn,-6.3+i*1.8,4.1,-9.9,S,22);box(15.4,.9,2.2,stn,0,7.6,-10.2,S,.05);{const s=new T.Shape();s.moveTo(-8,0);s.lineTo(8,0);s.lineTo(0,2.7);const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:false}),stn);m.position.set(0,8.05,-11.1);m.castShadow=true;S.add(m)}box(14.4,6.4,.4,pbr('snow',3,2,{color:'#3a4266',ns:1.2}),0,4.2,-11.8);
const ck=ctex(1024,420),CKM=new T.Mesh(new T.PlaneGeometry(6.2,2.54),new T.MeshBasicMaterial({map:ck.t,fog:false}));CKM.position.set(0,5.3,-8.6);S.add(CKM);box(6.5,2.8,.2,met('#30384f',1,1),0,5.3,-8.74,S,.05);let ckL='';const clock=(s,c)=>{if(ckL==s+c)return;ckL=s+c;const g=ck.g;g.fillStyle='#07090f';g.fillRect(0,0,1024,420);g.font='900 330px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.shadowColor=c;g.shadowBlur=40;g.fillText(s,512,226);g.shadowBlur=0;ck.t.needsUpdate=true};
const cL=new T.PointLight('#ff5a4a',30,16,1.4);cL.position.set(0,5,-6.5);S.add(cL);
// bell
const blg=grp();blg.position.set(4.9,7.4,-8.2);{const pr=[[.02,0],[.16,-.02],[.22,-.2],[.27,-.5],[.40,-.78],[.46,-.84],[.43,-.86]].map(a=>new T.Vector2(...a));const m=new T.Mesh(new T.LatheGeometry(pr,36),met('#e0a94a',1,1,{metalness:.95,side:T.DoubleSide}));m.castShadow=true;blg.add(m);ball(.08,met('#8a6a30'),0,-.86,0,blg);blg.scale.setScalar(1.5)}
// lamps
[-16,-8,8,16].forEach(x=>{cyl(.05,.07,3.6,met('#3b435c'),x,1.8,-6.4,S,10);const b=ball(.2,new T.MeshBasicMaterial({color:new T.Color('#ffd9a0').multiplyScalar(1.6),fog:false}),x,3.7,-6.4);b.castShadow=false;const g=glow('#ffc070',2.6,.5);g.position.set(x,3.7,-6.4);if(Math.abs(x)<9){const l=new T.PointLight('#ffb860',20,12,1.6);l.position.set(x,3.5,-6);S.add(l)}});
// the green door at the end
const DX=17.5;{const d=box(.06,2.5,1.4,new T.MeshBasicMaterial({color:new T.Color('#b9ffd9').multiplyScalar(1.2),fog:false}),DX,1.25,0);d.castShadow=false;const f=met('#7f8aa8');box(.2,2.7,.14,f,DX,1.35,-.78);box(.2,2.7,.14,f,DX,1.35,.78);box(.2,.16,1.7,f,DX,2.72,0);box(.5,5.4,7,pbr('snow',2,2,{color:'#4a5478',ns:1.3}),DX+.35,2.7,0,S,.05);[0].forEach(()=>{const g=glow('#6dffb0',5,.45);g.position.set(DX-.3,1.4,0);const l=new T.PointLight('#6dffb0',26,12,1.5);l.position.set(DX-1.2,1.6,0);S.add(l)})}
const N=96,cr=crowd(N,[{},{ph:0},...RUN]),q_=rnd(77),CR=[...Array(N)].map((_,i)=>({o:q_(),z:(i%12)*.82-6.0+(q_()-.5)*.3,r:q_(),s:.95+q_()*.12,v:.9+q_()*.22}));
const dust=[...Array(26)].map(()=>glow('#aab4d6',1,0));
const drop=dropper([[1.0,0,0,0,5,0],[8.2,1,0,0,7,0],[10.1,.6,0,0,12,0],[10.7,.1,0,.1,8,0]]);
TX=[[-.9,2.2,'The bell rang.|[Everybody ran.]'],[2.5,4.3,'Nobody knew|[where.]'],[4.6,6.3,'So he ran [too.]'],[6.6,8.0,'They ran [up.]'],[8.2,9.7,'Then [down.]'],[9.9,11.5,'Then [over him.]'],[12.0,14.0,'Four minutes.|[Down $600.]'],[14.3,16.0,'It was [9:34.]'],[16.5,18.3,'Next day.|[Same bell.]'],[18.7,20.5,'This time|he [let them run.]'],[20.8,22.7,'Up. Down.|[Gone.]'],[23.1,25.0,'At 9:45|the dust [settled.]'],[25.3,27.2,'Now he could see|the [door.]'],[27.5,29.0,'So he [walked.]'],[29.3,31.4,'The open is loud.|[The trade comes after.]'],[31.7,34.2,'Send this to the one who|[trades the first candle.]']];OF=34.4;
// crowd shots: [t0, vx, density, gap around him]
const KS=[[0,4.6,1,.62],[2.4,4.6,1,.7],[4.5,4.7,1,.75],[6.45,4.8,1,.8],[8.05,-4.8,1,.8],[9.75,-5.0,1,.42],[11.7,0,0,1],[16.3,0,2,1],[18.5,5.2,1,.95],[20.65,-5.2,1,.95],[22.85,0,0,1]];
const MXS=[[0,-2,2.0,4.6],[2.4,0,2.4,4.6],[4.5,0,4.5,4.7],[6.45,2,6.45,3.2],[8.05,6,8.05,-1.2]];
scene=t=>{const e=a=>t-a,day2=t>=16.3,dn=day2?.25+.75*sm((t-22.5)/7):0;night(dn,26,90);indoor();moon.visible=stars.visible=dn<.5;S.fog.color.lerp(new T.Color('#2a3260'),1-dn);
let k=0;while(k<KS.length-1&&t>=KS[k+1][0])k++;const[T0,VX,mode,gap]=KS[k];let x=0,y=0,z=0,ry=PIx/2,o={},hurt=t<2.4?.45:t<4.5?.15:t<16.3?lp(.2,.95,cl(e(4.5)/6)):lp(.5,.12,sm(e(17)/8));
if(t<9.75){const m=MXS.filter(a=>t>=a[0]).pop();x=m[1]+m[3]*e(m[2]);const run=Math.abs(m[3])>2;ry=m[3]>0?PIx/2:-PIx/2;if(t>=8.05){ry=lp(PIx/2,-PIx/2,sm(e(8.2)/.35));o={ph:t*9,am:.7,bal:.7,lean:-.1,crouch:.2}}else o={ph:t*10.4,am:1.35,lean:.34,bend:.7,bendR:.7,lift:.1,liftR:.1,turn:t<2.4?.2*Math.sin(t*4):t<6.4?.75*Math.sin(t*3):0,bal:.15}}
else if(t<11.7){x=.9;const f=sm(e(10.0)/.45);ry=-PIx/2+.4;y=.20*f;o={pitch:PIx/2*.97*f,bal:1.1*(1-f)+.5*f,lift:1.8*f,liftR:2.1*f,ph:t*12,am:.5*(1-f),nod:-.2};if(e(10.45)>0)y+=.05*Math.abs(Math.sin(t*16))*Math.exp(-e(10.45)*1.2)}
else if(t<16.3){x=.9;const u=sm(e(13.4)/1.2);ry=-PIx/2+.4+.9*u;y=lp(.20,-.36,u);o={pitch:PIx/2*.97*(1-u),bal:.5*(1-u)+.1,lift:lp(1.8,.55,u),liftR:lp(2.1,.55,u),bend:.4*u,bendR:.4*u,crouch:1.05*u,lean:.45*u,nod:.45*u-.35*e01(t,14.3,16)};}
else if(t<25.2){x=0;ry=t<18.5?.15:lp(.15,PIx/2,sm(e(24.2)/.9));o={turn:t<18.5?0:.35*Math.sin((t-18.5)*1.5)*(1-sm(e(22.6)/.5)),nod:t<18.5?-.12:0,bal:.02,crouch:t>18.5&&t<22.8?.06:0}}
else if(t<27.3){x=.2;o={}}
else if(t<31.5){x=3+1.25*e(27.3);o={ph:x*PIx/.7,am:.62}}
else{x=13.6;ry=lp(PIx/2,-1.15,sm(e(31.55)/.8));o={nod:.05}}
act(t,x,y,z,ry,{...o,hurt});
const mn=t<16.3?(t<11.7?'9:30':'9:34'):t<18.4?'9:29':t<22.8?'9:30':'9:45';clock(mn,mn=='9:45'?'#3dff9e':mn=='9:29'?'#ffb347':'#ff4a4a');cL.color.set(mn=='9:45'?'#3dff9e':'#ff5a4a');
const rg=(t<3?Math.exp(-t*.5):0)+(t>18.3&&t<22?Math.exp(-(t-18.3)*.5):0);blg.rotation.z=.75*Math.sin(t*9)*rg;
if(t<2.4)look([x+6.4-.2*t,.75,.9],[x-1.5,1.45,-.1],50);
else if(t<4.5)look([x+.6,3.6,7.2],[x+.2,1.35,-1.5],52);
else if(t<6.45)look([x+2.6,1.5,2.2],[x-.1,1.5,0],50);
else if(t<8.05)look([x+3.2,1.1,3.6],[x-.8,1.65,-.4],54);
else if(t<9.75)look([x-3.0,1.2,3.0],[x+.6,1.6,-.3],54);
else if(t<11.7)look([x-.2,5.4,3.6],[x-.85,.3,-.1],54);
else if(t<14.15)look([x-1.9,.8,3.6],[x-.9,.85,0],52);
else if(t<16.3)look([.9,1.0,5.8],[.1,2.75,-3],58);
else if(t<18.5)look([.9,1.0,5.4],[-.1,2.75,-3],58);
else if(t<20.65)look([3.7-.15*e(18.5),1.35,2.5],[0,1.45,0],52);
else if(t<22.85){const a=.9+.55*e(20.65);look([4.4*Math.cos(a),1.9,4.4*Math.sin(a)],[0,1.4,0],52)}
else if(t<25.2)look([-.8,1.0,5.6],[0,2.7,-3],58);
else if(t<27.3)look([x-3.3,2.0,.75],[x+5,1.45,.35],50);
else if(t<31.5)look([x+3.2,1.35,2.4],[x-.1,1.55,-.1],50);
else{const u=sm(e(31.5)/3);look([10.6+.2*u,1.45,1.7-.2*u],[14.6,1.8,-.25],52)}
const CP=cam.position;CR.forEach((r,i)=>{if(mode==0||(mode==2&&i%2)){cr.hide(i);return}const L=30;let X,ph=0,yy=0,ryy,p=2;
if(mode==2){X=r.o*22-11;if(Math.abs(X-x)<1.0&&Math.abs(r.z)<1.2||r.z>1.2){cr.hide(i);return}cr.set(i,{x:X,y:0,z:r.z,ry:.1*(r.r-.5),s:r.s,p:0,hp:-.05});return}
const vv=VX*r.v;X=x+mm(r.o*L+vv*e(T0)-(x-(MXS.filter(a=>t>=a[0]).pop()||[0,0])[1]*0),L)-L/2;let Z=r.z;const dz=Z-z,near=Math.abs(X-x)<1.3;if(near&&Math.abs(dz)<gap)Z=z+(dz>=0?1:-1)*gap;{const ax=x-CP.x,az=z-CP.z,L2=ax*ax+az*az,u=cl(((X-CP.x)*ax+(Z-CP.z)*az)/L2),d=Math.hypot(CP.x+ax*u-X,CP.z+az*u-Z);if(u>0&&u<.86&&d<.34+.30*u&&!(t>9.75&&t<11.7)){cr.hide(i);return}}if(Math.hypot(X-CP.x,Z-CP.z)<1.5){cr.hide(i);return}
ph=mm(X/2.3*(VX>0?1:-1)+r.r,1);yy=.05*Math.abs(Math.sin(ph*PI2));let rx=.16;if(mode==1&&t>9.75&&Math.abs(X-x)<1.0&&Math.abs(dz)<.9){yy+=.28}cr.set(i,{x:X,y:yy,z:Z,ry:VX>0?PIx/2:-PIx/2,s:r.s,p:2+Math.floor(ph*8)%8,rx,hp:-.12})});cr.done();
dust.forEach((m,i)=>{const run=mode==1,a=run?.16:(t>11.7&&t<16.3?.14*(1-sm(e(11.7)/3)):t>22.85?.14*(1-sm(e(22.85)/2)):0);m.position.set(x-7+mm(i*1.37+(run?VX*.5*t:t*.2),14),.35+.25*(i%3),-3+(i*.71)%5.2-1);m.scale.setScalar(1.8+(i%4)*.5);m.material.opacity=a});
if(mode==1){jolt(t,Math.floor(t*6)/6,.022,14)}jolt(t,10.35,.5,6);drop(t);if(day2){fk.visible=true;flakes(t,x,0,0,.5)}
key.position.set(x+5,14,9);key.target.position.set(x,0,0);key.intensity=lp(1.5,2.2,dn);hemi.intensity=lp(.45,.8,dn);
const D=t>6.5&&t<8.05?'-$80':t>=8.05&&t<9.75?'-$320':t>=9.75&&t<14.1?'-$600':null;LB=D?g=>{const[a,b]=proj(x,t<9.75?2.25:1.0,z);lab(g,Math.max(170,Math.min(910,a)),Math.max(660,b),D,'#ff5a6e',70)}:null}
}
