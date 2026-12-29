// @suits
indoor();moon.visible=true;stars.visible=true;
const gnd=new T.Mesh(new T.PlaneGeometry(160,90),pbr('snow',44,24,{color:'#9aa2c0',ns:1.2}));gnd.rotation.x=-PIx/2;gnd.position.set(10,0,0);gnd.receiveShadow=true;S.add(gnd);
const winT=(sd,lit,W_=12,H_=24)=>{const c=ctex(512,1024),g=c.g,r=rnd(sd);g.fillStyle='#141a36';g.fillRect(0,0,512,1024);const a=512/W_,b=1024/H_;for(let y=0;y<H_;y++)for(let x=0;x<W_;x++){const on=r()<lit;g.fillStyle=on?`rgba(255,${190+r()*40|0},${110+r()*60|0},${.55+.45*r()})`:'#202a54';g.fillRect(x*a+a*.18,y*b+b*.2,a*.64,b*.62)}c.t.colorSpace=T.SRGBColorSpace;c.t.wrapS=c.t.wrapT=T.RepeatWrapping;c.t.anisotropy=8;c.t.needsUpdate=true;return c.t};
const bld=(x,z,w,h,d,sd)=>{const t=winT(sd,.34),m=new T.MeshStandardMaterial({color:'#5a648c',map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.55,roughness:.85});const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,h/2,z);S.add(b)};
[[-24,-22,11,34,8,1],[-36,-30,12,52,8,2],[-15,-34,9,44,8,3],[17,-34,9,48,8,4],[27,-26,10,30,8,5],[40,-30,12,56,8,6],[-50,-24,12,40,8,8],[56,-28,12,38,8,9],[-13,-58,11,75,8,10],[1,-66,10,84,8,11],[13,-60,10,72,8,12],[-28,-64,12,68,8,13],[26,-66,11,77,8,14]].forEach(a=>bld(...a));
// the tower, 50 floors
const TH=62;{const t=winT(21,.42,8,8);t.repeat.set(1.5,5.2);const m=new T.MeshStandardMaterial({color:'#7380b4',map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.5,roughness:.7});const b=new T.Mesh(new T.BoxGeometry(15,TH,18),m);b.position.set(0,TH/2,-10.9);b.castShadow=b.receiveShadow=true;S.add(b)}
const stl=met('#6d7898'),gold=met('#d9a24a',1,1,{metalness:.95});[-1.36,1.36].forEach(x=>box(.14,TH,.16,stl,x,TH/2,-1.55,S,.02));for(let i=0;i<31;i++)box(2.8,.09,.08,stl,0,i*2+1,-1.6,S,.01);
// roof
const roof=new T.Mesh(new T.BoxGeometry(15.4,.3,18.4),pbr('snow',5,6,{color:'#c3cbe6'}));roof.position.set(0,TH+.1,-10.9);roof.receiveShadow=true;S.add(roof);[[-7.6,-10.9,.3,18.4],[7.6,-10.9,.3,18.4],[0,-20,15.4,.3]].forEach(([x,z,w,d])=>box(w,.7,d,pbr('snow',2,1,{color:'#8d97bd'}),x,TH+.5,z,S,.04));
{const c=pbr('snow',1,1,{color:'#6b769f'});box(.2,2.7,2.2,c,-4.6,TH+1.5,-9,S,.03);box(2.4,2.7,.2,c,-3.5,TH+1.5,-10.1,S,.03);box(.2,2.7,2.2,c,-2.4,TH+1.5,-9,S,.03);box(2.6,.18,2.6,c,-3.5,TH+2.9,-9,S,.03);const d=box(1.9,2.4,.05,new T.MeshBasicMaterial({color:new T.Color('#ffc070').multiplyScalar(1.1)}),-3.5,TH+1.4,-9.95,S,.01);d.castShadow=false}const fp=grp();fp.position.set(.9,TH+.2,-13);cyl(.04,.05,4.2,gold,0,2.1,0,fp,10);const flg=new T.Mesh(new T.PlaneGeometry(1.7,1,18,6),new T.MeshStandardMaterial({color:'#0fae78',emissive:'#0fae78',emissiveIntensity:.35,side:T.DoubleSide,roughness:.7}));flg.position.set(.87,3.6,0);fp.add(flg);const flp=flg.geometry.attributes.position.array.slice();
// the lift
const cab=grp(),cr_=pbr('cloth',2,2,{color:'#7a1f30'}),glz=new T.MeshStandardMaterial({color:'#9fb4ff',transparent:true,opacity:.09,roughness:.1,side:T.DoubleSide,depthWrite:false});box(2.5,.14,2.1,cr_,0,.0,0,cab,.03);box(2.5,.16,2.1,stl,0,2.86,0,cab,.03);[[-1.2,-1],[1.2,-1],[-1.2,1],[1.2,1]].forEach(([x,z])=>box(.1,2.8,.1,gold,x,1.42,z,cab,.02));[-1.2,1.2].forEach(x=>{const g=new T.Mesh(new T.PlaneGeometry(1.9,2.7),glz);g.rotation.y=PIx/2;g.position.set(x,1.42,0);cab.add(g);box(.06,.06,1.9,gold,x,1.0,0,cab,.02)});box(2.4,.06,.06,gold,0,1.0,-1,cab,.02);
const cbL=new T.PointLight('#ffdca8',9,5,1.4);cbL.position.set(0,1.7,1.2);cab.add(cbL);const lm=box(1.2,.03,.5,new T.MeshBasicMaterial({color:new T.Color('#fff0d0').multiplyScalar(1.3)}),0,2.77,0,cab,.01);lm.castShadow=false;
const dc=ctex(420,150),dm=new T.Mesh(new T.PlaneGeometry(1.0,.36),new T.MeshBasicMaterial({map:dc.t}));dm.scale.setScalar(.52);dm.position.set(.88,1.66,1.075);cab.add(dm);let dL='';const disp=(s,c)=>{if(dL==s+c)return;dL=s+c;const g=dc.g;g.fillStyle='#07090f';g.fillRect(0,0,420,150);g.font='900 128px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,210,82);dc.t.colorSpace=T.SRGBColorSpace;dc.t.needsUpdate=true};
// button panel, on the right post
const pn=grp(cab);pn.position.set(.92,1.45,1.0);box(.56,.84,.05,new T.MeshStandardMaterial({color:'#39415e',roughness:.6}),0,0,0,pn,.02);const BT=[1,10,20,30,40,50].map((n,i)=>{const c=ctex(128,128),g=c.g;g.fillStyle='#e9eefb';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.fillStyle='#1b2136';g.font='900 62px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,68);c.t.colorSpace=T.SRGBColorSpace;c.t.needsUpdate=true;const m=new T.Mesh(new T.CircleGeometry(.082,24),new T.MeshBasicMaterial({map:c.t}));m.position.set(i%2?.1:-.1,-.25+Math.floor(i/2)*.25,-.03);m.rotation.y=PIx;pn.add(m);return m});
// cable
const CG=new T.CylinderGeometry(.026,.026,1,10);CG.translate(0,.5,0);const cbm=met('#aab3cc'),cbA=new T.Mesh(CG,cbm),cbB=new T.Mesh(CG,cbm);S.add(cbA,cbB);const str=[...Array(7)].map((_,i)=>box(.012,.5,.012,cbm,0,-90,0,S,.003));
const sprk=[...Array(16)].map(()=>glow('#ffd27a',.3,0)),dst=[...Array(22)].map(()=>glow('#c3ccec',1,0)),fl=glow('#ffe0b0',10,0);
// stairwell, SX to the right of the tower
const DR=grp(),SX=24,NS=16,RS=.2,TR=.32,cw=pbr('snow',4,2,{color:'#7f8ab2'});box(13,8,.3,cw,SX+2.5,4,-1.5,S,.02);for(let i=0;i<NS;i++)box(TR+.02,RS*(i+1),2.3,pbr('snow',.4,1,{color:'#b4bddb'}),SX+i*TR,RS*(i+1)/2,-.2,S,.015);const LY=NS*RS,LX=SX+NS*TR;box(3.4,LY,2.3,pbr('snow',1,1,{color:'#b4bddb'}),LX+1.55,LY/2,-.2,S,.02);{const bk=box(1.1,2.3,.03,new T.MeshBasicMaterial({color:new T.Color('#ffc987').multiplyScalar(1.2)}),LX+1.9,LY+1.15,-1.34,S,.01);bk.castShadow=false;DR.position.set(LX+1.35,LY+1.15,-1.27);box(1.1,2.3,.07,pbr('wood',1,2,{color:'#b0303f'}),.55,0,0,DR,.02);ball(.045,gold,.96,-.05,.07,DR);const p=plate(1.0,.36,[['FLOOR 1','#ffb347',1]],'#12141f',S,420);p.position.set(LX+1.9,LY+2.6,-1.28);const q=plate(1.6,.5,[['STAIRS','#ffffff',1]],'#0b6b4a',S,420);q.position.set(SX-1.2,2.42,-1.3)}for(let i=0;i<=NS;i+=4)cyl(.025,.025,1,gold,SX+i*TR,RS*Math.min(NS,i+1)+.45,.9,S,8);{const L=Math.hypot(NS*TR,LY),r=cyl(.03,.03,L,gold,SX+NS*TR/2,LY/2+1.05,.9,S,10);r.rotation.z=-(PIx/2-Math.atan2(LY,NS*TR))}const sL=new T.PointLight('#ffdca8',26,14,1.4);sL.position.set(SX+2,6.2,2.2);S.add(sL);
const WK=[...Array(8)].map((_,i)=>{const a=i/8*PI2,s=Math.sin(a),c=Math.cos(a);return{hL:.46*s+.22,hR:-.46*s+.22,kL:.30+.6*Math.max(0,c),kR:.30+.6*Math.max(0,-c),aL:-.4*s,aR:.4*s,eB:.5}}),cr=crowd(9,WK);
const sY=x=>x<SX-TR/2?0:x>LX?LY:RS*Math.max(0,Math.min(NS,(x-SX)/TR+.9));
const drop=dropper([[1.0,0,40,.2,7,-9],[14.45,.2,.6,2.1,26,0]]);
TX=[[-.9,2.15,'He wanted the top|by [lunch.]'],[2.5,4.2,'Everyone else|took the [stairs.]'],[4.5,6.1,'So he pressed|[50.]'],[6.4,8.3,'Floor 10.|[Floor 30.]'],[8.6,10.1,'Floor [49.]'],[10.4,12.0,'Then the cable|[snapped.]'],[12.3,14.35,'One day to go up.|[Four seconds] down.'],[15.0,16.9,'All of it.|[Gone.]'],[17.3,19.0,'The next day|he took the [stairs.]'],[19.3,21.2,'One floor.|Then he [went home.]'],[21.6,23.4,'Day 20.|He was at the [top.]'],[23.7,25.7,'The stairs don’t|have a [cable.]'],[26.1,28.4,'Send this to the one trying|to [pass in a day.]']];OF=28.7;
scene=t=>{const e=a=>t-a,dn=t<17.1?0:t<21.4?.35:lp(.55,.95,sm(e(21.4)/5));night(dn,30,130);fk.visible=false;S.children.forEach(()=>0);
const hk=t<2.3;let Y=hk?59-21*t:t<6.3?.09:t<8.45?.09+41*sm(e(6.3)/2.3):t<10.3?lp(45,55.6,1-(1-cl(e(8.45)/1.85))**2):t<12.15?55.6-(t>11.0?.25*sm(e(11.0)/.1):0)+.05*Math.sin(t*23)*(t>9.6?1:0):t<14.4?Math.max(0,55.3-.5*22*e(12.15)**2):0;const crs=t>=14.4&&t<17.15;if(t>17.15)Y=.09;
cab.position.set(0,crs?.02:Y,0);cab.rotation.set(0,0,hk?.05*Math.sin(t*9):crs?.10:t>11&&t<14.4?.07*Math.sin(t*14):0);cab.scale.y=crs?.74:1;const fn=Math.max(0,Math.min(50,Math.round((Y-.09)/55.6*49)));disp(crs?'0':String(hk?Math.round(Y/59*50):t<6.3?1:fn),hk||t>11&&t<17.1?'#ff4a4a':'#ffb347');BT.forEach((b,i)=>b.material.color.set(i==5&&t>5.35&&t<17?'#ffb347':'#cfd6ee'));cbL.intensity=(hk||t>11&&t<14.4)?6+4*Math.sin(t*41):crs?2.5:9;
// cable: whole, then two ends
const sn=t>=11.0&&t<17.1||hk,top=Y+2.94;cbA.visible=!hk;cbA.position.set(0,top,0);if(!sn){cbA.scale.y=TH+1-top;cbA.rotation.z=0;cbB.visible=false}else{cbA.scale.y=1.6;cbA.rotation.z=.5*Math.sin(t*8);cbB.visible=!hk;cbB.position.set(0,TH+1,0);cbB.rotation.z=PIx+.35*Math.sin((t-11)*7)*Math.exp(-(t-11)*.5);cbB.scale.y=2.4}str.forEach((s,i)=>{const on=t>9.9&&t<11.0;s.position.set(on?.09*Math.cos(i*.9):0,on?top+.9:-90,.09*Math.sin(i*.9));s.rotation.set(.5*Math.sin(i*.9)*sm(e(9.9)/.9),0,-.5*Math.cos(i*.9)*sm(e(9.9)/.9))});
sprk.forEach((s,i)=>{const a=e(11.0)-i*.006,b=(t*3+i/16)%1,sl=t>12.15&&t<14.4||hk;if(a>0&&a<.6){s.position.set(Math.cos(i*2.4)*a*2.4,top+1+Math.sin(i*1.7)*a*2-3*a*a,Math.sin(i*2.4)*a*2.4);s.material.opacity=Math.min(1,1.6*(1-a/.6));s.scale.setScalar(.17)}else{s.position.set((i%2?1:-1)*(1.36+.2*b*Math.sin(i)),Y+.3+3.4*b,-1.3+.5*b*Math.cos(i*2));s.scale.setScalar(.30*(1-b)+.05);s.material.opacity=sl?.9*(1-b):0}});
dst.forEach((d,i)=>{const a=e(14.4)-(i%5)*.03,u=cl(a/2.4),q=i*2.4;d.position.set(Math.cos(q)*(1+4.2*Math.sqrt(u)),.4+(i%3)*.5+1.2*u,1.0+Math.sin(q)*(.6+2.4*Math.sqrt(u)));d.scale.setScalar(1+3.2*u);d.material.opacity=a>0&&t<17.1?.34*(1-u):0});fl.position.set(0,1.2,1.5);DR.rotation.y=-0-1.75*sm(e(20.0)/.5)*(t<21.4?1:0);fl.material.opacity=t>14.4&&t<14.8?1-(e(14.4)/.4):0;
// crowd on the stairs, and at the top
for(let i=0;i<9;i++){const st=t>2.3&&t<4.4||t>17.15&&t<21.4;if(st&&i<7&&t<19.2){const x=SX-2.6+mm(i*1.35+t*.62,9.4);if(x>LX+1.6){cr.hide(i);continue}cr.set(i,{x,y:sY(x),z:-.75,ry:PIx/2,s:.98,p:Math.floor(t*7+i*2.3)%8,rx:.10})}else if(t>21.4&&i>4){const k=i-5;cr.set(i,{x:[-2.7,2.1,-1.8,2.9][k],y:TH+.25,z:[-14.5,-13.4,-11.8,-12.6][k],ry:[2.6,-2.6,-2.3,2.3][k],s:1,p:0,hy:.2*Math.sin(t+i)})}else cr.hide(i)}cr.done();
// him
const hurt=hk?.8:t<4.4?.08:t<8.4?lp(.08,.2,cl(e(4.4)/4)):t<11?.25:t<14.4?lp(.4,.85,cl(e(11)/3)):t<17.15?.93:t<21.4?lp(.55,.3,e(17.15)/4.2):.05;let x=0,y=Y+.07,z=.1,ry=0,o={},sg=0;
if(hk||t>12.45&&t<14.4){const u=hk?1:sm(e(12.45)/.35);x=lp(0,-.98,u);y=Y+lp(.07,2.5,u)+.03*Math.sin(t*19);ry=PIx/2*u;o={pitch:PIx/2*u*.98,lift:2.2+.5*Math.sin(t*15),liftR:2.0+.5*Math.cos(t*13),bend:.6,bendR:.5,nod:-.55,turn:.55}}
else if(t<4.4){x=lp(SX+.7,SX-2.3,cl(e(2.3)/2.1));y=0;z=1.5;ry=-PIx/2;o={ph:t*7.4,am:.62,turn:t<3.4?.7*sm(e(2.5)/.4):.7*(1-sm(e(3.4)/.3)),nod:-.05}}
else if(t<6.25){x=.02;z=.12;ry=.75;o={lean:.06,nod:.10}}
else if(t<10.3){o={nod:-.12,lift:t>7.2?lp(.3,2.5,sm(e(7.2)/.4)):.3,liftR:t>7.2?lp(.3,2.5,sm(e(7.2)/.4)):.3,bend:.4,bendR:.4,bal:.2*Math.sin(t*5)*(t>7.2?1:0)};if(t>8.6)o.lift=o.liftR=lp(2.5,.3,sm(e(8.6)/.5))}
else if(t<12.45){o={nod:-.5*sm(e(10.3)/.3),lift:t>11?1.3:.3,liftR:t>11?1.5:.3,bend:.5,bendR:.5,crouch:t>11?.35:.1,bal:t>11?.4*Math.sin(t*12):0}}
else if(crs){sg=1;x=.15;y=-.80;z=2.25;ry=.12;o={nod:.22+.05*Math.sin(t*2),lean:.12,bal:.15*Math.sin(t*1.6),lift:.3,liftR:.3,bend:.7,bendR:.7}}
else if(t<21.4){x=t<19.2?SX-1.2+1.15*e(17.15)*1.0:t<20.5?lp(LX-.7,LX+1.9,sm(e(19.2)/1.3)):LX+1.9;y=sY(x);z=t>20.3?lp(.1,-1.0,sm(e(20.3)/1.0)):.1;ry=t>19.9?lp(PIx/2,PIx,sm(e(19.9)/.4)):PIx/2;const mv=t<20.95?1:0;o={ph:t*(x<LX?5.2:6.2),am:mv*(x<LX&&x>SX?.72:.5),lean:x<LX&&x>SX?.12:0,nod:.05};}
else{const w=cl(e(21.4)/2.0);x=lp(-3.5,-.3,w);z=lp(-8.3,-6.4,w);y=TH+.25;ry=t<23.4?lp(.95,.95,w):lp(.95,.05,sm(e(23.4)/.5));o=w<1?{ph:t*6.4,am:.55}:{nod:-.04,lift:.25,liftR:.25,bend:.2,bendR:.2}}
if(t>4.4&&t<4.41);act(t,x,y,z,ry,{...o,hurt});const B=man.B;['L','R'].forEach((q,i)=>{if(sg){B['hp'+q].rotation.x=-1.42-.0*i;B['hp'+q].rotation.z=(i?-1:1)*.22;B['kn'+q].rotation.x=i?.55:.12}else if(hk||t>12.45&&t<14.4){B['hp'+q].rotation.x=.5*Math.sin(t*14+i*3);B['kn'+q].rotation.x=.7+.4*Math.sin(t*11+i*2)}else B['hp'+q].rotation.z=0});
if(t>4.4&&t<6.25){const a=B.haR?1:0,p=sm(e(4.75)/.55)*(1-sm(e(5.75)/.4)),tp=pn.localToWorld(V3(.1,.25,-.09));tp.z-=.06*(1-sm(e(5.2)/.12));tp.x-=.04;ik(man,'L',tp,V3(.3,-1,-.2),p)}
if(sg){ik(man,'R',V3(x-.10+.05*Math.sin(t*6),y+1.98,z+.16),V3(-1,-.1,.1),sm(e(15.2)/.5));ik(man,'L',V3(x+.42,.07,z-.12),V3(1,.2,-.3))}
br.forEach(b=>{if(hk||t<17)b.material.opacity=0});
{const p=flg.geometry.attributes.position;for(let i=0;i<p.count;i++){const X=flp[i*3];p.setZ(i,.14*(X+.85)*Math.sin(X*4-t*7))}p.needsUpdate=true;flg.geometry.computeVertexNormals()}
jolt(t,11.0,.3,6);jolt(t,14.4,.7,5);if(hk||t>12.2&&t<14.4)jolt(t,Math.floor(t*8)/8,.05,14);drop(t);
sun(x,y,z,dn,t>21.4?6:7,14,12);moon.position.set(-20,72,-125);mg.position.set(-20,72,-124);stars.position.set(0,20,0);
if(hk)look([.35,Y+.75,3.9],[.05,Y+2.0,0],62);
else if(t<4.35)look([SX-.9,1.7,6.4],[SX-.7,1.75,0],56);
else if(t<6.25)look([-.42,Y+1.95,-1.4],[.62,Y+1.62,1.0],50);
else if(t<8.45)look([.5,Y+1.35,4.2],[0,Y+1.72,0],56);
else if(t<9.75)look([7.5,Y-2.5,9.5],[0,Y+1.6,0],50);
else if(t<11.55)look([1.1,Y+5.0,2.1],[0,Y+3.2,0],58);
else if(t<12.75)look([-.5,Y+1.2,3.7],[0,Y+1.75,0],58);
else if(t<14.75)look([3.5,2.2,12.5],[0,Math.max(1.4,Math.min(Y+1,26)),0],62);
else if(t<17.15)look([-1.3+.15*e(14.75),1.35,6.1-.2*e(14.75)],[.1,1.05,1.6],50);
else if(t<19.2)look([x+.9,y+1.75,4.6],[x+.35,y+1.35,0],54);
else if(t<21.4)look([LX+.6,LY+1.7,5.0],[LX+1.25,LY+1.45,-.3],54);
else if(t<23.5)look([1.6-.2*e(21.4),TH+1.5,-1.6],[-.6,TH+1.75,-9],58);
else look([.35+.1*e(23.5),TH+1.75,-2.75],[-.15,TH+1.62,-6.4],50);
const D=t>7&&t<8.4?'+$900':t>8.7&&t<10?'+$2,850':t>15.1&&t<16.9?'-$2,850':null;if(D){const p=crs?[540,1690]:t>8.45?[300,1230]:[540,1500];LB=g=>lab(g,p[0],p[1],D,D[0]=='-'?'#ff5a6e':'#4be0a0',104)}else LB=null}
}
