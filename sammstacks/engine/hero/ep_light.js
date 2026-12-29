// trail along +x at z=0; cliff edge at z=ZC in front of the forest, on the +z side
const ZC=-15,hf=(x,z)=>{const d=z-ZC+1.1*Math.sin(x*.7)+.5*Math.sin(x*1.9),c=sm(-d/1.3);return lp(.16*hN(x*1.2,z*1.2)*sm((Math.abs(z)-.7)/1.5)-.05*Math.exp(-((z/.6)**2)),-34+2*hN(x,z),Math.pow(c,.6))+(z>4?sm((z-6)/8)*1.6:0)};
terr(hf,-26,46,-62,14,300,320);{const L=[],r=rnd(52);for(let i=0;i<64;i++){const x=-24+r()*66,z=-2.2-r()*10.5;if(Math.abs(x-(9+(-z)*.45))<2.7)continue;L.push([x,z,.75+r()*.8])}for(let i=0;i<18;i++)L.push([-22+r()*60,7+r()*5,.9+r()*.8]);forest(L,hf)}
const mist=[...Array(10)].map((_,i)=>{const g=glow('#6f8fe0',22,.09);g.position.set(-2+i*4,-19-(i%3)*4,-26-(i%4)*4);return g});
// trail posts with small flags
const fg=[-8,-3,2,7,12,17,22,27].map((x,i)=>{const g=grp();cyl(.022,.028,1.0,pbr('wood',1,2,{color:'#c49a80'}),0,.5,0,g,8);const f=new T.Mesh(new T.PlaneGeometry(.42,.24,10,4),pbr('cloth',1,1,{color:'#ff8a2a',emissive:'#a34a10',emissiveIntensity:.5,side:T.DoubleSide}));f.position.set(-.22,.86,0);g.add(f);g.f=f;g.position.set(x,hf(x,-.95),-.95);return g});
// the light: a green candle of light with a trail
const GC='#3dff9e',gl0=glow(GC,3.6,.95),gl1=glow('#eafff4',.9,1),gp=new T.PointLight(GC,16,14,1.5);S.add(gp);const cdl=box(.12,.42,.12,new T.MeshBasicMaterial({color:new T.Color(GC).multiplyScalar(1.7),fog:false}),0,0,0,S,.02),wick=box(.02,.8,.02,new T.MeshBasicMaterial({color:new T.Color(GC).multiplyScalar(1.7),fog:false}),0,0,0,S,.005);cdl.castShadow=wick.castShadow=false;const tail=[...Array(22)].map(()=>glow(GC,1,.4));
const ledge=(()=>{const g=new T.IcosahedronGeometry(1,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),q=1+.2*Math.sin(a*4+1)*Math.cos(c*3)+.1*Math.sin(b*7);p.setXYZ(i,a*q,b*q,c*q)}g.computeVertexNormals();return g})();
const XE=16.4,ZE=-14.6;const lip=new T.Mesh(ledge,pbr('snow',2,1,{ns:.9}));lip.scale.set(2.6,.5,1.2);lip.position.set(XE,-.42,ZE+.75);lip.castShadow=lip.receiveShadow=true;S.add(lip);const rockw=new T.Mesh(ledge,pbr('snow',2,3,{color:'#4b5270',ns:2}));rockw.scale.set(3.4,7,1.5);rockw.position.set(XE,-10.6,ZE+.95);rockw.receiveShadow=true;S.add(rockw);
// positions of the light: [t,x,y,z]
const LP=[[0,17.6,1.5,-12.6],[2.3,13.2,3.4,-8],[2.31,-7,1.3,-.3],[4.4,8,1.5,-.4],[6.6,10.5,1.5,-3.2],[6.61,10.6,1.5,-3.4],[8.6,11.5,1.6,-5.4],[9.4,14.5,1.5,-6.0],[11.0,14.6,1.6,-9.5],[13,16.2,1.7,-13],[14.2,16.8,2.3,-18],[16,17.5,3,-27],[19.5,18,5,-44],[21.6,18,9,-60],[21.61,-9,1.4,-1.7],[24.6,30,1.7,-1.9],[25.4,34,1.8,-2],[25.41,-6,2.2,-.2],[28.6,1.05,1.55,.1],[60,1.05,1.55,.1]];
const lpv=t=>{let i=0;while(i<LP.length-2&&t>=LP[i+1][0])i++;const a=LP[i],b=LP[i+1],u=cl((t-a[0])/(b[0]-a[0])),k=t>25.4?1-Math.pow(1-u,2.2):u;return[1,2,3].map(j=>lp(a[j],b[j],k)+(j==2?.14*Math.sin(t*5):j==3?.12*Math.sin(t*3.7):0))};
// his path [t,x,z]
const MP=[[2.31,-.6,0],[4.5,-.5,0],[6.6,4.2,-.2],[6.61,6.2,-.9],[8.9,9.6,-3.4],[11.3,12.8,-7.4],[13.2,15.2,-12.2],[13.9,16.2,-14.3],[60,16.2,-14.3]],mv=t=>{let i=0;while(i<MP.length-2&&t>=MP[i+1][0])i++;const a=MP[i],b=MP[i+1],u=cl((t-a[0])/(b[0]-a[0]));return[lp(a[1],b[1],u),lp(a[2],b[2],u)]};
const drop=dropper([[7.2,7.4,.1,-1.6,4,.05],[10.6,11.8,.1,-6.2,6,.05],[13.6,16,0,-14.6,12,-30]]);
TX=[[-.9,2.15,'He chased|a [green light.]'],[2.5,4.4,'It was already|[gone.]'],[4.7,6.5,'He ran [anyway.]'],[6.8,8.7,'It turned.|He turned [too late.]'],[8.95,11.0,'Every time he got there,|it had [already left.]'],[11.3,13.0,'Off the trail.|[Faster.]'],[13.3,15.2,'Then there was|[no ground.]'],[16.0,17.6,'Right on [his butt.]'],[18.3,20.1,'That one [hurt.]'],[20.5,22.9,'By the time you see it run,|[it already ran.]'],[23.4,26.0,'He climbed back to|[his own trail.]'],[26.6,28.4,'Another one flew by.'],[28.7,30.1,'He [let it go.]'],[30.6,32.8,'Then one came|[to him.]'],[33.3,35.5,'There’s always|[another one.]'],[35.8,38.4,'Send this to the friend|who [chases every candle.]']];OF=38.6;
const scene0=t=>{const dn=sm((t-24)/7);night(dn,20,90);const e=a=>t-a,L=lpv(t);let x,y,z,ry,mo={},hurt;
const hang=t<2.31||t>=13.9&&t<18.4,climb=t>=18.4&&t<21.5,trail=t>=21.5;hurt=t<2.31?.9:t<4.6?.12:t<14?lp(.15,.9,cl(e(4.6)/9)):t<18.4?.92:lp(.92,.12,sm(e(18.4)/9));
if(hang){const s=.10*Math.sin(t*2.3),dp=t>=13.9&&t<14.5?lp(1.6,0,cl(e(13.9)/.5)**2):0;x=XE;z=ZE-.42;y=-2.08+dp;ry=PIx;const k=t<2.31?0:0;ry=.0;mo={lift:3.0,liftR:(t>1.0&&t<2.0)?lp(3.0,1.6,e01(t,1.0,1.8,.12,.3)):3.0,bend:.05,bendR:.05,ph:t*4.2,am:.35,bal:-.05,nod:-.3,roll:s};ry=PIx+.35;}
else if(climb){const k=sm(e(18.4)/2.4);x=XE;z=lp(ZE-.42,ZE+1.5,sm((k-.5)/.5));y=lp(-2.08,hf(XE,ZE+1.7)+.05,sm(k*1.6));ry=PIx+.35-.0;ry=0;ry=.2;ry=PIx*0+.2;mo={lift:lp(3,.2,k)+.3*Math.sin(t*7)*(1-k),liftR:lp(3,.2,k)-.3*Math.sin(t*7)*(1-k),bend:.8*Math.sin(PIx*k),bendR:.8*Math.sin(PIx*k),crouch:1.1*Math.sin(PIx*k),lean:.5*Math.sin(PIx*k),ph:t*5,am:.5*(1-k)}}
else if(trail){x=t<25.4?.2:0;z=0;y=hf(x,z)+.02;const gz=e01(t,22,24.6,.4,.5),rc=sm(e(26.8)/1.4);ry=t<25.4?lp(-.4,PIx/2-.2,sm(e(22.2)/1.4)):lp(PIx/2-.2,PIx/2-.75,sm(e(25.4)/.5));mo={am:0,nod:-.1,turn:t<25.4?-.4*gz+.2:0,lift:1.35*rc,bend:.15*rc}}
else{const m=mv(t),q=mv(t+.06),v=Math.hypot(q[0]-m[0],q[1]-m[1])/.06;x=m[0];z=m[1];y=hf(x,z)+.02;const stp=t<4.6;ry=stp?lp(-1.2,PIx/2,sm(e(2.5)/.9)):Math.atan2(q[0]-m[0],q[1]-m[1]);mo={ph:t*(stp?0:9.2),am:stp?0:1.35,lean:stp?.05:.42,lift:stp?1.3*e01(t,3.0,4.3):.2,liftR:.2,bend:stp?.1:.7,bendR:.7,nod:stp?-.1:-.2};if(!stp)jolt(t,Math.floor(t*2.93)/2.93,.05,12)}
act(t,x,y,z,ry,{...mo,hurt});
const vis=!(t>=25.3&&t<25.41);cdl.visible=wick.visible=vis;gl0.position.set(...L);gl1.position.set(...L);gp.position.set(L[0],L[1],L[2]);gp.intensity=t>25.4?3:15;cdl.position.set(...L);wick.position.set(...L);cdl.rotation.set(t*2,t*3,0);if(t>28){cdl.rotation.set(0,t*1.2,0)}wick.rotation.copy(cdl.rotation);gl0.material.opacity=vis?(t>25.4?.38:.8):0;gl0.scale.setScalar(t>25.4?1.5:2.6+.3*Math.sin(t*17));gl1.scale.setScalar(t>25.4?.5:.9);
tail.forEach((g,i)=>{const q=t-(i+1)*.028,ok=!LP.some((a,j)=>j&&a[0]-LP[j-1][0]<.02&&q<a[0]&&t>=a[0])&&q>0,p=lpv(q);g.position.set(...p);g.material.opacity=ok&&vis?.42*(1-i/22):0;g.scale.setScalar(1.7*(1-i/26))});
fg.forEach((f,i)=>{const p=f.f.geometry.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,.05*Math.sin(t*6+p.getX(j)*9+i)*(.2-p.getX(j)));p.needsUpdate=true});mist.forEach((m,i)=>{m.position.x=-2+i*4+1.5*Math.sin(t*.12+i)});
jolt(t,13.95,.5,5);jolt(t,1.0,.2,6);drop(t);flakes(t,x,y-1,z,t>=4.6&&t<13.9?1.6:.7);sun(x,Math.max(y,-1),z,dn,6,16,9);if(hang||climb){key.position.set(x+5,14,z-14);key.target.position.set(x,y+1,z)}
if(t<2.31)look([XE+1.7-.15*t,-.1+.05*t,ZE-5.4],[XE-.05,-.75,ZE],52);
else if(t<4.6)look([1.9,1.7,5.4],[.5,1.15,-.2],50);
else if(t<6.61)look([x+3.6,1.35,4.2],[x+.5,1.15,-.2],50);
else if(t<8.8)look([x-2.6,2.0,z+4.6],[x+1.1,1.1,z-1],52);
else if(t<11.2)look([x-2.0,2.1,z+4.4],[x+.9,1.05,z-1.2],52);
else if(t<13.25)look([x+1.8,1.2,z-4.2],[x,1.15,z+.2],54);
else if(t<15.4)look([XE+6.5,1.2,ZE-8.5],[XE+.2,-1.1,ZE],52);
else if(t<18.4)look([XE-1.6,-.15,ZE-4.6+.1*e(15.4)],[XE+.05,-.7,ZE],50);
else if(t<21.5)look([XE+2.8,1.3,ZE-5.0],[XE,-.1,ZE+.6],52);
else if(t<25.35)look([2.5,1.55,5.6-.1*e(21.5)],[.35,1.2,-.4],50);
else if(t<30.9)look([2.3-.1*e(25.4),1.75,4.7-.12*e(25.4)],[.45,1.3,-.1],48);
else{const k=sm(e(30.9)/3);look([1.75-.3*k,1.75,4.0+1.0*k],[.35,1.3,-.1],48)}}

