const O2=60,OX=t=>t<27.4?0:O2,hf=(x,z)=>.10*hN(x*1.3,z*1.3)*sm((Math.hypot(x-(x>30?O2:0),z)-1.6)/3)+sm((Math.hypot(x-(x>30?O2:0),z)-8)/14)*(1.2+.7*hN(x*.6,z*.6));
terr(hf,-24,30,-30,14,260,220);terr(hf,36,84,-30,14,240,220);
{const L=[],r=rnd(16);for(const o of[0,O2])for(let i=0;i<46;i++){const a=-.15-r()*2.85,d=12+r()*18;L.push([o+Math.cos(a)*d,Math.sin(a)*d,.9+r()*1.4])}forest(L,hf)}
// boulders sheltering the second fire
{const r=rnd(3),rk=pbr('snow',2,2,{color:'#5a6078',ns:2}),RK=[[-2.6,-1.5,1.7],[-1.2,-2.6,1.9],[.9,-2.9,2.1],[2.7,-2.0,1.6],[-3.4,.2,1.2],[3.6,-.5,1.1]];RK.forEach(([x,z,s],i)=>{const g=new T.IcosahedronGeometry(1,5),p=g.attributes.position;for(let k=0;k<p.count;k++){const a=p.getX(k),b=p.getY(k),c=p.getZ(k),q=1+.16*Math.sin(a*3+i)*Math.cos(b*2.6+i*2)+.09*Math.sin(c*6+a*4+i)-.10*Math.abs(Math.sin(b*5+c*3));p.setXYZ(k,a*q,b*q,c*q)}g.computeVertexNormals();const m=new T.Mesh(g,rk);m.scale.set(s,s*1.12,s*.9);m.position.set(O2+x,s*.45,z);m.castShadow=m.receiveShadow=true;S.add(m);const c=new T.Mesh(g,snM);c.scale.set(s*.86,s*.42,s*.78);c.position.set(O2+x,s*1.22,z);S.add(c)})}
const wm=pbr('wood',1,2,{color:'#b98a74',ns:1.4}),sto=pbr('snow',1,1,{color:'#6b6f82',ns:1.6}),lgs=[];
for(const o of[0,O2]){const r=rnd(9);for(let i=0;i<11;i++){const a=i/11*PI2,b=new T.Mesh(new T.DodecahedronGeometry(.15+.05*r(),1),sto);b.position.set(o+Math.cos(a)*.62,.06,Math.sin(a)*.62);b.rotation.set(r()*3,r()*3,0);b.castShadow=b.receiveShadow=true;S.add(b)}for(let i=0;i<5;i++){const a=i/5*PI2+.3,c=cyl(.055,.065,.78,wm,o+Math.cos(a)*.17,.24,Math.sin(a)*.17,S,10);c.rotation.set(Math.sin(a)*-.72,0,Math.cos(a)*.72)}
const L=cyl(.24,.26,1.9,wm,o-1.62,.24,.1,S,18);L.rotation.x=PIx/2;L.rotation.z=.05;const sc=cyl(.2,.2,1.7,snM,o-1.72,.36,.1,S,14);sc.rotation.x=PIx/2;sc.scale.set(.8,1,.55)}
// flame: soft teardrops
const flT=(()=>{const c=ctex(128,256),g=c.g;for(let i=60;i>0;i--){const k=i/60;g.fillStyle=`rgba(255,255,255,${.045})`;g.beginPath();g.moveTo(64,256-250*k);g.bezierCurveTo(64+18*k,256-150*k,64+62*k,256-90*k,64+44*k,256-34*k);g.quadraticCurveTo(64,256+4,64-44*k,256-34*k);g.bezierCurveTo(64-62*k,256-90*k,64-18*k,256-150*k,64,256-250*k);g.fill()}c.t.needsUpdate=true;return c.t})();
const NFm=30,fr2=rnd(12),FLM=[...Array(NFm)].map((_,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:flT,toneMapped:false,color:'#ff8a2a',transparent:true,depthWrite:false,fog:false}));m.renderOrder=3+i;m.q=[fr2(),fr2(),fr2(),fr2()];m.center.set(.5,0);S.add(m);return m}),FL=new T.PointLight('#ff8a35',40,22,1.5);FL.castShadow=false;S.add(FL);const FG=glow('#ff8a35',5,.6),EMB=glow('#ff5a1a',1.0,.8);
const NE=90,eq=rnd(5),EQ=[...Array(NE)].map(()=>[eq(),eq(),eq(),eq()]),EM=new T.InstancedMesh(new T.SphereGeometry(.012,6,5),new T.MeshBasicMaterial({color:new T.Color('#ffb04a').multiplyScalar(2),fog:false}),NE);EM.frustumCulled=false;S.add(EM);
const smk=[...Array(9)].map((_,i)=>{const g=glow('#8d93b5',1.4,.05);g.i=i;return g});
const flame=(t,ox,F,wd,fl=0)=>{const h=.5+1.9*F+1.0*fl;FLM.forEach((m,i)=>{const q=m.q,a=mm(t*(1.1+q[0]*.9)+q[1],1),r0=.20*(1-a)*(.5+F),x=ox+Math.cos(q[2]*7)*r0+wd*a*a*h*.55,y=.16+a*h*.55;m.position.set(x,y,Math.sin(q[2]*7)*r0);const s=(i%3==0?.62:1)*(1-a)*Math.sin(Math.PI*Math.min(1,a*3+.15))**.5*(.42+.50*F+.22*fl);m.scale.set(s*(.85+.3*Math.sin(t*17+i)),s*(1.5+.9*F),1);m.material.rotation=-wd*.55*(.4+a)+.12*Math.sin(t*9+i*2);m.material.color.set(i%3==0?(a<.45?'#ffe27a':'#ffb52e'):a<.3?'#ff9d1f':a<.62?'#ff6a10':'#d63405');m.material.opacity=F<.03?0:.80*(1-a*.5)});
const fk_=.88+.12*Math.sin(t*19)*Math.sin(t*7.3)+.06*Math.sin(t*31);FL.position.set(ox+wd*.2,.75+.4*F,0);FL.intensity=(4+36*F+16*fl)*fk_;FG.position.set(ox+wd*.15,.7+.3*F,0);FG.scale.setScalar(2.2+3.0*F+1.2*fl);FG.material.opacity=(.06+.17*F)*fk_;EMB.position.set(ox,.18,0);EMB.material.opacity=.25+.5*F;
EQ.forEach((q,i)=>{const a=mm(t*(.35+.4*q[0])+q[1],1);O3.position.set(ox+(q[2]-.5)*.5+wd*a*1.8+.2*Math.sin(t*2+i),.3+a*(1.6+2.4*q[3])*(.5+F),(q[3]-.5)*.6);O3.scale.setScalar(i<NE*(.12+.6*F+fl)?(1-a)*(.6+q[0]):1e-4);O3.updateMatrix();EM.setMatrixAt(i,O3.matrix)});EM.instanceMatrix.needsUpdate=true;
smk.forEach((g,i)=>{const a=mm(t*.22+i/9,1);g.position.set(ox+wd*a*2.2,1+a*3.2,0);g.scale.setScalar(.7+2*a);g.material.opacity=.07*(1-a)*(1.2-F)})};
const NW=70,wq=rnd(44),WQ=[...Array(NW)].map(()=>[wq(),wq(),wq(),wq()]),WS=new T.InstancedMesh(new T.BoxGeometry(1,.008,.008),new T.MeshBasicMaterial({color:'#cfdcff',transparent:true,opacity:.34,fog:false}),NW);WS.frustumCulled=false;S.add(WS);const gust=(t,ox,k)=>{WS.visible=k>.02;if(k<=.02)return;WQ.forEach((q,i)=>{O3.position.set(ox-7+mm(q[0]*14+t*(9+6*q[3]),14),.2+q[1]*3.2+.15*Math.sin(t*3+i),-2.5+q[2]*4.2);O3.rotation.set(0,0,.05*Math.sin(t*2+i));O3.scale.set((.5+1.1*q[3])*k,1,1);O3.updateMatrix();WS.setMatrixAt(i,O3.matrix)});WS.instanceMatrix.needsUpdate=true};
// things he burns
const gm=pbr('cloth',2,2,{color:'#7a5a44'}),PR=[0,1,2].map(()=>grp());[-1,1].forEach(s=>{const b=box(.13,.07,.2,gm,s*.09,0,0,PR[0],.035);b.rotation.y=s*.3;box(.05,.05,.1,gm,s*.17,0,.02,PR[0],.02)});{const pm=pbr('cloth',2,2,{color:'#7f9560',ns:1.2}),st=pbr('wood',1,1,{color:'#6a4636'});box(.42,.5,.26,pm,0,.25,0,PR[1],.10);box(.30,.2,.1,pm,0,.17,.16,PR[1],.04);box(.44,.12,.29,pm,0,.47,0,PR[1],.05);[-1,1].forEach(s=>box(.04,.5,.03,st,s*.12,.27,.15,PR[1],.01))}
{const hm=hp('cloth',1,{color:'#0a0a0d',ns:1,vertexColors:false}),b=box(.52,.11,.44,hm,0,.05,0,PR[2],.05);box(.30,.09,.22,hm,0,.12,-.10,PR[2],.05);const p=plate(.34,.14,[['PAID','#f2f2f2']],'#0a0a0d',PR[2]);p.rotation.x=-PIx/2;p.position.set(0,.112,.10)}
const TH=[[3.3,-.85,.62],[5.6,-.95,.75],[10.05,-.9,0]];
TX=[[.25,2.3,'The fire was dying.'],[2.6,4.5,'So he burned|his [gloves.]'],[4.8,6.7,'Then his [pack.]'],[7.0,8.9,'Each one bought him|a few [minutes.]'],[9.2,11.0,'Then he burned|[his coat.]'],[12.3,14.6,'Now he had nothing|left to burn.'],[16.0,18.2,'The fire is|your [eval.]'],[18.6,21.0,'The coat is another|[$150 reset.]'],[21.5,23.8,'He never asked why|it kept going out.'],[24.3,27.0,'He built it|[in the wind.]'],[27.7,29.4,'So he moved it.'],[29.8,32.0,'Same wood.|[It stayed lit.]'],[32.4,34.7,'Fix the reason.|Not the [account.]'],[35.2,38.8,'Save this before you|[buy another reset.]']];OF=39.3;
const drop=dropper([[3.5,-1.0,-.22,.3,5,.02],[5.8,-1.0,-.22,.3,6,.02],[7.8,-1.0,-.22,.3,6,.02],[10.2,-1.05,-.22,.2,14,.02],[13.4,-1.0,-.22,.3,12,.02],[15.2,-1.0,-.22,.3,12,.02]]);
const FK=[[0,.20],[2.6,.13],[3.4,.12],[3.9,.62],[5.5,.20],[6.1,.80],[8.6,.24],[10.1,.12],[10.7,1.0],[12.2,.55],[14.6,.05],[15.2,.0],[27.39,.02],[27.4,.0],[28.3,.05],[29.6,.62],[60,.66]];
scene=t=>{const ox=OX(t),wdv=t<27.4?.55+.35*Math.sin(t*1.7)+.9*e01(t,24.2,27.3)+.25*e01(t,12,16):.05*Math.sin(t*1.1),F=walk(t,FK),dn=sm((t-30)/8)*.55;night(dn,16,80);hemi.intensity*=.8;key.intensity*=.72;const fl=TH.reduce((a,q)=>a+e01(t,q[0]+.42,q[0]+.7,.12,.7)*.9,0);flame(t,ox,F,wdv,fl);
const bare=t>9.75&&t<27.4;man.coat(!bare);const cold=t<27.4?cl((.5-F)*1.6):0,shv=cold*.022*Math.sin(t*46);
const rd=t<3.4?.18:t<5.7?.32:t<10?.48:t<27.4?lp(.62,.95,cl((t-10)/4)):lp(.80,.14,sm((t-28)/8));
const rch=(t0,b=.35)=>e01(t,t0-.55,t0+.12,.35,.35);let o={hurt:rd},ry=PIx/2-.18,mz=.1,sit=1,mx=ox-1.55;
const th=TH.reduce((a,q)=>Math.max(a,rch(q[0])),0),off=e01(t,9.25,9.75,.2,.1),hug=cold*(1-th);
if(t>=27.4&&t<29.2){sit=0;mx=ox-1.05;Object.assign(o,{crouch:1.35,lean:.5,nod:.45,lift:.95,liftR:.9,bend:.35,bendR:.5})}else Object.assign(o,{lean:.22+.22*th+.12*hug,nod:.18+.15*hug+.35*e01(t,14.4,16)-.10*e01(t,35.5,39),lift:.62+.65*th+.1*hug+1.2*off,liftR:.62+.1*hug+1.2*off,bend:.75-.35*th+.9*hug,bendR:.75+.9*hug,bal:-.35*hug,turn:-.95*e01(t,35.4,60,.8)-.5*e01(t,24.5,27)+.0});
act(t,mx+shv,sit?-.52:-.05,mz,ry,o);if(sit){const B=man.B;['L','R'].forEach((q,i)=>{B['hp'+q].rotation.set(-1.42,0,(i?-1:1)*.13);B['kn'+q].rotation.set(1.28,0,0);B['an'+q].rotation.set(.12,0,0)})}br.forEach(b=>b.visible=t<27.4);
PR.forEach((g,i)=>{const[t0,hx,hz]=TH[i],e=t-t0;g.visible=t<27.4&&e<1.9&&(i<2||t>9.75);if(!g.visible)return;const rest=i==0?[-1.05,.5,.42]:i==1?[-1.35,.02,1.05]:[-1.05,.55,.12],hand=[-.72,.78,.32];if(e<-.5&&i<2){g.position.set(...(i==0?[-1.02,.50,.30]:rest));g.rotation.set(0,.4,0);g.scale.setScalar(1)}else if(e<0){const k=sm((e+.5)/.45);g.position.set(...mix(rest,hand,k));g.rotation.set(0,.4,.3*k)}else{const k=cl(e/.42);g.position.set(lp(hand[0],0,k),lp(hand[1],.34,k)+.45*4*k*(1-k)*.5,lp(hand[2],0,k));g.rotation.set(k*2,.4+k,k*1.4);g.scale.setScalar(1-.85*sm((e-.6)/1.2))}if(i==0&&t<2.7)g.visible=true});
gust(t,ox,e01(t,12.2,15.6,.5,.4)*.7+e01(t,21.6,27.35,1.6,.05));drop(t);flakes(t,ox,-.5,0,t<27.4?1.6+3.2*e01(t,24.0,27.4)+1.2*e01(t,11.5,16):.35);sun(ox,0,0,dn,-8,18,8);TH.forEach(q=>jolt(t,q[0]+.45,.10,9));
moon.position.set(ox+10,46,-125);mg.position.set(ox+10,46,-124);
const e=a=>t-a;
if(t<2.5)look([ox+.95,1.25,4.6-.12*t],[ox-.72,1.12,0],46);
else if(t<4.7)look([ox+1.5,1.15,2.9],[ox-.85,1.05,.1],50);
else if(t<6.9)look([ox-.55,1.35,4.5],[ox-.75,1.15,0],46);
else if(t<9.1)look([ox+2.9,1.2+.03*e(6.9),2.2],[ox-.9,1.05,.05],50);
else if(t<11.9)look([ox+.9,1.3,4.2-.1*e(9.1)],[ox-.75,1.25,0],50);
else if(t<15.7)look([ox+1.0-.08*e(11.9),1.0,2.7],[ox-1.2,1.10,.1],46);
else if(t<21.2)look([ox+1.5,2.3+.06*e(15.7),8.2-.2*e(15.7)],[ox-.5,1.35,0],44);
else if(t<24)look([ox+1.05,.75,1.9],[ox-.6,.85,0],52);
else if(t<27.4)look([ox-.3+.1*e(24),1.6,6.6],[ox+.1,1.45,0],48);
else if(t<29.6)look([ox+1.7,1.0,3.3],[ox-.4,1.0,0],50);
else if(t<32.2)look([ox+.6,1.5,6.0-.2*e(29.6)],[ox-.35,1.5,0],48);
else if(t<34.9)look([ox+1.55,.9,2.9],[ox-.75,1.05,0],50);
else{const k=sm(e(34.9)/3);look([ox+1.0-.2*k,1.3,4.0-.5*k],[ox-1.0,1.35,0],46)}}
}
