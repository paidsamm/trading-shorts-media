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

// ---- cannon, muzzle at MX pointing +x
const CNX=-6.2,MZ=CNX+2.75,irn=met('#4a5168',2,1,{metalness:.85}),brs=met('#d9a24a',1,1,{metalness:.95}),can=grp();can.position.set(CNX,1.28,0);{const pr=[[0,-1.5],[.18,-1.46],[.24,-1.3],[.16,-1.22],[.50,-1.12],[.56,-.8],[.55,-.2],[.47,.2],[.44,1.6],[.42,2.35],[.54,2.45],[.56,2.68],[.40,2.75],[.36,2.75],[.36,1.2]].map(a=>new T.Vector2(...a));const m=new T.Mesh(new T.LatheGeometry(pr,44),irn);m.rotation.z=-PIx/2;m.castShadow=m.receiveShadow=true;irn.side=T.DoubleSide;can.add(m);[[-.85,.60],[.25,.51],[1.5,.47]].forEach(([x,r])=>{const t=new T.Mesh(new T.TorusGeometry(r-.02,.045,10,40),brs);t.rotation.y=PIx/2;t.position.x=x;can.add(t)});const b=new T.Mesh(new T.CircleGeometry(.36,32),new T.MeshBasicMaterial({color:'#04050a'}));b.rotation.y=PIx/2;b.position.x=1.6;can.add(b)}
[-1,1].forEach(s=>{const w=grp();w.position.set(CNX-.05,.82,s*.72);const wd=pbr('wood',1,1,{color:'#b98a72'}),t=new T.Mesh(new T.TorusGeometry(.74,.085,12,44),wd);t.castShadow=true;w.add(t);for(let i=0;i<8;i++){const p=box(1.36,.07,.06,wd,0,0,0,w,.01);p.rotation.z=i*PIx/8}const h=cyl(.14,.14,.16,brs,0,0,0,w,18);h.rotation.x=PIx/2});{const b=box(2.7,.26,.5,pbr('wood',2,1,{color:'#a5735c'}),CNX-1.05,.62,0,S,.03);b.rotation.z=.32}
const fuse=[...Array(12)].map((_,i)=>ball(.022,new T.MeshStandardMaterial({color:'#e9dcc0'}),CNX-.95-.03*i,1.95+.05*i-.004*i*i,.02*Math.sin(i),S)),sp=glow('#ffd27a',.9,0),sp2=glow('#ff7a2a',1.8,0),spl=new T.PointLight('#ffb347',0,6,1.6);S.add(spl);
const shot=ball(.33,met('#20242f',1,1,{metalness:.8}),0,-50,0);const fl=glow('#ffd9a0',9,0),fl2=glow('#ff8a3a',14,0),fll=new T.PointLight('#ffb45a',0,30,1.2);fll.position.set(MZ+.6,1.4,.6);S.add(fll);const smk=[...Array(34)].map(()=>glow('#b9c2dd',1,0));
// brick wall with something green behind it
const WX=13.5,BW=16,BH=13,bm=new T.InstancedMesh(new RB(.42,.40,.80,2,.03),pbr('snow',.6,.6,{ns:1.5}),BW*BH+0),rb=rnd(66),BR_=[...Array(BW*BH)].map((_,i)=>{const r=Math.floor(i/BW),c=i%BW;return{z:-6.6+c*.83+(r%2?.41:0),y:.21+r*.42,q:[rb(),rb(),rb()]}});bm.castShadow=bm.receiveShadow=true;bm.frustumCulled=false;S.add(bm);{const c=new T.Color();BR_.forEach((b,i)=>bm.setColorAt(i,c.setHSL(.03+b.q[0]*.02,.30,.34+.14*b.q[1])))}
{const gd=box(.05,5,6,new T.MeshBasicMaterial({color:new T.Color('#5fe0a4').multiplyScalar(.8),fog:false}),WX+2.2,2.4,0);gd.castShadow=false}const ggl=glow('#6dffb0',8,.5);ggl.position.set(WX+1.6,1.6,0);const grl=new T.PointLight('#6dffb0',40,13,1.4);grl.position.set(WX+.9,1.6,0);S.add(grl);
const N=30,cr=crowd(N,[{},{ph:0},{aL:2.4,aR:2.4,eB:1.6}]),q_=rnd(31),CR=[...Array(N)].map((_,i)=>({x:-9.4-Math.floor(i/10)*1.0-q_()*.3,z:-4.4+(i%10)*.98+q_()*.3,r:q_(),k:.96+q_()*.1}));
const B1=10.75,B2=22.25,drop=dropper([[B1+.03,-2.4,.2,0,16,0],[B1+1.15,6.6,.1,0,14,0]]);
TX=[[-.9,2.2,'It fires|at [8:30.]'],[2.5,4.3,'It fires at 8:30|[every month.]'],[4.6,6.4,'Everybody|[knows that.]'],[6.7,8.5,'He stood|[in front of it.]'],[8.8,10.5,'“What if it [misses?]”'],[11.9,13.0,'It [didn’t.]'],[13.3,15.2,'Down $900.|[In one second.]'],[15.5,17.3,'It wasn’t a surprise.|It was [on the calendar.]'],[17.8,19.7,'Next month.|[Same cannon.]'],[20.0,21.9,'This time he|[stood behind it.]'],[24.0,25.9,'He waited for|the [smoke.]'],[26.3,28.7,'Then he walked through|the [hole it made.]'],[29.2,31.3,'Check the calendar|[every morning.]'],[31.6,34.1,'Send this to the one who|[trades the news.]']];OF=34.3;
scene=t=>{const e=a=>t-a,d2=t>=17.55,dn=d2?.2+.7*sm(e(23.5)/7):0;night(dn,26,90);indoor();moon.visible=stars.visible=dn<.5;S.fog.color.lerp(new T.Color('#2a3260'),1-dn);
const TB_=d2?B2:B1,u=t-TB_,boomed=u>=0;let x=-1.7,y=0,z=0,ry=-PIx/2,o={},sit=0,hurt=t<2.35?.35:t<B1?lp(.12,.4,cl(e(4)/6.5)):t<17.55?.95:lp(.7,.12,sm(e(18)/9));
if(t<2.35){o={nod:-.05,crouch:.12,bal:.25,lift:.35,liftR:.35,lean:-.1}}
else if(t<B1){const k=e01(t,8.8,B1,.4,.01);o={nod:-.08,turn:t<6.6?.5*Math.sin(t*1.4):0,bal:.05+.2*k,crouch:.14*k,lift:.05+.7*k*0,lean:-.05*k,tilt:.12*k,roll:.012*Math.sin(t*31)*k}}
else if(t<17.55){const v=e(B1),F=1.12;if(v<F){const q=v/F;x=lp(-1.7,6.6,1-(1-q)**1.4);y=3.4*4*q*(1-q)*.78+.3*(1-q)*sm(v/.05);sit=sm((q-.55)/.4);o={pitch:-PIx*2*sm(q/.8)*1.0,bal:1.2,lift:2.2+.6*Math.sin(t*23),liftR:2.2-.6*Math.sin(t*23),ph:t*19,am:.8*(1-sit)}}
else{const w=v-F,up=sm(e(15.35)/1.1);x=6.6+1.1*(1-Math.exp(-w*3));sit=1-up;y=.10*Math.exp(-w*6)*Math.abs(Math.sin(w*13));o={lean:-.25*sit+.18*up,bal:.25,lift:-.5*sit+.1*up,liftR:-.5*sit+.1*up,crouch:Math.sin(PIx*up)*.9,nod:lp(.15,.45,sm(e(15.2)/.6))};ry=-PIx/2+.5}}
else if(t<26.1){x=CNX-2.9;z=1.35;ry=PIx/2-.35*(t<20?1:1-sm(e(20)/.6));o={nod:0,turn:t<19.8?-.35:0};if(t>B2-1.2&&t<B2+1.2){const k=e01(t,B2-1.1,B2+.8,.35,.5);o={lift:2.35*k,liftR:2.35*k,bend:1.75*k,bendR:1.75*k,crouch:.22*k,lean:.12*k,nod:.15*k}}}
else if(t<31.4){const w=e(26.1);x=t<29?lp(7.6,11.6,cl(w/2.9)):lp(11.6,WX+.75,cl(e(29)/1.4));o={ph:x*PIx/.68,am:t<30.4?.62:0};ry=PIx/2;y=t>29.2?.06:0}
else{x=WX+.72;ry=lp(PIx/2,-PIx/2,sm(e(31.4)/.7));y=.06;o={nod:.02}}
if(sit>0)y-=.80*sit*(t-B1>1.12?1:0);act(t,x,y,z,ry,{...o,hurt});const B=man.B;['L','R'].forEach((q,i)=>{if(sit>0){B['hp'+q].rotation.x=lp(B['hp'+q].rotation.x,-1.42,sit);B['hp'+q].rotation.z=(i?-1:1)*.16*sit;B['kn'+q].rotation.x=lp(B['kn'+q].rotation.x,.4,sit)}else B['hp'+q].rotation.z=0});
const mn=!d2?(t<B1?'8:29':'8:30'):t<B2?'8:29':'8:30';clock(mn,mn=='8:29'?'#ffb347':'#ff4a4a');cL.color.set(mn=='8:29'?'#ffb347':'#ff5a4a');
// fuse and shot
const T0=d2?18.6:t<2.35?-6:4.6,bq=boomed?1:cl((t-T0)/(TB_-T0)),n0=Math.floor((1-bq)*12);fuse.forEach((f,i)=>f.visible=i<n0+0);{const i=Math.max(0,Math.min(11,n0)),f=fuse[i].position,on=!boomed&&t>T0;[sp,sp2].forEach(g=>g.position.copy(f));sp.material.opacity=on?.9+.1*Math.sin(t*50):0;sp2.material.opacity=on?.45+.2*Math.sin(t*37):0;sp.scale.setScalar(.55+.25*Math.sin(t*43));spl.position.copy(f);spl.intensity=on?7+3*Math.sin(t*41):0}
can.position.x=CNX-(boomed?.55*Math.exp(-u*2.2)*sm(u/.05):0);const fk_=boomed?Math.exp(-u*9):0;fl.position.set(MZ+.8,1.35,0);fl2.position.set(MZ+1.6,1.35,0);fl.material.opacity=fk_;fl2.material.opacity=.7*fk_;fll.intensity=260*fk_;
if(boomed&&u<.6){shot.visible=true;shot.position.set(MZ+u*(d2?42:26),1.35,0);if(!d2&&u>.09){shot.position.set(x-.1,Math.max(.33,y+1.0),.0);shot.visible=u<.35}if(d2&&shot.position.x>WX+1.5)shot.visible=false}else shot.visible=false;
smk.forEach((m,i)=>{const r=(i*.618)%1,q=(i*.383)%1;if(!boomed||u>5){m.material.opacity=0;return}const s=1-Math.exp(-u*(1.5+r*2));m.position.set(MZ+.4+s*(1+5*r),1.3+(q-.4)*2*s+.35*u*r,(((i*.77)%1)-.5)*4*s);m.scale.setScalar(.8+3.4*s);m.material.opacity=.19*(1-u/5)*(i%3?1:.6)});
{const TI=B2+(WX-MZ)/42,v=t-TI;BR_.forEach((b,i)=>{const d=Math.hypot(b.z*.95,(b.y-1.35)*.92),in_=d2&&v>=0&&d<1.62+.35*b.q[2];let X=WX,Y=b.y,Z=b.z;O3.rotation.set(0,0,0);if(in_){const sx=4+7*b.q[0],vy=1+4*b.q[1]+(b.y-1),vz=(b.z)*1.6+(b.q[2]-.5)*2,tl=(vy+Math.sqrt(vy*vy+19.6*Math.max(0,b.y-.18)))/9.8,w=Math.min(v,tl);X=WX+(b.q[2]>.72?-.35:1)*sx*w*.62;Y=Math.max(.18,b.y+vy*w-4.9*w*w);Z=b.z+vz*w;if(Math.abs(Z)<.62&&w>=tl)Z=(Z<0?-1:1)*(.62+.5*b.q[0]);O3.rotation.set(w*6*b.q[0],w*5*b.q[1],w*7*b.q[2])}O3.position.set(X,Y,Z);O3.scale.setScalar(1);O3.updateMatrix();bm.setMatrixAt(i,O3.matrix)});bm.instanceMatrix.needsUpdate=true;const op=d2&&v>0?sm(v/.8):0;ggl.material.opacity=.30*op;grl.intensity=46*op}
jolt(t,B1,1.1,5);jolt(t,B1+1.12,.5,6);jolt(t,B2,.9,5);jolt(t,B2+.42,.3,6);drop(t);if(d2){fk.visible=true;flakes(t,x,0,0,.5)}
key.position.set(x+5,14,9);key.target.position.set(x,0,0);key.intensity=lp(1.5,2.2,dn);hemi.intensity=lp(.5,.85,dn);
if(t<2.35)look([CNX-1.5+.25*t,2.75-.05*t,1.5-.12*t],[x-.35,1.62,-.05],50);
else if(t<4.45)look([-.4,1.2,6.6],[-.9,2.9,-3],60);
else if(t<6.55)look([-4.2+.2*e(4.45),2.4,5.4],[-7.6,1.35,-.6],52);
else if(t<8.65)look([-3.0,1.35,8.6],[-3.45,1.75,0],56);
else if(t<B1)look([x-1.9+.1*e(8.65),1.55,1.5],[x+.05,1.55,0],50);
else if(t<13.1)look([4.2,1.4,8.6],[lp(-1,x,.95),1.5+y*.35,0],58);
else if(t<15.3)look([x+.9,1.0,3.5],[x-.2,1.05,0],50);
else if(t<17.55)look([x+2.0,1.5,3.6],[x-3.4,2.35,-2.2],58);
else if(t<19.85)look([-1.6,1.3,7.8],[-2.6,2.5,-3],60);
else if(t<22.2)look([CNX-.6,1.75,6.0],[CNX-2.35,1.75,.4],56);
else if(t<23.75)look([CNX-6.6,2.7,2.9],[WX-8,1.25,-.6],52);
else if(t<26.1)look([CNX+.9,1.7,5.0],[CNX-2.2,1.8,.7],54);
else if(t<29)look([x-3.4,2.0,1.1],[WX,1.75,0],52);
else if(t<31.4)look([x+.0-2.2,1.6,2.4],[x+.9,1.45,0],52);
else{const k=sm(e(31.4)/3);look([WX-3.3+.4*k,1.45,.5-.2*k],[WX+.7,1.9,0],52)}
const duck=(!d2&&t>8.6&&t<13)||(d2&&t>B2-1.2&&t<B2+1.2);CR.forEach((r,i)=>{if(t>26||(t>=22.2&&t<23.75&&r.z>.1)){cr.hide(i);return}if(Math.hypot(r.x-cam.position.x,r.z-cam.position.z)<1.4||(d2&&Math.hypot(r.x-(CNX-2.9),r.z-1.35)<1.0)){cr.hide(i);return}cr.set(i,{x:r.x,y:0,z:r.z,ry:PIx/2+(r.r-.5)*.25,s:r.k,p:duck?2:0,hp:duck?.2:0})});cr.done();
const D=t>13.2&&t<15.2?'-$900':null;LB=D?g=>{const[a,b]=proj(x,1.75,z);lab(g,a,Math.max(690,b),D,'#ff5a6e',84)}:null;BLK=0}
}
