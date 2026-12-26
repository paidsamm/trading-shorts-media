const XB=22,SL=.30,base=x=>{const a=x<1?0:x>38?(38-1):x-1;let y=-SL*a;if(x>=1&&x<4)y=-SL*((x-1)**2)/6;else if(x>=4&&x<=38)y=-SL*(x-2.5);else if(x>38){const u=Math.min(6,x-38);y=-SL*35.5-SL*(u-u*u/12)}return y},bump=(x,z)=>{const d=x-XB;return .78*Math.exp(-((d<0?d/1.5:d/.7)**2))*Math.exp(-((z/2.2)**2))};
const FL=[-1.55,1.55].map(z=>{const g=grp();cyl(.022,.028,1.3,pbr('wood',1,2,{color:'#c49a80'}),0,.65,0,g,8);const f=new T.Mesh(new T.PlaneGeometry(.55,.32,14,6),pbr('cloth',1,1,{color:'#ff8a2a',emissive:'#a34a10',emissiveIntensity:.5,side:T.DoubleSide}));f.position.set(-.29,1.12,0);g.add(f);g.f=f;g.z0=z;return g});
const track=x=>base(x)+bump(x,0),hf=(x,z)=>{const s=sm((Math.abs(z)-1.1)/3);return base(x)+bump(x,z)+s*(.22*hN(x*1.2,z*1.3)+.10)+sm((Math.abs(z)-7)/14)*(1.6+.8*hN(x*.6,z*.5))-.02*Math.exp(-(((Math.abs(z)-.30)/.06)**2))};
terr(hf,-16,66,-34,16,380,240);{const L=[],r=rnd(6);for(let i=0;i<60;i++){L.push([-10+r()*66,-9-r()*22,.8+r()*1.3])}for(let i=0;i<10;i++){const x=-8+r()*60;if(x<8||x>40)L.push([x,11+r()*4,.8+r()])};forest(L,hf)}cabin(50,hf(50,-6)-.15,-6);
const wd=pbr('wood',1.2,.4,{color:'#c99a80',ns:1.3}),mt=pbr('metal',1,1,{metalness:.9,color:'#aeb4c4'});
const sled=grp();for(let i=0;i<5;i++)box(1.55,.045,.13,wd,0,.25,-.30+i*.15,sled,.012);[-.5,0,.5].forEach(x=>box(.07,.05,.74,wd,x,.21,0,sled,.01));[-1,1].forEach(s=>{const P=[[-.85,.03],[-.4,.015],[.3,.015],[.72,.03],[.95,.12],[1.03,.27],[.94,.38]].map(a=>new T.Vector3(a[0],a[1],s*.31));const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),40,.022,8),mt);m.castShadow=true;sled.add(m);[-.5,.0,.5].forEach(x=>cyl(.014,.014,.2,mt,x,.12,s*.31,sled,8))});
const sl=new T.PointLight('#ff9f42',9,9,1.6);sl.position.set(1.0,.62,.0);sled.add(sl);const lb=box(.13,.17,.13,new T.MeshBasicMaterial({color:new T.Color('#ffb85a').multiplyScalar(1.7),fog:false}),1.0,.53,0,sled,.02);lb.castShadow=false;box(.17,.03,.17,mt,1.0,.63,0,sled,.01);box(.17,.03,.17,mt,1.0,.43,0,sled,.01);const sg=glow('#ff9d3a',1.7,.7),sv=new T.Vector3();
// crates
const lotT=(()=>{const c=ctex(256,256),g=c.g,im=TS.wood[0].image;g.drawImage(im,0,0,256,256);g.fillStyle='rgba(255,205,150,.30)';g.fillRect(0,0,256,256);g.strokeStyle='rgba(40,18,10,.85)';g.lineWidth=5;for(let i=1;i<4;i++){g.beginPath();g.moveTo(0,i*64);g.lineTo(256,i*64);g.stroke()}g.lineWidth=26;g.strokeStyle='#5d3421';g.strokeRect(10,10,236,236);g.fillStyle='rgba(28,10,6,.92)';g.font='400 92px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('1 LOT',128,136);c.t.needsUpdate=true;return c.t})();
const crM=new T.MeshStandardMaterial({map:lotT,color:'#ffe2c4',roughness:.8,emissive:'#ff9a4a',emissiveMap:lotT,emissiveIntensity:.10,normalMap:TS.wood[1]}),CP=[[.42,0,0],[.42,1,0],[-.02,0,-.0],[.42,2,.02],[-.02,1,0],[.44,3,-.03],[-.02,2,.03],[.40,4,.05],[-.0,3,-.02]],CR=CP.map((c,i)=>{const b=box(.42,.42,.52,crM,0,0,0,S,.02);return b});
const DT=[-9,5.75,7.45,7.95,9.25,9.5,9.75,10.0,10.25];
const TC=15.2,run1=t=>5+ (t<3?(17/3)*t:17+7.2*(t-3)),run2=t=>t<11?1.6:t<12?1.6+1.0*(t-11)**2:2.6+(XB-2.6-.0)*Math.pow((t-12)/(TC-12),1.25),run3=t=>4+(t<33?18*(t-30.9)/2.1:18+10.8*(1-Math.exp(-(t-33)*.62))*1.35);
TX=[[.25,2.6,'The hill was easy|with [one box.]'],[2.9,4.8,'It hit a bump.|It kept going.'],[5.1,6.9,'So he added [one.]'],[7.15,8.8,'Then [two more.]'],[9.05,10.8,'Then [five.]'],[11.2,12.9,'Same hill.'],[13.2,15.0,'Same bump.'],[15.9,18.1,'This time|it [threw him.]'],[18.7,20.8,'The box is|a [contract.]'],[21.2,23.3,'The bump is|a [normal loss.]'],[23.7,26.2,'The hill never changed.|[His size did.]'],[26.7,28.6,'So he climbed back up.'],[28.9,30.7,'With [one box.]'],[31.1,33.3,'Same bump.|[Still riding.]'],[33.8,36.3,'Small size is how|you [stay in the game.]'],[36.8,40.3,'Save this before|you [size up.]']];OF=40.8;
const drop=dropper([[3.0,XB,track(XB),0,3,track(XB+2)],[TC,XB+1,track(XB),0,16,track(XB+4)-.1],[TC+.7,XB+3.5,track(XB+3),0,16,track(XB+5.5)-.1],[TC+1.5,XB+6,track(XB+6)-.3,0,14,track(XB+7)-.1]]);
const NS=170,sr_=rnd(8),SQ=[...Array(NS)].map(()=>[sr_()-.5,sr_(),sr_()-.5,sr_()]),sp=new T.InstancedMesh(new T.IcosahedronGeometry(.05,0),new T.MeshStandardMaterial({color:'#e6edff',roughness:.9,emissive:'#7f92d8',emissiveIntensity:.25}),NS);sp.frustumCulled=false;S.add(sp);
const spray=(t,x,v,on)=>{SQ.forEach((q,i)=>{const a=mm(t*1.4+q[1],1)*.7,X=x-.8-v*a*.85;O3.position.set(X+q[0]*.3,track(X)+.05+Math.max(0,(1.1+1.4*q[3])*a*Math.min(1.3,v/6)-3.2*a*a),(q[2]>0?.32:-.32)+q[2]*(.4+2.2*a));O3.rotation.set(i,t*3,i);O3.scale.setScalar(on?(.4+q[3])*(1-a/.75)*Math.min(1,v/4):1e-4);O3.updateMatrix();sp.setMatrixAt(i,O3.matrix)});sp.instanceMatrix.needsUpdate=true};
const slope=x=>Math.atan2(track(x+.45)-track(x-.45),.9),rp1=new T.Mesh(new T.CylinderGeometry(.012,.012,1,6),pbr('cloth',1,6,{color:'#c9a878'}));S.add(rp1);
scene=t=>{const dn=sm((t-28.5)/7);night(dn,24,110);const e=a=>t-a;let x,v=0,hop=0,mode;
const R1=t<5,TP=t>=5&&t<11,R2=t>=11&&t<TC,CRS=t>=TC&&t<18.4,DN=t>=18.4&&t<26.4,UP=t>=26.4&&t<30.9,R3=t>=30.9;const RX=R1?run1:R2?run2:run3;
if(R1||R2||R3){x=RX(t);v=Math.abs(RX(t+.04)-RX(t-.04))/.08}else x=TP?1.6:XB;
const nb=TP||R2||t>=TC&&t<26.4?9:1,tb=R1?3:R3?33:99,hb=e(tb)>0&&e(tb)<.62?e(tb)/.62:0;hop=hb?.55*4*hb*(1-hb):0;
let sy=track(x)+hop,sa=slope(x)*(hb?.4:1)+(hb?.12*Math.sin(hb*3.1):0);const jig=(R1||R2||R3)?.012*Math.sin(t*41)*Math.min(1,v/5):0;
// sled
let sx=x;if(CRS||DN){const u=Math.min(2.4,(t-TC)*.6);sx=XB+3.1*Math.min(1,u*1.1);sy=Math.max(track(sx)+.0,track(XB)+2.4*u-3.6*u*u);sa=slope(sx)+Math.min(1,u*1.4)*.0;sled.rotation.set(Math.min(1,u*1.3)*2.7,.5*Math.min(1,u),sa);if(u>=1)sy+=.26}else if(UP){x=lp(13,5.5,cl(e(26.4)/4.5));sx=x+2.0;sy=track(sx);sa=slope(sx);sled.rotation.set(0,0,sa)}else sled.rotation.set(0,0,sa);sled.position.set(sx,sy+jig,0);
CR.forEach((b,i)=>{const c=CP[i];let vis=i<nb;const fall=TP?Math.max(0,DT[i]+.28-t):0;if(TP&&t<DT[i])vis=false;b.visible=vis;if(CRS||DN){const u=(t-TC)*.6,r=rnd(i*7+3),vx=2.2+3.6*r(),vy=2.0+1.0*i*.32+r()*1.6,vz=(r()-.5)*4.2;const x0=XB+c[0],y0=track(XB)+.49+c[1]*.425;let tl=.2;for(;tl<2.6;tl+=.02){const X=x0+vx*tl;if(y0+vy*tl-4.9*tl*tl<hf(X,c[2]+vz*tl)+.2)break}const k=Math.min(u,tl),X=x0+vx*k,Z=c[2]+vz*k;b.position.set(X,u<tl?y0+vy*k-4.9*k*k:hf(X,Z)+.13,Z);b.rotation.set(k*(2+3*r()),k*2*(r()-.5),-k*(2+2.5*r()))}else{const dy=.49+c[1]*.425+fall*fall*42,wb=c[1]*(R2?.018*Math.sin(t*9+i)*cl(v/5):0)+(hb?hop*.12:0);b.position.set(sx+Math.cos(sa)*c[0]-Math.sin(sa)*dy,sy+Math.sin(sa)*c[0]+Math.cos(sa)*dy+jig,c[2]+wb);b.rotation.set(wb*.4,0,sa)}});
sled.updateMatrixWorld(true);lb.getWorldPosition(sv);sg.position.copy(sv);sl.intensity=9+1.2*Math.sin(t*13)*Math.sin(t*7);FL.forEach((f,i)=>{f.position.set(XB,hf(XB,f.z0)-.05,f.z0);const p=f.f.geometry.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,.06*Math.sin(t*6+p.getX(j)*9+i)*(.3-p.getX(j)));p.needsUpdate=true});
// man
const hurt=t<5?.12:t<11?lp(.12,.30,e(5)/6):t<TC?.38:t<26.4?lp(.45,.95,cl(e(TC)/1.4)):lp(.90,.14,sm(e(26.6)/9));
const mo={hurt};let mx,my,mz=0,ry=PIx/2;
if(R1||R2||R3){mx=x-.52*Math.cos(sa)-Math.sin(sa)*.27;my=sy+.27*Math.cos(sa)-.52*Math.sin(sa);const st=R3&&t>36.4?sm(e(36.4)/.8):0;Object.assign(mo,{crouch:lp(1.0+(hb?.35*Math.sin(hb*3.14):0),.15,st),lean:.45*(1-st),lift:.95*(1-st),liftR:.95*(1-st),bend:.35,bendR:.35,nod:-.35*(1-st),pitch:-sa*.55,bal:hb?.4:0,ph:0});ry=PIx/2-1.0*st}
else if(TP){const pt=[5.6,7.3,7.8,9.1,9.6,10.1].reduce((m,q)=>Math.max(m,e01(t,q-.35,q+.12,.25,.3)),0);mx=.62;my=track(.6);Object.assign(mo,{lift:.3+1.5*pt,liftR:.3+1.5*pt,bend:.5,bendR:.5,lean:.10*pt});ry=PIx/2-.25}
else if(CRS){const u=(t-TC)*.6;const tl=1.28,k=Math.min(u,tl);mx=XB-.5+5.6*k;const y0=track(XB)+.4;my=u<tl?y0+4.6*u-4.9*u*u*1.02:track(mx)+.22;my=Math.max(my,track(mx)+.2);Object.assign(mo,{pitch:u<tl?lp(0,PIx*1.5+PIx,u/tl)-PIx*1.0*0:PIx*2.5,roll:0,lift:1.6*Math.sin(u*5),liftR:-1.2*Math.sin(u*4),bal:1.2,crouch:.5*Math.sin(u*6)});if(u>=tl)mx+=1.1*(1-Math.exp(-(u-tl)*3))}
else if(DN){const k=0;mx=XB+7.6;my=track(mx)-.20;ry=PIx/2-1.0;Object.assign(mo,{crouch:1.5,lean:.55,nod:.75,lift:.25,liftR:.25,bend:.3,bendR:.3})}
else{mx=x;my=track(x);ry=-PIx/2;const p=x*PIx/.55;Object.assign(mo,{ph:-p,am:.8,lean:.35,nod:.1,lift:-.35,liftR:-.35,bal:-.1})}
act(t,mx,my,mz,ry,mo);rp1.visible=UP;if(UP){const a=new T.Vector3(mx+.35,my+.92,0),b=new T.Vector3(sx-.80,sy+.24,0),d=b.clone().sub(a);rp1.position.copy(a).addScaledVector(d,.5);rp1.scale.set(1,d.length(),1);rp1.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
spray(t,x,v,(R1||R2||R3)&&!hb);drop(t);jolt(t,3.6,.12);jolt(t,TC,.7,5);jolt(t,TC+2.1,.35,7);jolt(t,33.62,.12);DT.forEach(q=>jolt(t,q+.28,.06,12));if(R1||R2||R3)shake=Math.max(shake,.012*Math.min(1,v/7));
flakes(t,mx,my-1,0,(R1||R2||R3)?1.4:.7);sun(mx,my,0,dn,(t>21&&t<26.4)?-13:-7,(t>21&&t<26.4)?8:17,(t>21&&t<26.4)?3:11);
if(R1)look([x+3.6-.25*t,sy+1.35,4.6],[x-.05,sy+1.05,0],50);
else if(TP)look([4.6-.12*e(5),1.15,5.6],[1.05,lp(1.15,1.5,cl(e(8)/2)),0],47);
else if(t<13.1)look([x+3.2,sy+1.8,5.0],[x-.1,sy+1.35,0],50);
else if(R2)look([XB+3.4,track(XB)+.35,3.0],[XB-3.2,track(XB-2)+1.5,0],52);
else if(CRS)look([XB+7.0+1.5*e(TC),track(XB+3)+.9,8.6],[XB+3.0+1.9*e(TC),track(XB+3)+1.7-.25*e(TC),0],50);
else if(t<21)look([mx+2.7-.08*e(18.4),my+1.15,2.9],[mx-.1,my+1.05,0],45);
else if(t<23.5)look([XB+1.9,track(XB)+.35+.05*e(21),5.4],[XB+.1,track(XB)+.75,0],44);
else if(t<26.4)look([XB+4.4,track(XB)+4.0,19-.4*e(23.5)],[XB+3.8,track(XB)+1.6,0],46);
else if(UP)look([x+.6,my+1.3,6.4],[x+.75,my+1.1,0],45);
else if(t<33.7)look([x+3.7,sy+1.2,4.7],[x-.05,sy+1.1,0],50);
else if(t<36.5)look([x+4.4,sy+1.6,4.6],[x-.2,sy+1.15,0],50);
else{const k=sm(e(36.5)/3);look([x+4.2-.8*k,sy+1.35,5.2-.7*k],[x-.1,sy+1.5,0],45)}}
}
