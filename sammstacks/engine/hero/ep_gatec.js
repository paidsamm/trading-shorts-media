const hf=(x,z)=>.12*hN(x*1.1,z*1.2)*sm((Math.hypot(x,z-1.5)-2.4)/3)+sm((z-9)/10)*.8;terr(hf,-26,26,-26,18,260,240);
{const L=[],r=rnd(36);for(let i=0;i<44;i++){const s=i%2?1:-1;L.push([s*(5.6+r()*16),2.5+r()*10*(i%3?-1.6:.6)-3,1.0+r()*1.5])}forest(L.filter(a=>a[1]<-1.8||Math.abs(a[0])>9),hf)}
// stone wall from instanced blocks, arch and pillars
const st=pbr('snow',.8,.8,{color:'#7b8198',ns:1.9}),GZ=-1.0;{const r=rnd(71),B=[],C=[];for(let y=0;y<12;y++)for(let i=-16;i<=16;i++){const x=i*.92+(y%2)*.46;if(Math.abs(x)<1.95&&y<9)continue;if(Math.abs(x)>14)continue;B.push([[x+(r()-.5)*.04,.2+y*.46,GZ+(r()-.5)*.10],[(r()-.5)*.03,(r()-.5)*.05,(r()-.5)*.03],[.88+.05*r(),.43,.8+.15*r()]])}const g=new RB(1,1,1,3,.07);inst(g,st,B);for(let i=-15;i<=15;i++)C.push([[i*.93,5.72+(i%2?.18:0),GZ],[0,r()*.2,0],[.9,i%2?.5:.25,1.05]]);inst(g,st,C);for(let i=-15;i<=15;i++)C.push();const sn=C.map(c=>[[c[0][0],c[0][1]+c[2][1]*.55,GZ],[0,0,0],[.98,.16,1.12]]);inst(new T.SphereGeometry(.55,14,8),snM,sn)}
[-1,1].forEach(s=>{box(.62,4.5,1.25,st,s*2.05,2.25,GZ,S,.08);box(.8,.22,1.45,st,s*2.05,4.55,GZ,S,.05)});box(5.0,.55,1.3,st,0,4.5,GZ,S,.08);box(5.1,.12,1.4,snM,0,4.82,GZ,S,.05);
// doors
const wd=pbr('wood',.6,2.2,{color:'#e0a688',ns:1.6}),ir=pbr('metal',1.4,1.4,{color:'#9aa0b4',metalness:.8}),DR=[-1,1].map(s=>{const g=grp();g.position.set(s*1.75,0,GZ+.12);for(let i=0;i<5;i++)box(.335,4.15,.16,wd,-s*(.18+i*.342),2.1,0,g,.02);[.7,2.1,3.5].forEach(y=>box(1.68,.17,.06,ir,-s*.86,y,.10,g,.01));const SD=[];[.7,2.1,3.5].forEach(y=>{for(let i=0;i<6;i++)SD.push([[-s*(.12+i*.3),y,.145],[0,0,0],1])});inst(new T.SphereGeometry(.036,10,8),ir,SD,g);return g});
const lk=grp(DR[1]);lk.position.set(-1.62,1.42,.16);box(.34,.46,.07,ir,0,0,0,lk,.03);const kh=box(.05,.12,.02,new T.MeshBasicMaterial({color:'#020204'}),0,-.03,.04,lk,.01);cyl(.045,.045,.02,new T.MeshBasicMaterial({color:'#020204'}),0,.045,.04,lk,16).rotation.x=PIx/2;const lkG=glow('#ffc45e',.9,0);
const dents=[...Array(5)].map((_,i)=>{const X=(i-2)*.16-.05,b=ball(.06,new T.MeshStandardMaterial({color:'#2b1812',roughness:1}),0,1.35+.13*((i*7)%4),.085,DR[X<0?0:1]);b.position.x=X-(X<0?-1.75:1.75);b.scale.set(1,1,.2);b.castShadow=false;return b});
// light behind the gate
const sun2=new T.Mesh(new T.PlaneGeometry(26,16),new T.MeshBasicMaterial({color:'#ffcf8a',fog:false}));{const c=ctex(256,256),q=c.g.createLinearGradient(0,0,0,256);q.addColorStop(0,'#2b2c62');q.addColorStop(.42,'#6d4d80');q.addColorStop(.68,'#d98055');q.addColorStop(.80,'#ffc878');q.addColorStop(1,'#ffd9a0');c.g.fillStyle=q;c.g.fillRect(0,0,256,256);c.t.needsUpdate=true;sun2.material.map=c.t;sun2.material.color.set('#fff')}sun2.position.set(0,5.2,GZ-12);S.add(sun2);const WL_=new T.PointLight('#ffb55e',0,26,1.3);WL_.position.set(0,2.2,GZ-1.2);S.add(WL_);const rays=[0,1,2,3].map(i=>{const m=shaft((i-1.5)*.8,2.1,GZ+.9+i*.4,2.6,5.4,'#ffbe70',0,(i-1.5)*.22);return m}),GG=glow('#ffc070',7,0);
const fill=new T.PointLight('#ffd0a0',16,12,1.4);fill.position.set(.4,3.4,3.4);S.add(fill);
// two braziers for warm light
const BZ=[-1,1].map(s=>{const X=s*2.75,Z=.35;cyl(.05,.06,1.25,ir,X,.62,Z,S,10);cyl(.24,.13,.2,ir,X,1.32,Z,S,16);const f=[0,1,2,3,4].map(i=>{const m=new T.Mesh(new T.ConeGeometry(.10-.012*i,.34+.05*i,10),new T.MeshBasicMaterial({color:['#ff7a1c','#ff9a2e','#ffb540','#ffd777','#ff8a22'][i],transparent:true,opacity:.75,fog:false}));S.add(m);return m});const l=new T.PointLight('#ff9540',14,11,1.6);l.position.set(X,1.75,Z);S.add(l);const g=glow('#ff8f38',2.4,.55);g.position.set(X,1.6,Z);return{X,Z,f,l,g}});
// hammers in his right hand, laid pile, key
const hmr=(s)=>{const g=grp(),w=pbr('wood',1,2,{color:'#c49a80'});cyl(.02*s**.5,.024*s**.5,.95,w,0,.32,0,g,10);box(.15*s,.15*s,.32*s,pbr('metal',1,1,{metalness:.9,color:['#aab0c2','#8d94aa','#6d7388'][Math.round((s-1)/.4)]}),0,.80,0,g,.025);return g},HM=[1,1.4,1.8].map(hmr),HR=grp(man.B.haR);HR.position.set(-.05,-.085,.0);
const gold_=new T.MeshStandardMaterial({color:'#ffcb57',metalness:.9,roughness:.25,emissive:'#ffa21e',emissiveIntensity:.7}),KY=grp();tor(.052,.013,gold_,0,.12,0,KY);cyl(.0115,.0115,.2,gold_,0,-.03,0,KY,12);box(.05,.02,.014,gold_,.028,-.105,0,KY,.003);box(.036,.02,.014,gold_,.022,-.07,0,KY,.003);const KG=glow('#ffc45e',.8,0),KL=new T.PointLight('#ffb040',0,6,1.6);S.add(KL);
const HT_=[4.95,5.9,7.6,8.45,10.0,10.75,11.7,12.5,13.3];
const chip=mkBoom(26,['#6a6d7a','#8d91a2','#4a4d5a','#ffb35a'],15,.07);
TX=[[.25,2.4,'He’d been at this gate|for [two years.]'],[2.7,4.4,'He pushed it.'],[4.65,6.4,'He hit it.'],[6.7,8.8,'He bought|a [bigger hammer.]'],[9.1,11.0,'Then a [bigger one.]'],[11.3,13.6,'Every swing|made him [redder.]'],[13.9,15.6,'Not the gate.'],[16.1,18.2,'The gate is|[consistency.]'],[18.6,20.9,'The hammers are|new [strategies.]'],[21.3,23.0,'So he dropped it.'],[23.4,25.5,'And finally|looked at [himself.]'],[26.0,28.4,'The key was on him|the [whole time.]'],[30.6,33.2,'It’s your [mental game]|that needs the work.'],[33.8,37.3,'Save this before you buy|[another strategy.]']];OF=37.8;
scene=t=>{const op=sm((t-29.9)/2.2),dn=.75*sm((t-30)/4);night(dn,18,90);
let hurt=.12;HT_.forEach((q,i)=>hurt+=.088*sm((t-q-.02)/.22));hurt=lp(hurt,.62,sm((t-29)/5));const heal=sm((t-25.6)/3.5);
const sw=HT_.reduce((a,q)=>{const e=t-q;return e>-.75&&e<.55?(e<-.16?{k:sm((e+.75)/.5)}:e<0?{k:1-ei((e+.16)/.16)*1.0}:{k:0,r:Math.exp(-e*8)}):a},{k:0,r:0});
const push=e01(t,2.6,4.35,.35,.3),stg=t<6.55?0:t<9.0?1:2,hold=t>4.5&&t<21.6,walkIn=sm((t-28.3)/1.0);
let x=.18,z=.72,ry=PIx-.06,o={hurt,heal,pulse:.6*(sw.r||0)+.25*heal};
if(t<2.6)Object.assign(o,{nod:.32,lean:.05,bend:.15,bendR:.15});
else if(t<4.5){z=lp(.72,.32,push);Object.assign(o,{lift:1.35*push,liftR:1.35*push,bend:.25,bendR:.25,lean:.42*push,nod:-.12*push+.012*Math.sin(t*38)*push,am:.45*push,ph:.9+.03*Math.sin(t*30)*push,bal:-.1})}
else if(t<21.6){const tir=sm((t-13.6)/.8);z=.78;Object.assign(o,{liftR:lp(.75,2.75,sw.k)-.55*tir,lift:lp(.72,2.3,sw.k)-.45*tir,bend:.35+.3*sw.k,bendR:.35+.3*sw.k,lean:.18-.28*sw.k+.10*(sw.r||0)+.22*tir,twist:.35*sw.k,bal:-.3,crouch:.12*(1-sw.k)+.10*tir*Math.abs(Math.sin(t*2.7)),nod:.05+.45*tir,am:.30,ph:.8})}
else if(t<28.25){const lo=sm((t-22.9)/.7),re=sm((t-25.5)/.8),out=sm((t-26.7)/.9);z=.95;ry=lp(PIx-.06,.42,sm((t-22.0)/1.1));Object.assign(o,{nod:.62*lo-.15*out,lean:.10*lo,lift:.1,bend:.1,liftR:1.15*re-.10*out,bendR:.95*re-.55*out,bal:-.22*re,turn:-.1})}
else{ry=lp(.42,PIx-.02,sm((t-28.25)/.7));z=lp(.95,.42,walkIn);x=lp(.18,.30,walkIn);const un=1-sm((t-29.8)/.5);Object.assign(o,{liftR:1.35*walkIn*un,bendR:.25,bal:-.12*un,am:.5*(walkIn>0&&walkIn<1?1:0),ph:t*6,nod:.05});if(t>31){const w=t-31;z=lp(.42,-.05,cl(w/2.4));x=lp(.30,0,cl(w/2));o.am=.6*(1-sm((w-2)/.5));o.ph=w*4.4;if(t>33.4){ry=lp(PIx-.02,.18+PIx*2-0*2-PIx*2,sm((t-33.4)/1.1));z=lp(-.05,.35,sm((t-33.4)/1))}}}
act(t,x,hf(x,z)+.01,z,ry,o);
HM.forEach((h,i)=>{const cur=hold&&i==stg;if(cur){if(h.parent!==HR)HR.add(h);h.position.set(0,-.02,0);h.rotation.set(1.45-.5*sw.k,0,.1);h.visible=true}else{const laid=(i<stg&&t<21.6)||t>=21.6;if(h.parent!==S)S.add(h);h.visible=laid;const e=t-21.6;if(i==2&&e>=0){const k=cl(e/.42);h.position.set(-.45,lp(1.15,.10,k*k),.75);h.rotation.set(lp(1.0,PIx/2,k),0,1.2*k)}else{h.position.set(i?1.25:-1.35,hf(1,1)+(i?.10:.07),1.15+i*.25);h.rotation.set(PIx/2,0,i?.7:-.9)}}});
HT_.forEach((q,i)=>{jolt(t,q,.10+.035*(i>2)+.05*(i>4),8);fl(t,q,.05)});{let q=HT_.filter(q=>t>=q).pop();if(q!=null&&t-q<1.4)chip.go(t-q,x-.05,1.35,z-.1,1.5,3.2,.02,1.4);else chip.go(-1,0,0,0)}dents.forEach((d,i)=>d.visible=t>HT_[Math.min(8,i*2)]);
// key
const co=sm((t-25.6)/.9),oo=sm((t-26.7)/.9),kv=new T.Vector3(),hv=new T.Vector3();man.B.chest.getWorldPosition(kv);const fwd=new T.Vector3(Math.sin(ry),0,Math.cos(ry));kv.addScaledVector(fwd,.115).add(new T.Vector3(0,.06,0));man.B.haR.getWorldPosition(hv);hv.addScaledVector(fwd,.09).add(new T.Vector3(0,-.04,0));const kp=t<28.25?kv.clone().addScaledVector(fwd,.20*oo).lerp(hv.clone().addScaledVector(fwd,.06).add(new T.Vector3(0,.10,0)),oo*.5):hv;const inl=sm((t-29.0)/.35);if(t>28.8){lk.getWorldPosition(hv);kp.lerp(hv.add(new T.Vector3(0,0,.13)),inl)}
KY.visible=t>25.5&&t<30.6;KY.position.copy(kp);KY.scale.setScalar(.92*co+.001);KY.rotation.set(t>28.8?lp(0,PIx/2,inl):0,t<28.4?ry+.5*Math.sin(t*1.6):0,t>29.4?1.4*sm((t-29.4)/.35):0);KG.position.copy(kp);KG.material.opacity=(t<30.6?1:0)*co*.75;KG.scale.setScalar(.55+.6*co+.06*Math.sin(t*5));KL.position.copy(kp).addScaledVector(fwd,.2);KL.intensity=(t<30.6?1:0)*co*4.5;const pre=e01(t,23.3,25.7,.8,.4);if(pre>0){KG.position.copy(kv);KG.material.opacity=Math.max(KG.material.opacity,.45*pre*(.75+.25*Math.sin(t*6)))}
DR.forEach((d,i)=>{d.rotation.y=(i?1:-1)*1.35*op});sun2.visible=t>29.6;WL_.intensity=34*op;GG.position.set(0,2.0,GZ-1);GG.material.opacity=.20*op;rays.forEach((r,i)=>r.material.opacity=op*(.10+.03*Math.sin(t*.9+i)));lkG.material.opacity=0;
BZ.forEach((b,j)=>{b.f.forEach((m,i)=>{m.position.set(b.X+.05*Math.sin(t*7+i*2+j),1.55+.03*i+.03*Math.sin(t*11+i),b.Z+.05*Math.cos(t*6+i*3));m.scale.set(1,.8+.35*Math.sin(t*13+i*1.7+j)**2,1);m.rotation.z=.15*Math.sin(t*8+i)});b.l.intensity=13+2*Math.sin(t*15+j)*Math.sin(t*6.3)});
flakes(t,0,0,1,.5);sun(0,0,0,dn,-6,15,11);moon.position.set(-9,40,-125);mg.position.set(-9,40,-124);
const e=a=>t-a;
if(t<2.55)look([.6,1.5,7.6-.3*t],[.05,2.35,0],48);
else if(t<4.5)look([2.3,1.5,2.3],[.1,1.35,-.1],50);
else if(t<6.55)look([-2.4,1.45,2.9],[.15,1.45,0],50);
else if(t<9.0)look([2.6,1.05,3.0],[.05,1.5,.1],52);
else if(t<11.15)look([-1.9,2.5,3.2],[.15,1.35,0],52);
else if(t<13.75)look([1.9-.1*e(11.15),1.5,.55],[.05,1.86,.72],54);
else if(t<15.9)look([-1.1,1.55,2.1],[-.05,1.42,-.8],46);
else if(t<21.2)look([.9-.1*e(15.9),1.7,7.2-.16*e(15.9)],[.05,2.3,0],47);
else if(t<23.1)look([-1.9,.7,3.7],[-.05,1.55,.6],50);
else if(t<28.2){const k=sm(e(23.1)/3.6);look([.75,1.6,3.55-.85*k],[.2,1.86,.9],48)}
else if(t<30.2)look([1.55,1.65,1.5],[.12,1.45,-.7],50);
else if(t<33.5)look([.35,1.55,5.6+.35*e(30.2)],[0,2.05,-.6],48);
else{const k=sm(e(33.5)/3);look([.25,1.5,4.4-.5*k],[0,1.95,0],47)}}
}
