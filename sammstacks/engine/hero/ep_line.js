const WY=t=>.05*Math.sin(t*1.1),hf=(x,z)=>-3+7.5*sm((-z-26)/10)+hN(x*.6,z*.6)*sm((-z-28)/6)*1.2+3.35*sm((x-24)/1.6)*sm((-z-1.4)/2)+.0;
terr(hf,-60,60,-60,10,260,170);{const L=[],r=rnd(41);for(let i=0;i<40;i++)L.push([-45+r()*90,-36-r()*16,1.2+r()*1.5]);forest(L,(x,z)=>hf(x,z))}
// black lake with moving normals
const wn=TS.snow[1].clone();wn.wrapS=wn.wrapT=T.RepeatWrapping;wn.repeat.set(26,26);wn.needsUpdate=true;const wat=new T.Mesh(new T.PlaneGeometry(130,90,130,90),new T.MeshPhysicalMaterial({color:'#0a2136',roughness:.16,metalness:.15,normalMap:wn,normalScale:new T.Vector2(.45,.45),clearcoat:1,clearcoatRoughness:.12,transparent:true,opacity:.93,envMapIntensity:1.3}));wat.rotation.x=-PIx/2;wat.position.set(0,0,-10);wat.receiveShadow=true;S.add(wat);const glint=[...Array(26)].map((_,i)=>{const g=glow('#bcd0ff',.5,.2);const r=rnd(i+9);g.q=[(r()-.5)*26,-2-r()*30,r()*6];return g});
// boat
const bt=grp(),wd=pbr('wood',2,.7,{color:'#c08d72',ns:1.3}),wd2=pbr('wood',1,.5,{color:'#8c5f4a',ns:1.3});const HL=2.0,prof=u=>.72*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.6)),.6)+.02;
const hull=(in_)=>{const N=48,M=12,P=[],I=[],U=[],k=in_?.93:1;for(let i=0;i<=N;i++){const u=-1+2*i/N,w=prof(u)*k,sh=.16*Math.pow(Math.abs(u),2.4);for(let j=0;j<=M;j++){const a=-PIx/2+PIx*j/M,c=Math.sin(a);P.push(u*HL*(in_?.965:1),(in_?.05:0)+.80+sh-(.80+sh*.4)*Math.pow(Math.cos(a),.55),w*c);U.push(i/N*2,j/M*2)}}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;I.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const m=in_?wd2.clone():wd.clone();m.side=T.DoubleSide;const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;bt.add(q);return q};hull(0);hull(1);
[-.75,.75].forEach(x=>box(.34,.06,prof(x/HL)*1.86,wd2,x,.56,0,bt,.02));for(const s of[-1,1]){const P=[...Array(33)].map((_,i)=>{const u=-1+2*i/32;return new T.Vector3(u*HL,.81+.16*Math.pow(Math.abs(u),2.4),s*prof(u)*1.01)});const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),60,.035,8),wd2);m.castShadow=true;bt.add(m)}
const hz_=(u,y)=>{const sh=.16*Math.pow(Math.abs(u),2.4),d=cl((.80+sh-y)/(.80+sh*.4)),ca=Math.pow(d,1/.55);return prof(u)*Math.sqrt(Math.max(0,1-ca*ca))};
const pl_=(y,c)=>{const P=[...Array(41)].map((_,i)=>{const u=-.86+1.72*i/40;return new T.Vector3(u*HL,y,hz_(u,y)+.012)});const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),80,.024,6),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.85,roughness:.5}));bt.add(m);return m};
const LV=[.34,.46,.58,.70],LN=LV.map((y,i)=>pl_(y,'#ff8a2a')),bw=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshPhysicalMaterial({color:'#123a56',roughness:.1,transparent:true,opacity:.9,envMapIntensity:1.5}));bw.rotation.x=-PIx/2;bt.add(bw);
const br_=grp();cyl(.018,.018,.42,wd,0,.12,0,br_,8);box(.1,.12,.04,new T.MeshStandardMaterial({color:'#ff8a2a',emissive:'#ff8a2a',emissiveIntensity:.6}),0,-.14,0,br_,.02);
const oar=[-1,1].map(s=>{const g=grp();cyl(.025,.025,2.1,wd,0,0,0,g,8).rotation.x=PIx/2;box(.2,.03,.5,wd,0,0,s*1.2,g,.015);return g});
const lp_=new T.PointLight('#ff9f42',16,12,1.6);S.add(lp_);const lbx=box(.15,.2,.15,new T.MeshBasicMaterial({color:new T.Color('#ffb85a').multiplyScalar(1.7),fog:false}),0,0,0,S,.02),lgl=glow('#ff9d3a',2,.8);lbx.castShadow=false;
// dock
const DX=25;for(let i=0;i<16;i++)box(.5,.09,2.0,wd,DX+i*.54,.62,0,S,.02);[[0,-.95],[0,.95],[3,-.95],[3,.95],[6,-.95],[6,.95]].forEach(([x,z])=>{cyl(.11,.13,3.6,wd2,DX+x+.1,-.3,z,S,12);const c=ball(.13,pbr('snow',1,1,{}),DX+x+.1,1.52,z);c.scale.y=.5});cabin(32,.35,-3.6);
const NP_=80,pq=rnd(19),PQ=[...Array(NP_)].map(()=>[pq(),pq(),pq(),pq()]),spl=new T.InstancedMesh(new T.SphereGeometry(.035,6,5),new T.MeshStandardMaterial({color:'#bcd4ff',roughness:.1,emissive:'#4a6aa8',emissiveIntensity:.4}),NP_);spl.frustumCulled=false;S.add(spl);
const splash=(t,E)=>{PQ.forEach((q,i)=>{const e=E[i%E.length],u=t-e[0]-q[3]*.12;if(u<0||u>1.1){O3.scale.setScalar(1e-4);O3.position.set(0,-99,0)}else{const a=q[0]*PI2;O3.position.set(e[1]+Math.cos(a)*(.3+1.4*u*q[1]*e[3]),.05+(1.5+2.6*q[2])*e[3]*u-4.9*u*u,e[2]+Math.sin(a)*(.3+1.1*u*q[1]*e[3]));O3.scale.setScalar((.5+q[1])*(O3.position.y>-.1?1:0)+1e-4)}O3.updateMatrix();spl.setMatrixAt(i,O3.matrix)});spl.instanceMatrix.needsUpdate=true};
// how high the water sits on the hull
const SK=[[0,.27],[1.0,.325],[4.6,.328],[6.6,.38],[7.9,.448],[9,.45],[10.6,.52],[11.6,.57],[13.4,.68],[15.4,.80],[16.4,.95],[18.2,2.2],[23.4,2.6],[23.41,.16],[25.6,.25],[26.6,.325],[99,.325]],PT=[[4.9,6.4,1],[9.2,10.6,2],[11.3,12.6,3]];
const drop=dropper([[4.7,0,.3,.3,4,-2],[9.3,0,.2,.3,6,-2],[11.4,0,.2,.3,8,-2],[16,0,0,.3,14,-2.5]]);
TX=[[-.9,2.1,'The water hit|[his line.]'],[2.35,4.3,'The rule was:|[row home.]'],[4.55,6.5,'He painted|[a new line.]'],[6.8,8.8,'The water hit|[that one too.]'],[9.05,10.9,'So he painted [another.]'],[11.2,12.9,'And [another.]'],[13.2,15.3,'The water never|[read the line.]'],[15.6,17.8,'It just kept [coming.]'],[18.3,20.8,'A line you move|is just [paint.]'],[21.1,23.2,'Your stop is|[the line.]'],[23.6,25.4,'New boat.|[Same leak.]'],[25.8,27.7,'The water hit the line.'],[27.9,30.2,'He [rowed home.]'],[30.6,33.0,'Wet socks.|[Still has a boat.]'],[33.3,35.8,'Send this to the friend|who [moves his stop.]']];OF=36;
scene=t=>{const N2=t>=23.4,dn=N2?sm((t-24)/7):0;night(dn,24,120);wn.offset.set(t*.012,t*.02);const e=a=>t-a,sk=walk(t,SK),home=N2?sm(e(28)/2.6):0,X=N2?lp(17.5,22.6,home):0,rk=.045*Math.sin(t*1.4),under=sm(e(16.2)/1.6)*(N2?0:1);
bt.position.set(X,WY(t)-sk,0);bt.rotation.set(rk+.5*under,0,.03*Math.sin(t*1.1+1)+(N2?0:.32*under));bt.visible=!(t>19&&t<23.4);
const nl=t<6.0?0:t<10.2?1:t<12.3?2:3;LN.forEach((m,i)=>{const s=PT.find(p=>p[2]==i),k=N2?(i==0?1:0):i==0?1:s?sm((t-s[0]-.2)/(s[1]-s[0]-.4)):0;m.visible=k>0;m.geometry.setDrawRange(0,Math.floor(m.geometry.index.count*k));m.material.emissiveIntensity=N2||i==nl?.9:.18;m.material.color.set(N2||i==nl?'#ff8a2a':'#6d4630');m.material.emissive.copy(m.material.color)});
const iw=N2?.10:cl((sk-.3)/.55)*.55+.08;bw.position.y=.1+iw;bw.scale.set(HL*.86*Math.min(1,.55+iw*.8),prof(0)*.88*Math.min(1,.62+iw*.7),1);
let x=X-.05,y=bt.position.y+.13,z=0,ry=.15,mo={},hurt=N2?lp(.32,.12,sm(e(26)/8)):t<4.6?.12:lp(.2,.95,cl(e(4.6)/11.4));const P_=PT.find(p=>t>=p[0]-.25&&t<p[1]+.2);br_.visible=false;
if(N2&&t<30.4){const p=t*3.3,on_=t>27.9;ry=-PIx/2;x=X+.55;y+=.02;mo={crouch:1.35,lean:on_?.25+.3*Math.sin(p):.1,lift:on_?.95+.35*Math.sin(p):.4,liftR:on_?.95+.35*Math.sin(p):.4,bend:.5-.3*Math.sin(p),bendR:.5-.3*Math.sin(p),nod:on_?0:.35};y-=.06}
else if(N2){const k=sm(e(30.4)/.9);x=lp(X+.4,DX+1.4,k);y=lp(bt.position.y+.13,.68,sm(k*1.6))+.35*Math.sin(PIx*k);z=.1*k;ry=lp(-PIx/2,.35,sm(e(31)/.8));mo={ph:t*7,am:1-k,nod:.45*e01(t,31.4,32.8)}}
else if(t<16.2){const pk=P_?e01(t,P_[0]-.1,P_[1]-.1,.25,.25):0;ry=.12;z=.12+.12*pk;mo={crouch:.25+.75*pk,lean:.75*pk,lift:.9*pk,bend:.25*pk,liftR:.1,nod:.3+.2*pk,bal:.35*(1-pk),turn:P_?0:.35*Math.sin(t*1.3)*cl(e(13)/1)};if(t<1.6)mo={...mo,bal:.9,crouch:.4,lean:.15};if(t>13){mo.lift=1.2*Math.abs(Math.sin(t*4));mo.liftR=1.2*Math.abs(Math.sin(t*4+1.5));mo.bal=.8}
if(P_){const L0=LV[P_[2]-1],L1=LV[P_[2]],u=sm((t-P_[0]-.2)/(P_[1]-P_[0]-.4));br_.visible=true;br_.position.set(lp(-1.72,1.72,u),bt.position.y+L1+.16,hz_(lp(-.86,.86,u),L1)+.10);br_.rotation.set(-.6,0,.5*Math.sin(t*16));x=lp(-1.15,1.15,u)}}
else{const k=sm(e(16.2)/1.4);x=lp(0,.3,k);z=lp(.1,.7,k);y=lp(bt.position.y+.13,-1.42,k);y=t<17.6?Math.max(-1.5,y):-1.42;y+=.07*Math.sin(t*2.2);ry=.2;mo={lift:1.7+.35*Math.sin(t*4),liftR:1.7-.35*Math.sin(t*4),bal:.9,bend:.3,bendR:.3,nod:-.25,ph:t*5,am:.5}}
act(t,x,y,z,ry,{...mo,hurt});oar.forEach((o,i)=>{const s=i?1:-1,p=t*3.3,on_=N2&&t>27.9&&t<30.6;o.visible=bt.visible;o.position.set(X-.05+(on_?.18*Math.sin(p):0),bt.position.y+.92,s*.95);o.rotation.set(s*(on_?.28+.14*Math.cos(p):.0),on_?-s*.55*Math.sin(p):s*.9,0);if(!on_){o.position.set(X-.2,bt.position.y+.70,s*.42);o.rotation.set(0,PIx/2+.05*s,0)}});
lbx.visible=lgl.visible=bt.visible&&!under||N2;lbx.position.set(X+1.42,bt.position.y+1.05,0);lgl.position.copy(lbx.position);lp_.position.set(X+1.2,Math.max(.4,bt.position.y+1.35),.9);lp_.intensity=(15+1.5*Math.sin(t*13))*(1-under*.8);
glint.forEach((g,i)=>{g.position.set(X+g.q[0],.05,g.q[1]);g.material.opacity=.10+.16*Math.max(0,Math.sin(t*1.7+g.q[2]));g.scale.set(1.3,.10,1)});
splash(t,[[.35,.9,.8,.7],[8.0,-.6,.8,.7],[11.7,.5,.8,.9],[15.4,0,.8,1.1],[16.4,.2,.7,1.4],[17,-.4,.7,1.2]]);[.35,8,11.7].forEach(q=>jolt(t,q,.10,6));jolt(t,16.4,.35,5);drop(t);flakes(t,X,0,0,.5);sun(X,0,0,dn,-7,17,11);
if(t<2.25)look([1.0,.95,5.0-.2*t],[.1,.85,0],50);
else if(t<4.5)look([1.8,1.25,5.4],[.05,1.0,0],48);
else if(t<6.65)look([1.1,1.0,4.9],[.0,.95,.2],50);
else if(t<8.95)look([-1.0,.55,4.9],[0,.98,.2],50);
else if(t<11.05)look([1.1,1.05,4.8],[0,.95,.2],50);
else if(t<13.1)look([-1.1,.8,4.7],[.05,.95,.2],50);
else if(t<15.5)look([.3,3.8,3.4],[0,.2,0],52);
else if(t<18.1)look([1.7,.75,5.0],[.1,.35,.1],50);
else if(t<21)look([.9,.55,3.0],[.3,.42,.6],46);
else if(t<23.4)look([1.2,3.2+.4*e(21),9.5+.5*e(21)],[.2,.1,-1],46);
else if(t<25.7)look([X+1.8,1.2,5.3],[X,.85,0],48);
else if(t<27.8)look([X+1.0,.8,4.6],[X+.2,.9,.2],50);
else if(t<30.4)look([X+2.6,1.5,6.8],[X+.6,.95,-.4],50);
else{const k=sm(e(30.4)/3.5);look([DX+2.6-.3*k,2.0,6.6-.8*k],[DX+1.0,1.45,-.7],48)}}
}
