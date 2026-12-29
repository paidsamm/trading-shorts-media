// @suits
indoor();S.background=new T.Color('#05060d');
const cpt=pbr('cloth',22,18,{color:'#4a1626',ns:1}),drk=pbr('wood',10,4,{color:'#2b2030',ns:1});
const RZ=1.25,RH=.26,rowY=r=>r*RH;for(let r=-2;r<7;r++){const b=box(22,.4+Math.max(0,r)*RH,RZ,cpt,0,(rowY(Math.max(0,r))-.4)/2+.0,r*RZ,S,.01);b.position.y=rowY(Math.max(0,r))-(.4+Math.max(0,r)*RH)/2}
{const m=new T.Mesh(new T.PlaneGeometry(40,14),cpt);m.rotation.x=-PIx/2;m.position.set(0,-.002,-9);m.receiveShadow=true;S.add(m);[-9,9].forEach(x=>{const w=new T.Mesh(new T.PlaneGeometry(26,9),drk);w.position.set(x,4,-2);w.rotation.y=x<0?PIx/2:-PIx/2;S.add(w);for(let i=0;i<5;i++){const b=box(.12,.7,.22,new T.MeshBasicMaterial({color:new T.Color('#ff9d4a').multiplyScalar(.8),fog:false}),x*.985,2.7,-9+i*3.6,S,.04);b.castShadow=false;const g=glow('#ff8a3a',1.9,.3);g.position.set(x*.96,2.7,-9+i*3.6)}})}
// screen
const SCZ=-10.5,SW=12.4,SH=6.98,scc=ctex(640,360),scm=new T.Mesh(new T.PlaneGeometry(SW,SH),new T.MeshBasicMaterial({map:scc.t,fog:false}));scc.t.colorSpace=T.SRGBColorSpace;scm.position.set(0,4.35,SCZ);S.add(scm);box(SW+.5,SH+.5,.2,new T.MeshStandardMaterial({color:'#07080e',roughness:.7}),0,4.35,SCZ-.13,S,.02);[-1,1].forEach(s=>{for(let i=0;i<7;i++){const c=cyl(.24,.27,9,pbr('cloth',2,8,{color:'#7a1626'}),s*(SW/2+.55+i*.36),4.4,SCZ+.1+(i%2)*.14,S,14);c.castShadow=false}});
const CLN={a:19,b:19,c:24,d:18,e:13,f:18,g:28},IM={};for(const k in CLN){IM[k]=[];for(let i=1;i<=CLN[k];i++){const im=new Image();im.src=`mv/${k}_${String(i).padStart(2,'0')}.jpg`;await im.decode();IM[k].push(im)}}
const AV={a:'#7f93e0',b:'#4a5fae',c:'#7484c8',d:'#39446f',e:'#9a6fc0',f:'#c9b6b0',g:'#7dffc0'};let sk='';const film=(k,t0,t,fps=8,n)=>{const L=IM[k],i=n!=null?n:Math.floor(Math.max(0,t-t0)*fps)%L.length,g=scc.g;g.drawImage(L[i],0,0);const f=.5+.5*Math.sin(t*61)*Math.sin(t*23);g.fillStyle=`rgba(0,0,0,${.05+.05*f})`;g.fillRect(0,0,640,360);for(let j=0;j<3;j++){g.fillStyle='rgba(255,255,255,.18)';g.fillRect((Math.sin(t*7+j*9)*.5+.5)*640,0,1,360)}scc.t.needsUpdate=true;return AV[k]};
const sL=new T.SpotLight('#8fa2ff',170,26,.85,.8,1.05);sL.position.set(0,5.4,SCZ+1.2);sL.target.position.set(0,1.2,2.4);sL.castShadow=true;sL.shadow.mapSize.set(1024,1024);sL.shadow.bias=-.0006;S.add(sL,sL.target);
const ffL=new T.PointLight('#fff',0,6,1.4);ffL.position.set(0,2.6,3.75-2.5);S.add(ffL);
// projector beam
const bmM=new T.MeshBasicMaterial({color:'#aebcff',transparent:true,opacity:.05,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false}),beam=new T.Mesh(new T.CylinderGeometry(.1,4.3,20,4,1,true),bmM);beam.rotation.set(-PIx/2,PIx/4,0,'YXZ');beam.rotation.set(-PIx/2,0,0);beam.position.set(0,5.6,.2);const prj=glow('#dfe6ff',1.4,.45);prj.position.set(0,6.4,10.2);
// seats
const st=pbr('cloth',1.4,1.4,{color:'#8f1b30',ns:1.1}),SR=[];for(let r=0;r<7;r++)for(let i=-7;i<=7;i++)SR.push([i*.78,rowY(r),r*RZ]);const sI=(g,f)=>inst(g,st,SR.map(([x,y,z])=>f(x,y,z)));sI(new RB(.62,.13,.56,3,.05),(x,y,z)=>[[x,y+.44,z-.02],[0,0,0],1]);sI(new RB(.64,.92,.14,3,.06),(x,y,z)=>[[x,y+.86,z+.33],[-.0+.16,0,0],1]);inst(new RB(.09,.09,.5,2,.03),new T.MeshStandardMaterial({color:'#14131c',roughness:.5}),SR.flatMap(([x,y,z])=>[[[x-.39,y+.68,z+.02],[0,0,0],1]]));inst(new T.BoxGeometry(.08,.6,.4),new T.MeshStandardMaterial({color:'#14131c',roughness:.6}),SR.map(([x,y,z])=>[[x-.39,y+.36,z+.05],[0,0,0],1]));
// him: row 3 centre. audience of suits, seated = sunk into their seats
const HR_=3,HY=rowY(HR_),HZ=HR_*RZ,N=44,cr=crowd(N,[{hL:1.45,hR:1.45,kL:1.45,kR:1.45,aL:.45,aR:.45,eB:1.0}]),q_=rnd(17),CR=[];{const u=[];for(let r=0;r<7;r++)for(let i=-6;i<=6;i++)if(!(r==HR_&&Math.abs(i)<2)&&!(r==HR_-1&&Math.abs(i)<1)&&!(r==HR_+1&&Math.abs(i)<1))u.push([i,r]);u.sort(()=>q_()-.5);for(let k=0;k<N;k++)CR.push({x:u[k][0]*.78,r:u[k][1],q:q_()})}
// notebook
const nb=grp(),nc=ctex(420,540),nm=new T.Mesh(new T.PlaneGeometry(.30,.386),new T.MeshStandardMaterial({map:nc.t,roughness:.9,emissive:'#fff',emissiveMap:nc.t,emissiveIntensity:.35}));nc.t.colorSpace=T.SRGBColorSpace;nb.add(nm);box(.33,.42,.02,new T.MeshStandardMaterial({color:'#1b2136'}),0,0,-.014,nb,.008);let nL=-1;const note=n=>{if(n==nL)return;nL=n;const g=nc.g;g.fillStyle='#f4efe2';g.fillRect(0,0,420,540);g.strokeStyle='#b9c3da';for(let i=0;i<8;i++){g.beginPath();g.moveTo(24,110+i*56);g.lineTo(396,110+i*56);g.stroke()}g.textAlign='left';['Walked in late','Moved the stop','Doubled it'].forEach((s,i)=>{const k=cl(n/14-i);g.fillStyle='#b3182c';g.font='800 44px Montserrat';if(k>0)g.fillText(s.slice(0,Math.ceil(s.length*k)),30,150+i*112)});nc.t.needsUpdate=true};note(0);
const drop=dropper([[.6,0,HY+.5,HZ,8,HY],[13.2,0,HY+.5,HZ,8,HY]]);
TX=[[-.9,2.2,'They were playing|[all his trades.]'],[2.5,4.4,'He looked for the door.|[Locked.]'],[4.7,6.5,'Trade one. The bad guy|[got in late.]'],[6.8,8.6,'Trade two.|He [moved the stop.]'],[8.9,10.7,'Trade three.|He [doubled it.]'],[11.0,12.8,'He looked for|[the market.]'],[13.1,15.0,'It was only|[in the background.]'],[15.3,17.0,'Then the bad guy|[turned around.]'],[17.4,19.2,'It was [him.]'],[19.6,21.4,'So he [uncovered]|his eyes.'],[21.7,23.5,'He watched it [again.]'],[23.8,25.7,'This time|he [took notes.]'],[26.0,28.0,'Same mistake.|[Every movie.]'],[28.3,30.4,'Now he could|[change the ending.]'],[30.8,33.5,'Send this to the one who|won’t [review his trades.]']];OF=33.8;
scene=t=>{const e=a=>t-a;night(0,30,70);indoor();S.background=new T.Color('#05060d');S.fog.color.set('#07080f');hemi.intensity=.34;S.environmentIntensity=.34;key.intensity=.05;key.position.set(0,12,6);key.target.position.set(0,0,0);
let col;if(t<2.4)col=film('d',0,t,9);else if(t<4.6)col=film('e',2.4,t,8);else if(t<6.7)col=film('a',4.6,t);else if(t<8.75)col=film('b',6.7,t);else if(t<10.9)col=film('c',8.75,t,10);else if(t<13)col=film('b',10.9,t,7);else if(t<15.2)col=film('d',13,t,7);else if(t<19.4)col=film('g',15.2,t,16,Math.min(27,Math.floor(cl(e(15.35)/1.5)*27)));else if(t<21.6)col=film('g',0,t,0,27);else if(t<23.7)col=film('c',21.6,t,10);else if(t<25.9)col=film('a',23.7,t);else if(t<28.2)col=film(['a','b','c'][Math.floor(e(25.9)/.77)%3],25.9,t);else col=film('f',28.2,t,7);
const fk1=.86+.14*Math.sin(t*47)*Math.sin(t*19);ffL.color.set(col);ffL.intensity=40*fk1;sL.color.set(col);sL.intensity=230*fk1;bmM.color.set(col);
const cover=t<2.35?1:t<4.6?1-e01(t,2.6,4.3,.25,.3):t<19.6?(t<15.2?1-.55*Math.max(e01(t,5.2,6,.2,.2),e01(t,7.3,8.1,.2,.2),e01(t,9.4,10.2,.2,.2)):t<17.2?.35:.5):1-sm(e(19.7)/.8);
const wr=e01(t,23.5,28.0,.4,.4),hurt=t<2.35?.75:t<4.6?.35:t<19.5?lp(.4,.95,cl(e(4.6)/11)):lp(.95,.12,sm(e(20)/10));
let o={lift:lp(.45,1.72,cover),liftR:lp(.45,1.72,cover),bend:lp(.9,1.98,cover),bendR:lp(.9,1.98,cover),bal:lp(.0,-.28,cover),lean:.05+.12*cover,nod:lp(-.12,.10,cover),turn:t>2.5&&t<4.5?-1.15*e01(t,2.6,4.1,.3,.4):0,roll:0};
if(wr>0){o.lift=lp(o.lift,.75,wr);o.bend=lp(o.bend,1.15,wr);o.liftR=lp(o.liftR,.72+.05*Math.sin(t*19),wr);o.bendR=lp(o.bendR,1.2+.06*Math.sin(t*23),wr);o.nod=lp(o.nod,.28+.18*Math.sin(t*1.7),wr)}
const x=0,y=HY-.36,z=HZ+.12,ry=PIx;act(t,x,y,z,ry,{...o,hurt});const B=man.B;['L','R'].forEach((q,i)=>{B['hp'+q].rotation.x=-1.38;B['hp'+q].rotation.z=(i?-1:1)*.1;B['kn'+q].rotation.x=1.42});br.forEach(b=>b.material.opacity=0);if(cover>.02){const hw=B.head.getWorldPosition(new T.Vector3()),fw=new T.Vector3(0,0,1).applyQuaternion(B.head.getWorldQuaternion(new T.Quaternion())),rt=new T.Vector3(1,0,0).applyQuaternion(B.head.getWorldQuaternion(new T.Quaternion())),up=new T.Vector3(0,1,0).applyQuaternion(B.head.getWorldQuaternion(new T.Quaternion()));[['L',1],['R',-1]].forEach(([q,s])=>ik(man,q,hw.clone().addScaledVector(fw,.17+.05*(1-cover)).addScaledVector(rt,s*(.055+.12*(1-cover))).addScaledVector(up,.125-.22*(1-cover)),V3(-s*-.35*1,-1,-.1),sm(cover*1.6)))}
nb.visible=wr>.05;note(t<23.6?0:Math.min(42,Math.floor(e(23.9)*13)));nb.position.set(.02,HY+.88+.0*wr,HZ-.36);nb.rotation.set(-PIx/2+.75,0,0,'YXZ');nb.rotation.set(-.85,0,0);
const stare=t>=17.1&&t<19.4?sm(e(17.35)/.35):0;CR.forEach((r,i)=>{const X=r.x,Y=rowY(r.r)-.36,Z=r.r*RZ+.12;if(Math.hypot(X-cam.position.x,Z-cam.position.z)<.0){cr.hide(i);return}let hy=0;if(stare){hy=wrapA(Math.atan2(0-X,HZ-Z)-PIx)*stare;hy=Math.max(-2.7,Math.min(2.7,hy))}cr.set(i,{x:X,y:Y,z:Z,ry:PIx+hy*.12,s:1,p:0,hy:hy*.88,hp:-.10})});
drop(t);jolt(t,17.36,.12,8);jolt(t,4.0,.06,9);
if(t<1.15)look([.32,HY+1.28,HZ-1.55+.1*t],[0,HY+1.52,HZ],50);
else if(t<2.35)look([.42,HY+1.95,HZ+1.5-.08*t],[-.03,2.75,-10],66);
else if(t<4.6)look([1.15,HY+1.35,HZ-2.0],[-.05,HY+1.5,HZ],50);
else if(t<6.7)look([-.42,HY+1.95,HZ+1.45],[.03,2.75,-10],66);
else if(t<8.75)look([1.0,HY+1.25,HZ-1.8],[0,HY+1.5,HZ],48);
else if(t<10.9)look([.42,HY+1.95,HZ+1.45],[-.03,2.75,-10],66);
else if(t<13)look([-.45,HY+1.2,HZ-1.55+.05*e(10.9)],[0,HY+1.5,HZ],46);
else if(t<15.2)look([-.3,HY+2.05,HZ+1.6],[0,2.75,-10],66);
else if(t<17.15){const k=sm(e(15.2)/1.9);look([0,lp(3.7,4.1,k),lp(-1.8,-5.6,k)],[0,4.75,SCZ],54)}
else if(t<19.4)look([.25,HY+1.75,HZ-2.9+.1*e(17.15)],[0,HY+1.42,HZ+.6],60);
else if(t<21.6)look([.4,HY+1.25,HZ-1.6],[0,HY+1.55,HZ],46);
else if(t<23.7)look([-.42,HY+1.95,HZ+1.45],[.03,2.75,-10],66);
else if(t<25.9)look([.30,HY+1.78,HZ+.02],[.0,HY+.86,HZ-.50],56);
else if(t<28.2)look([-1.0,HY+1.3,HZ-1.7],[0,HY+1.5,HZ],50);
else if(t<30.6)look([.35,HY+2.0,HZ+1.6-.06*e(28.2)],[0,2.75,-10],66);
else{const k=sm(e(30.6)/3);look([.7-.2*k,HY+1.35,HZ-1.9+.2*k],[0,HY+1.42,HZ],50)}
const CP=cam.position,rev=CP.z>HZ;CR.forEach((r,i)=>{const X=r.x,Z=r.r*RZ+.12,ax=0-CP.x,az=HZ-CP.z,L2=ax*ax+az*az,cx=X-CP.x,cz=Z-CP.z,u=(cx*ax+cz*az)/L2,d=Math.hypot(ax*u-cx,az*u-cz);if(Math.hypot(cx,cz)<.75||(u>.02&&u<.9&&d<.5)||(rev&&r.r>HR_&&Math.abs(X)<1.7)||(rev&&r.r==HR_-1&&Math.abs(X)<.9))cr.hide(i)});cr.done();LB=null}
}