// the shelf he lands on
const SX=XE+.3,SY=-6.4,SZ=ZE-3.0;{const m=new T.Mesh(ledge,pbr('snow',3,2,{ns:1}));m.scale.set(5.2,1.0,2.5);m.position.set(SX,SY-.93,SZ+.3);m.castShadow=m.receiveShadow=true;S.add(m);const fl=new T.Mesh(new T.CylinderGeometry(2.0,2.3,.5,40),pbr('snow',2,2,{ns:1}));fl.position.set(SX,SY-.25,SZ+.25);fl.scale.set(1.7,1,.95);fl.receiveShadow=true;S.add(fl);const w=new T.Mesh(ledge,pbr('snow',2,3,{color:'#4b5270',ns:2}));w.scale.set(5.4,9,2.4);w.position.set(SX,SY-9.4,SZ+.9);S.add(w)}
const dropL=dropper([[15.72,SX,SY+.1,SZ,16,SY]]),pf=[...Array(12)].map(()=>glow('#dfe8ff',1,0)),ow=glow('#ff2f45',.7,0);
const fallS=t=>{const e=a=>t-a,B=man.B,TL=14.55,TI=15.7;night(0,20,90);const L=[17.5,3,-27];let x,y,z,ry,o={},sit=0;
const edge=t<TL,air=t>=TL&&t<TI;
if(edge){const k=e(13.9);x=XE;z=-14.35-.18*Math.sin(k*9)*0;y=hf(XE,-14.3)+.06;y=Math.max(y,-.02);ry=2.7;o={bal:1.5,lean:.25*Math.sin(k*13),ph:t*16,am:.35,lift:.5*Math.sin(t*17),liftR:-.5*Math.sin(t*17),pitch:.10+.16*k*k*2}}
else if(air){const u=e(TL)/(TI-TL);x=lp(XE,SX,u);z=lp(-14.45,SZ,Math.min(1,u*1.25));y=lp(0,SY-.70,u*u);ry=2.7+.2*u;sit=sm((u-.35)/.5);o={bal:1.3,lift:2.0+.9*Math.sin(t*21),liftR:2.0-.9*Math.sin(t*21),ph:t*17,am:.7*(1-sit),lean:-.2,nod:-.3,pitch:-.18*Math.sin(u*PIx)}}
else{x=SX;z=SZ;const bn=.16*Math.exp(-e(TI)*6)*Math.abs(Math.sin(e(TI)*13)),up=sm(e(17.35)/1.0),tn=sm(e(17.9)/.75);sit=1-up;ry=lp(2.9,.95,tn);y=lp(SY-.70,SY,sm(e(17.35)/.95))+bn;
const rub=sm(e(18.2)/.4),rb=Math.sin(t*15),hop=rub*(1-sm(e(20.6)/.6));y+=.045*hop*Math.abs(Math.sin(t*7.5));
o={lean:lp(-.34,.52,up)*(1-0)+.45*Math.sin(PIx*up)-.0,crouch:1.0*Math.sin(PIx*up)+.10*rub,nod:lp(.15,.12,up)-.55*sm(e(21)/.7),turn:.85*rub*(1-sm(e(21)/.7))+.2*sm(e(21)/.7),lift:lp(-.55,-.20-.15*rb*rub,up),liftR:lp(-.55,-.20+.15*rb*rub,up),bend:lp(-.1,.12+.12*rb*rub,up),bendR:lp(-.1,.12-.12*rb*rub,up),bal:lp(.25,-.10-.42*rub,up),roll:.06*hop*Math.sin(t*7.5),ph:t*7.5,am:.16*hop,tilt:.25*rub*(1-sm(e(21)/.7))}}
hemi.intensity=t>TI?.75:.4;act(t,x,y,z,ry,{...o,hurt:.93});
if(sit>0){['L','R'].forEach((q,i)=>{B['hp'+q].rotation.x=lp(B['hp'+q].rotation.x,-1.42,sit);B['hp'+q].rotation.z=(i?-1:1)*.16*sit;B['kn'+q].rotation.x=lp(B['kn'+q].rotation.x,.55+(air?.5*Math.sin(t*19+i*2):0),sit);B['an'+q].rotation.x=lp(B['an'+q].rotation.x,-.1,sit)})}else['L','R'].forEach(q=>B['hp'+q].rotation.z=0);
[cdl,wick].forEach(m=>{m.visible=true;m.position.set(...L);m.rotation.set(t*2,t*3,0)});gl0.position.set(...L);gl1.position.set(...L);gp.position.set(...L);gl0.material.opacity=.7;gl0.scale.setScalar(2.6);gl1.scale.setScalar(.9);gp.intensity=6;tail.forEach(g=>g.material.opacity=0);
pf.forEach((p,i)=>{const u=e(TI),a=i/12*PI2;if(u<0||u>1.3){p.material.opacity=0;return}const r=.4+1.9*(1-Math.exp(-u*3));p.position.set(SX+Math.cos(a)*r,SY+.15+.35*u,SZ+Math.sin(a)*r*.8);p.scale.setScalar(.7+1.6*u);p.material.opacity=.42*(1-u/1.3)});
{const k=e01(t,18.2,21.4,.3,.6),v=.5+.5*Math.sin(t*8);const hp_=new T.Vector3();man.B.hip.getWorldPosition(hp_);ow.position.set(hp_.x-Math.sin(ry)*.20,hp_.y-.05,hp_.z-Math.cos(ry)*.20);ow.scale.setScalar(.45+.35*v);ow.material.opacity=k*(.25+.45*v)}
jolt(t,TI,.8,5);dropL(t);flakes(t,x,Math.max(y,-7),z,.8);sun(x,y,z,0,5,14,-14);key.position.set(x+5,y+13,z-13);key.target.position.set(x,y+1,z);
mist.forEach((m,i)=>{m.position.x=-2+i*4});
if(edge)look([XE+3.6,1.35,ZE-5.2],[XE-.1,1.05,-14.4],52);
else if(air){look([XE+3.0,lp(-1.2,SY+1.5,sm(e(TL)/1.15)),SZ-5.4],[x,lp(y+1.0,SY+1.0,sm(e(15.2)/.5)),z],56)}
else if(t<17.3)look([SX+1.5,SY+1.05,SZ-4.3+.1*e(TI)],[SX,SY+.85,SZ],50);
else if(t<20.35)look([SX-1.2+.06*e(17.3),SY+1.1,SZ-lp(4.0,3.1,sm(e(18)/.8))],[SX+.05,SY+lp(1.15,1.2,sm(e(18)/.8)),SZ],48);
else{const k=sm(e(20.35)/2.4);look([SX-1.0,SY+1.0-.25*k,SZ-4.5-.3*k],[SX+.1,SY+1.45+.15*k,SZ],52)}};
scene=t=>{pf.forEach(p=>p.material.opacity=0);ow.material.opacity=0;const st=t<2.31?14.5+t*.98:t;if(t<2.31||(t>=13.9&&t<23.2))fallS(st);else{['L','R'].forEach(q=>man.B['hp'+q].rotation.z=0);dropL(0);scene0(t<13.9?t:t-4.8)}};
}
