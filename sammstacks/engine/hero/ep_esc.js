const SL=.577,ST=.62,V=.95,XP=33.4,yl=x=>-SL*x;S.children.filter(c=>c.position.z<-50).forEach(c=>c.visible=false);fk.visible=false;moon.visible=mg.visible=stars.visible=snow.visible=false;
const met=(c,rx=1,ry=1,o={})=>pbr('metal',rx,ry,{metalness:.7,color:c,...o}),dark=met('#39415f',3,1,{metalness:.35,ns:1.2}),steel=met('#98a2c4',1,1,{metalness:.85}),rub=new T.MeshStandardMaterial({color:'#0b0d16',roughness:.45});
// steps
const NS=96,LS=NS*ST,stp=new T.InstancedMesh(new RB(ST*.985,.30,3.1,2,.02),met('#6d779c',1,4,{metalness:.55,ns:1.5}),NS),rib=new T.InstancedMesh(new T.BoxGeometry(.022,.012,3.0),steel,NS*8),edg=new T.InstancedMesh(new T.BoxGeometry(.03,.014,3.06),new T.MeshStandardMaterial({color:'#ffb347',emissive:'#ff8a1f',emissiveIntensity:.35,roughness:.5}),NS);[stp,rib,edg].forEach(m=>{m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)});
// exits: x, label
const EX=[[0,'-$50'],[6,'-$100'],[12,'-$200'],[18,'-$400'],[24,'-$800']],inEx=x=>EX.some(e=>Math.abs(x-e[0])<1.25);
const ang=Math.atan(SL),slope=(x0,x1,y,z,h,d,m,r=.03)=>{const L=(x1-x0)/Math.cos(ang),b=box(L,h,d,m,(x0+x1)/2,yl((x0+x1)/2)+y,z,S,r);b.rotation.z=-ang;return b};
const segs=[];{let a=-24;EX.forEach(([x])=>{segs.push([a,x-1.2]);a=x+1.2});segs.push([a,XP])}
segs.forEach(([a,b])=>{slope(a,b,.30,-1.78,.95,.16,dark);slope(a,b,.86,-1.78,.10,.26,rub,.045);slope(a,b,.05,-1.68,.05,.05,new T.MeshBasicMaterial({color:new T.Color('#6f8dff').multiplyScalar(.9)}),.01)});
const frontB=[slope(-24,XP,.30,1.78,.95,.16,dark),slope(-24,XP,.86,1.78,.10,.26,rub,.045)];
slope(-24,XP+4,-.62,0,.5,3.5,dark);
// wall, arches, lamps
const wallM=pbr('snow',18,6,{color:'#2b3358',ns:1.6});{const w=new T.Mesh(new T.PlaneGeometry(80,60),wallM);w.position.set(8,-4,-4.75);w.receiveShadow=true;S.add(w);const w2=new T.Mesh(new T.PlaneGeometry(80,60),wallM);w2.position.set(8,-4,7.5);w2.rotation.y=PIx;S.add(w2)}
const RX=[...Array(13)].map((_,i)=>-24+i*5);RX.forEach(x=>{const a=new T.Mesh(new T.TorusGeometry(6.1,.16,10,40,PIx),steel);a.rotation.y=PIx/2;a.position.set(x,yl(x)+1.2,1.3);a.castShadow=true;S.add(a);[-4.55].forEach(z=>{box(.34,9,.3,dark,x,yl(x)-2.4,z,S,.05)})});
const lampM=new T.MeshBasicMaterial({color:new T.Color('#cfe0ff').multiplyScalar(1.7),fog:false});RX.forEach(x=>{cyl(.02,.02,1.5,steel,x+2.5,yl(x+2.5)+6.1,-1.0,S,6);const b=box(1.2,.07,.24,lampM,x+2.5,yl(x+2.5)+5.3,-1.0,S,.03);b.castShadow=false;const g=glow('#a9c0ff',2.6,.35);g.position.set(x+2.5,yl(x+2.5)+5.25,-1.0)});
const LL=[0,1].map(()=>{const l=new T.PointLight('#b4c6ff',42,15,1.5);S.add(l);return l});
// exit landings
const GRN=new T.MeshBasicMaterial({color:new T.Color('#3dff9e').multiplyScalar(1.15),fog:false});
EX.forEach(([x,s],i)=>{const y=yl(x);box(2.4,.3,2.95,met('#59638c',2,2,{metalness:.4}),x,y-.13,-3.2,S,.03);const d=box(1.15,2.15,.06,new T.MeshBasicMaterial({color:new T.Color('#eafff3').multiplyScalar(1.15),fog:false}),x,y+1.1,-4.68,S,.01);d.castShadow=false;box(.1,2.3,.16,steel,x-.64,y+1.13,-4.62,S,.02);box(.1,2.3,.16,steel,x+.64,y+1.13,-4.62,S,.02);box(1.4,.1,.18,steel,x,y+2.28,-4.62,S,.02);const g=glow('#7dffc0',3.4,.32);g.position.set(x,y+1.2,-4.4);
const sg=sign(1.75,.86,[['EXIT','#3dff9e',.8],[s,'#fff',1.3]],'#0d1a18','#5cf0b0',.1);sg.position.set(x,y+2.95,-4.4)});
const xl=new T.PointLight('#8dffca',14,7,1.6);S.add(xl);
// the pit
const pl=new T.PointLight('#ff2a3c',150,26,1.3);pl.position.set(XP+2.5,yl(XP)-1.2,0);S.add(pl);const pg=[glow('#ff2a3c',15,.55),glow('#ff6a4a',7,.5)];pg[0].position.set(XP+4,yl(XP)-3.5,0);pg[1].position.set(XP+3,yl(XP)-3.0,0);
const bs=sign(3.6,1.15,[['ACCOUNT','#fff',.8],['BLOWN','#ff4a5a',1.25]],'#1a0a12','#ff5a6e',.14);bs.position.set(XP+1.4,yl(XP)+3.7,-.6);bs.rotation.y=-PIx/2;[-1.2,1.2].forEach(z=>cyl(.03,.03,5,steel,XP+1.4,yl(XP)+6.6,-.6+z,S,6));
const emb=[...Array(26)].map((_,i)=>glow('#ff6a4a',.12,.8));
// ---- the suits
const mg_=(L)=>{const P=[],N=[],C=[];L.forEach(([g,c,m])=>{if(m)g.applyMatrix4(m);const q=g.index?g.toNonIndexed():g,p=q.attributes.position,n=q.attributes.normal,k=new T.Color(c);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(k.r,k.g,k.b)}});const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));return o};
const V3=(x,y,z)=>new T.Vector3(x,y,z),lim=(a,b,r1,r2,c)=>{const d=b.clone().sub(a),L=d.length(),g=new T.CylinderGeometry(r2,r1,L,16,1),q=new T.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize()),m=new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),q,V3(1,1,1)),s=(p,r)=>[new T.SphereGeometry(r,16,12),c,new T.Matrix4().makeTranslation(p.x,p.y,p.z)];return[[g,c,m],s(a,r1),s(b,r2)]};
const SK='#c9ccd8',NV='#1b2136',N2='#232a44',WH='#e8ebf5';
const suit=(ph)=>{const L=[];const pr=[[.165,.86],[.178,.95],[.160,1.12],[.182,1.30],[.196,1.44],[.176,1.52],[.10,1.575],[.06,1.60]].map(a=>new T.Vector2(...a));const t=new T.LatheGeometry(pr,28);t.scale(1.18,1,.70);t.computeVertexNormals();L.push([t,NV]);
const tri=(a,c,z)=>{const s=new T.Shape();s.moveTo(...a[0]);a.slice(1).forEach(p=>s.lineTo(...p));const g=new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false});const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i);p.setZ(i,p.getZ(i)+z+.128*Math.sqrt(Math.max(.05,1-(x/.24)**2))-.10*sm((y-1.47)/.12))}g.computeVertexNormals();return[g,c]};
L.push(tri([[-.072,1.575],[.072,1.575],[.004,1.20],[-.004,1.20]],WH,.004),tri([[-.021,1.555],[.021,1.555],[.028,1.30],[0,1.225],[-.028,1.30]],'#b3182c',.016),tri([[-.07,1.585],[-.135,1.47],[-.10,1.42],[-.004,1.19],[-.055,1.44]],'#2c3454',.010),tri([[.07,1.585],[.135,1.47],[.10,1.42],[.004,1.19],[.055,1.44]],'#2c3454',.010));
L.push(...lim(V3(0,1.53,0),V3(0,1.68,.01),.052,.050,SK));
[1,-1].forEach(s=>{L.push(...lim(V3(s*.088,.88,0),V3(s*.095,.48,.012),.088,.066,N2),...lim(V3(s*.095,.48,.012),V3(s*.10,.09,-.008),.064,.054,N2));const f=new T.SphereGeometry(1,18,12);f.scale(.052,.042,.135);L.push([f,'#08090f',new T.Matrix4().makeTranslation(s*.10,.042,.055)]);
const sh=V3(s*.205,1.46,0),el=ph&&s>0?V3(.255,1.17,.05):V3(s*.25,1.17,-.02),ha=ph&&s>0?V3(.135,1.245,.27):V3(s*.245,.90,.035);L.push(...lim(sh,el,.066,.050,NV),...lim(el,ha,.049,.040,NV));const h=new T.SphereGeometry(1,14,10);h.scale(.040,.052,.034);const d=ha.clone().sub(el).normalize().multiplyScalar(.05);L.push([h,SK,new T.Matrix4().makeTranslation(ha.x+d.x,ha.y+d.y,ha.z+d.z)])});return mg_(L)};
const hd=(()=>{const g=new T.SphereGeometry(1,36,28);g.scale(.098,.132,.112);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)*(1-.24*sm(-y/.13)));if(p.getZ(i)>0)p.setZ(i,p.getZ(i)*(1-.10*sm(-y/.13)))}g.computeVertexNormals();const h=new T.SphereGeometry(1,36,24,0,PI2,0,PIx*.43);h.scale(.106,.139,.121);h.rotateX(-.55);const L=[[g,SK],[h,'#1d1a1c',new T.Matrix4().makeTranslation(0,.010,-.008)]];[1,-1].forEach(s=>{const e=new T.SphereGeometry(1,12,10);e.scale(.014,.030,.020);L.push([e,SK,new T.Matrix4().makeTranslation(s*.098,-.005,-.005)])});return mg_(L)})();
const sM=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.62,sheen:.35,sheenColor:new T.Color('#7f8fd0'),side:T.DoubleSide}),hM=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,side:T.DoubleSide});
const NR=108,LR=68,rq=rnd(314),RD=[...Array(NR)].map((_,i)=>{const ln=i%3,k=Math.floor(i/3);return{ln,u:k*ST*3+ (ln==1?ST:ln==2?ST*2:0)*((k%2)?1:1),ph:rq()>.4?1:0,s:.97+rq()*.09,a:(rq()-.5)*.22,z:[-1.05,1.05,0][ln]+(rq()-.5)*.14,d:rq()*.5,o:rq()}});
const bI=[0,1].map(k=>{const m=new T.InstancedMesh(suit(k),sM,NR+2);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m);return m}),hI=new T.InstancedMesh(hd,hM,NR+2),pI=new T.InstancedMesh(new RB(.075,.145,.012,2,.006),new T.MeshBasicMaterial({color:new T.Color('#ff5a6e').multiplyScalar(1.2),fog:false}),NR+2);[hI,pI].forEach(m=>{m.castShadow=m==hI;m.receiveShadow=m==hI;m.frustumCulled=false;S.add(m)});
const M0=new T.Matrix4().makeScale(1e-4,1e-4,1e-4),Mb=new T.Matrix4(),Mh=new T.Matrix4(),QE=(x,y,z,o='YXZ')=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,o)),HB=1.12;
const put_=(i,x,y,z,ry,s,ph,hy,hp,rz=0,rx=0)=>{Mb.compose(V3(x,y,z),QE(rx,ry,rz),V3(s*HB,s*HB,s*HB));bI[ph].setMatrixAt(i,Mb);bI[1-ph].setMatrixAt(i,M0);Mh.compose(V3(0,1.79,.02),QE(hp,hy,0),V3(1,1,1));hI.setMatrixAt(i,Mh.premultiply(Mb));if(ph){Mh.compose(V3(.135,1.33,.315),QE(-.75,-.15,0),V3(1,1,1));pI.setMatrixAt(i,Mh.premultiply(Mb))}else pI.setMatrixAt(i,M0)},hide_=i=>{bI.forEach(m=>m.setMatrixAt(i,M0));hI.setMatrixAt(i,M0);pI.setMatrixAt(i,M0)};
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
// the arm that grabs him
const ga=[...Array(2)].map((_,i)=>{const m=new T.Mesh(new T.CylinderGeometry(i?.045:.056,i?.052:.070,1,16),new T.MeshStandardMaterial({color:NV,roughness:.6}));m.castShadow=true;S.add(m);return m}),gh=ball(.062,new T.MeshStandardMaterial({color:SK,roughness:.45}),0,0,0),stick=(m,a,b)=>{const d=b.clone().sub(a);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize())};
const sx=(x,t)=>Math.round((x-V*t)/ST)*ST+V*t; // snap to a step
// shots with his x at the shot start; r = riding
const SH=[[0,-7,1],[2.4,-4,1],[4.7,28.9,1],[6.8,-1.0,1],[8.85,6.8,1],[11.0,29.6,1],[12.95,30.6,0],[14.85,27.4,2],[17.0,25.6,3],[19.2,23.2,4],[21.4,23.2,5],[23.6,22.6,6],[25.8,19.7,7],[28.1,18,8],[33,18,8]];
const drop=dropper([[11.6,31.2,yl(31.2)+.1,0,8,yl(31.6)],[13.3,30.2,yl(30.2)+.1,0,8,yl(30.4)],[17.6,25.8,yl(25.8),0,9,yl(26.2)],[24.2,22,yl(22),0,7,yl(22.4)]]);
TX=[[-.9,2.2,'Everyone told him|to [hold.]'],[2.5,4.5,'Nobody asked|[where it was going.]'],[4.8,6.6,'It was going [down.]'],[6.95,8.7,'The first exit|was only [-$50.]'],[8.95,10.8,'He waited for|[break even.]'],[11.1,12.8,'Then he saw|the [bottom.]'],[13.05,14.7,'So he [climbed.]'],[15.0,16.8,'Nobody else|[moved.]'],[17.1,19.0,'He stopped to breathe.|It took him [back.]'],[19.3,21.2,'“Relax. It always|[comes back.]”'],[21.6,23.4,'He pulled [loose.]'],[23.7,25.6,'Every step he waited|[cost him more.]'],[25.9,27.9,'He got out|[down $400.]'],[28.2,30.3,'It hurt. But he can|[trade tomorrow.]'],[30.6,32.8,'They’re still waiting|on [break even.]'],[33.1,35.7,'Send this to the one|who’s [still holding.]']];OF=35.9;
scene=t=>{const e=a=>t-a;night(0,14,60);S.background=new T.Color('#070a18');S.fog.color.set('#0a0e22');hemi.intensity=.42;S.environmentIntensity=.55;moon.visible=mg.visible=stars.visible=false;
let k=0;while(k<SH.length-1&&t>=SH[k+1][0])k++;const[T0,X0,md]=SH[k],u=t-T0;let x,y,z=0,ry=PIx/2,o={},hurt;
hurt=t<6.8?.12:t<11?lp(.16,.45,cl(e(6.8)/4)):t<19?lp(.6,.95,cl(e(11)/6)):t<26?.95:lp(.95,.25,sm(e(26)/7));
const xr=sx(X0,T0)+V*u;const climb=(v,pace)=>{x=X0-v*u;y=yl(x)+.10+.05*Math.abs(Math.sin(t*pace));ry=-PIx/2;return{ph:t*pace,am:1.15,lean:.42,crouch:.25,lift:.3,liftR:.3,bend:.5,bendR:.5,nod:-.15}};
if(md==1){x=xr;y=yl(sx(X0,T0)+V*u)+.0;o={nod:.05};
if(t<2.4){o={turn:.55*Math.sin(t*1.6),nod:.08,lift:.1}}
else if(t<4.7)o={turn:lp(-.9,.9,sm(e(2.9)/1.3)),nod:.1};
else if(t<6.8)o={nod:.35,lean:.06};
else if(t<8.85){o={turn:lp(.75,1.0,sm(u/1.5)),nod:0,twist:.35};}
else if(t<11)o={liftR:.95,bendR:1.0,nod:.55};
else{const h=sm(e(11.5)/.25);o={bal:1.1*h,lean:-.28*h,lift:.7*h,liftR:.7*h,crouch:.3*h,nod:.25};x-=.25*h}}
else if(md==0)o=climb(1.75,9.5);
else if(md==2){o=climb(.95,8);o.turn=.5*Math.sin(t*3)}
else if(md==3){const st=sm(e(17.0)/.4);x=X0+V*u*.98;y=yl(x)+.02;ry=-PIx/2;const p=Math.abs(Math.sin(t*3));o={crouch:.35+.12*p,lean:.62,nod:.25,lift:.55,liftR:.55,bend:.15,bendR:.15}}
else if(md==4){x=X0;y=yl(x)+.06+.03*Math.abs(Math.sin(t*7));ry=-PIx/2;o={ph:t*7,am:.55,lean:.35,crouch:.2,turn:-.95*sm(e(19.4)/.3),lift:.5,bend:.6,liftR:-.55,bendR:0,twist:-.25}}
else if(md==5){const p=sm(e(21.75)/.3);x=X0-1.6*Math.max(0,e(21.8));y=yl(x)+.08+.05*Math.abs(Math.sin(t*9.5));ry=-PIx/2;o={ph:t*9.5,am:.7+.5*p,lean:.42,crouch:.2,turn:-.7*(1-p),lift:.4+.8*Math.sin(PIx*p),liftR:lp(-.55,.4,p),bend:.6,bendR:.6*p}}
else if(md==6){o=climb(1.25,8.5);o.crouch=.35}
else if(md==7){const w=cl(u/.75),q=sm(e(26.55)/1.0);x=lp(X0,18.15,sm(w));y=yl(x)+.08*(1-w);z=lp(0,-2.75,q);if(q>0)y=yl(18)+.03;ry=lp(-PIx/2,-PIx,sm((q+.0)/.35));if(w<1)ry=-PIx/2;o={ph:t*8.5,am:w<1||q<1?1.0:0,lean:.3*(1-q),crouch:.35*Math.sin(PIx*q),lift:.3,liftR:.3,bend:.4,bendR:.4};if(q>=1){o={crouch:.12+.10*Math.abs(Math.sin(t*3)),lean:.45,nod:.2,lift:.5,liftR:.5,bend:.15,bendR:.15}}}
else{x=18;y=yl(18)+.03;z=-2.95;ry=lp(.5,.15,sm(e(30.4)/1));const b=1-sm(e(28.3)/1.2);o={lean:.35*b,crouch:.1*b,nod:.1+.12*e01(t,28.4,30),turn:.75*e01(t,30.5,32.8,.5,.2),lift:.05};if(t>=33)ry=.22}
if(md==1)y=yl(x)+.0+ (t>11?.12*sm(e(11.5)/.25):0);
act(t,x,y,z,ry,{...o,hurt});
frontB.forEach(m=>m.visible=t<4.7||t>=28.1);drop(t);jolt(t,11.5,.25,7);jolt(t,21.8,.25,8);key.position.set(x-3,y+12,z+7);key.target.position.set(x,y,z);key.intensity=1.25;key.color.set('#b9c8ff');
if(t<2.4)look([x+4.6,yl(x+4.6)+3.1,1.9],[x-1.2,yl(x)+1.5,-.1],56);
else if(t<4.7)look([x+2.3,y+1.35,.75],[x-.4,y+1.62,-.1],52);
else if(t<6.8)look([x-3.6,y+4.3,1.0],[x+6,yl(x+6)+.1,-.2],56);
else if(t<8.85)look([.75+.1*u,yl(0)+1.55,4.7],[.12+.12*u,yl(0)+1.95,-2.4],56);
else if(t<11)look([x+1.9,y+1.55,2.2],[x-.05,y+2.1,-.6],54);
else if(t<12.95)look([x-2.9,y+2.7,1.0],[x+2.2,yl(x+2.2)+1.0,.1],56);
else if(t<14.85)look([x-3.4,yl(x-3.4)+1.35,1.3],[x+.6,y+1.35,-.15],54);
else if(t<17)look([x-4.3,yl(x-4.3)+2.2,.1],[x+1.2,y+1.45,0],52);
else if(t<19.2)look([24.0,yl(24.6)+1.5,3.5],[25.9+.55*u,yl(25.9+.55*u)+1.15,-.2],52);
else if(t<21.4)look([x-.7,y+1.55,3.9-.12*u],[x+.42,y+1.42,-.35],50);
else if(t<23.6)look([22.0-.35*u,yl(22.6)+1.5,4.3],[23.0-.45*u,yl(23.0-.45*u)+1.4,-.35],54);
else if(t<25.8)look([x-.4,y+1.3,3.9],[x+.1,y+1.35,-.3],52);
else if(t<28.1)look([20.4,yl(18)+1.9,2.5],[18.2,yl(18)+1.95,-2.4],57);
else if(t>=33)look([18.6-.05*e(33),yl(18)+1.5,1.1-.12*e(33)],[18.05,yl(18)+2.25,-3.2],54);
else{const q=sm(e(28.1)/7);look([15.65+.2*q,yl(18)+1.75,-4.05],[18.75,yl(18)+1.52,-1.75],58)}
// steps
for(let i=0;i<NS;i++){const X=mm(i*ST+V*t+24,LS)-24,on=X<XP+.2,Y=yl(X)-.15;O3.rotation.set(0,0,0);O3.position.set(X,on?Y:-99,0);O3.scale.setScalar(on?1:1e-4);O3.updateMatrix();stp.setMatrixAt(i,O3.matrix);O3.position.set(X+ST*.47,on?Y+.152:-99,0);O3.updateMatrix();edg.setMatrixAt(i,O3.matrix);for(let j=0;j<8;j++){O3.position.set(X-ST*.42+j*ST*.105,on?Y+.153:-99,0);O3.updateMatrix();rib.setMatrixAt(i*8+j,O3.matrix)}}[stp,edg,rib].forEach(m=>m.instanceMatrix.needsUpdate=true);
// riders
const CP=[cam.position.x,cam.position.z];const stare=sm(e(15.05)/.35)*(t<17?1:0)+(t>=17&&t<25.8?1:0),front=t<4.7||(t>=4.7&&t<6.8)||(t>=14.85&&t<17)||t>=28.1,mid=t<4.7||(t>=4.7&&t<6.8)||t>=28.1;
RD.forEach((r,i)=>{const X=mm(r.u+V*(Math.round(0)+t)+26,LR)-26,dx=X-x;let show=r.ln==0||(r.ln==1&&front)||(r.ln==2&&mid&&Math.abs(dx)>1.0);if(t>=28.1&&r.ln==0&&Math.abs(X-18)<.1)show=true;if(md>=1&&md<=1&&r.ln==2&&Math.abs(dx)<1.3)show=false;if(k==11&&r.ln==0&&Math.abs(X-18)<0)show=false;if((t>=25.8&&t<28.1)&&r.ln==0&&X>16.6&&X<19.4)show=false;if(t>=6.8&&t<11&&r.ln==0&&dx>-1.6&&dx<2.2)show=false;if(t>=19.2&&t<23.6&&r.ln==0&&Math.abs(X-(24.1))<.9)show=false;if(X>40)show=false;if(t>=33&&r.ln!=0)show=false;if(t>=33&&X>16.4&&X<20)show=false;if(t<33&&Math.hypot(X-CP[0],r.z-CP[1])<(t<2.4?.9:1.7))show=false;if(!show){hide_(i);return}
let Y=yl(X),rx=0,rz=0;const f=X-XP;if(f>0){const q=f/V;Y=yl(XP)-4.9*q*q;rx=1.2*q}const hx=x-X,hz=z-r.z;let hy=wrapA(Math.atan2(hx,hz)-PIx/2)*stare*sm((t-15.05-r.d*.5)/.3+ (t>16?1:0));hy=Math.max(-2.2,Math.min(2.2,hy));put_(i,X,Y+.0,r.z,PIx/2+r.a+hy*.22,r.s,r.ph,hy*.78+(1-stare)*.05*Math.sin(t+r.o*9),r.ph?lp(.30,0,stare):.05,rz,rx)});
// the one who grabs him
{const on=t>=19.2&&t<23.6;ga.forEach(m=>m.visible=on);gh.visible=on;if(on){const gx=24.15+(t>21.9?V*e(21.9):0),gy=yl(gx),gz=-.62,rel=sm(e(21.8)/.35);const hy=wrapA(Math.atan2(x-gx,z-gz)-PIx/2)*.0;const yaw=lp(-PIx/2+.25,-PIx/2+.5,rel);put_(NR,gx,gy,gz,yaw,1.02,0,.15,.02);
const f=V3(Math.sin(yaw),0,Math.cos(yaw)),rt=V3(Math.cos(yaw),0,-Math.sin(yaw)),sh=V3(gx,gy+1.46*HB,gz).addScaledVector(rt,-.23).addScaledVector(f,.02),el=new T.Vector3();man.B.elR.getWorldPosition(el);const hx=el.clone();if(rel>0)hx.lerp(V3(gx,gy+1.15,gz).addScaledVector(f,.62),rel);const md_=sh.clone().add(hx).multiplyScalar(.5).add(V3(0,-.10,0));stick(ga[0],sh,md_);stick(ga[1],md_,hx);gh.position.copy(hx)}else hide_(NR);hide_(NR+1)}
[...bI,hI,pI].forEach(m=>m.instanceMatrix.needsUpdate=true);
const nl=Math.floor((x-1.5)/5)*5+3.5;LL[0].position.set(nl,yl(nl)+5,-.6);LL[1].position.set(nl+5,yl(nl+5)+5,-.6);const ne=EX.reduce((a,b)=>Math.abs(b[0]-x)<Math.abs(a[0]-x)?b:a)[0];xl.intensity=t>28.1?4:14;xl.position.set(ne,yl(ne)+1.7,-3.6);
pl.intensity=150+30*Math.sin(t*7)*Math.sin(t*3.1);emb.forEach((m,i)=>{const q=(t*.25+i*.077)%1;m.position.set(XP+1+((i*37)%50)/10-1.5*q,yl(XP)-4+q*7,-2+((i*53)%40)/10+.3*Math.sin(t*2+i));m.material.opacity=.8*(1-q)});
}
}
