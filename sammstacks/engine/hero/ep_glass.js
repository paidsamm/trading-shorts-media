// @suits
indoor();S.background=new T.Color('#070a16');
const RW=5.2,RH=3.5,ZB=-2,ZF=1.35,cw=pbr('snow',3,2,{color:'#6f7ba6',ns:1.1}),stl=met('#6d7898');
{const f=new T.Mesh(new T.PlaneGeometry(RW,ZF-ZB),pbr('metal',4,3,{color:'#4c5678',metalness:.3}));f.rotation.x=-PIx/2;f.position.set(0,0,(ZF+ZB)/2);f.receiveShadow=true;S.add(f);box(RW+.4,RH,.2,cw,0,RH/2,ZB-.1,S,.01);[-1,1].forEach(s=>box(.2,RH,ZF-ZB+.2,cw,s*(RW/2+.1),RH/2,(ZF+ZB)/2,S,.01));box(RW+.4,.2,ZF-ZB+.4,cw,0,RH+.1,(ZF+ZB)/2,S,.01);box(RW+.5,.16,.16,stl,0,.0,ZF+.05,S,.02);box(RW+.5,.2,.2,stl,0,RH,ZF+.05,S,.02);[-1,1].forEach(s=>box(.2,RH,.2,stl,s*(RW/2+.05),RH/2,ZF+.05,S,.02));[[-1.5,.9],[1.4,1.0]].forEach(([x,w])=>box(w,.04,.04,stl,x,2.8,ZB+.05,S,.01));for(let i=0;i<5;i++)for(let j=0;j<2;j++)ball(.03,stl,-2.4+i*1.2,.4+j*2.7,ZB+.02)}
// lamp + pipes
const lmp=box(1.5,.06,.4,new T.MeshBasicMaterial({color:new T.Color('#dfe9ff').multiplyScalar(1.4)}),0,RH-.06,-.3,S,.02);lmp.castShadow=false;const tp=new T.SpotLight('#dfe8ff',44,8,1.0,.8,1.3);tp.position.set(.2,RH-.1,.9);tp.target.position.set(0,.6,-.8);tp.castShadow=true;tp.shadow.mapSize.set(1024,1024);tp.shadow.bias=-.0006;S.add(tp,tp.target);const frt=new T.PointLight('#aebcff',6.5,9,1.4);frt.position.set(-1.2,2.0,3.6);S.add(frt);const rl=new T.PointLight('#ff3a3a',0,6,1.4);rl.position.set(1.7,3.0,-1.2);S.add(rl);const rb=ball(.12,new T.MeshBasicMaterial({color:'#ff3a3a'}),1.7,3.12,-1.75);rb.castShadow=false;const rg=glow('#ff3a3a',1.5,.4);rg.position.set(1.7,3.12,-1.6);
const PX=-1.08,PZ=-1.5;cyl(.17,.17,.6,stl,PX,RH-.25,PZ,S,22);cyl(.22,.22,.1,stl,PX,RH-.55,PZ,S,22);
const wm=new T.MeshStandardMaterial({color:'#4f9cf5',transparent:true,opacity:.75,roughness:.25,envMapIntensity:.5,emissive:'#1f62d8',emissiveIntensity:.4,depthWrite:false}),jet=new T.Mesh(new T.CylinderGeometry(.11,.16,1,18,10),wm);S.add(jet);const jp=jet.geometry.attributes.position.array.slice();
// water: a body you look into through the glass, and a moving top
const wbM=new T.MeshBasicMaterial({color:'#1450c8',transparent:true,opacity:.46,depthWrite:false}),wb=new T.Mesh(new T.PlaneGeometry(RW,1),wbM);wb.position.z=ZF-.02;wb.renderOrder=5;S.add(wb);
const wt=new T.Mesh(new T.PlaneGeometry(RW,ZF-ZB,44,28),new T.MeshStandardMaterial({color:'#2a78e6',transparent:true,opacity:.72,roughness:.22,envMapIntensity:.45,emissive:'#1450c8',emissiveIntensity:.30,side:T.DoubleSide,depthWrite:false}));wt.geometry.rotateX(-PIx/2);wt.position.z=(ZF+ZB)/2;wt.renderOrder=4;S.add(wt);const edge=box(RW,.018,.012,new T.MeshBasicMaterial({color:'#cfe6ff',transparent:true,opacity:.85}),0,0,ZF-.01,S,.003);edge.castShadow=false;
const bub=[...Array(46)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,10),new T.MeshPhysicalMaterial({color:'#e6f3ff',transparent:true,opacity:.55,roughness:.02,emissive:'#9fd0ff',emissiveIntensity:.5}));S.add(m);return m});
// the box: BREAK GLASS
const BX=.62,BY=1.52,BZ=ZB+.02,bxg=grp();bxg.position.set(BX,BY,BZ);const red=new T.MeshStandardMaterial({color:'#c01a2c',roughness:.45,metalness:.2});box(.78,.92,.06,red,0,0,.03,bxg,.03);[[0,.43,.78,.06],[0,-.43,.78,.06]].forEach(([x,y,w,h])=>box(w,h,.2,red,x,y,.1,bxg,.015));[-1,1].forEach(s=>box(.06,.92,.2,red,s*.36,0,.1,bxg,.015));box(.66,.80,.02,new T.MeshStandardMaterial({color:'#f2ead6',roughness:.8}),0,0,.065,bxg,.01);
const lb=plate(.62,.17,[['TAKE THE LOSS','#1b2136',1]],'#ffd23f',bxg,520);lb.position.set(0,.30,.085);cyl(.17,.19,.05,met('#c3cbe2'),0,-.08,.09,bxg,30).rotation.x=PIx/2;const btn=cyl(.125,.125,.07,new T.MeshStandardMaterial({color:'#e0263e',emissive:'#ff2a3a',emissiveIntensity:.7,roughness:.3}),0,-.08,.13,bxg,30);btn.rotation.x=PIx/2;
const pane=new T.Mesh(new T.PlaneGeometry(.68,.82),new T.MeshPhysicalMaterial({color:'#cfe4ff',transparent:true,opacity:.17,roughness:.03,emissive:'#9fc4ff',emissiveIntensity:.25}));pane.position.z=.205;bxg.add(pane);{const g=new T.Mesh(new T.PlaneGeometry(.07,.95),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.22}));g.rotation.z=-.6;g.position.set(-.1,0,.207);pane.userData.g=g;bxg.add(g)}
const shr=[...Array(26)].map((_,i)=>{const r=rnd(i+5),s=new T.Shape();s.moveTo(0,0);s.lineTo(.05+.09*r(),.02*r());s.lineTo(.03*r(),.06+.09*r());const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshPhysicalMaterial({color:'#e3f0ff',transparent:true,opacity:.6,roughness:.03,side:T.DoubleSide,emissive:'#9fc4ff',emissiveIntensity:.35}));m.userData.q=[r()-.5,r()-.5,r(),r(),r()];S.add(m);return m});
// price screen above the box
const pc=ctex(620,200),pm=new T.Mesh(new T.PlaneGeometry(1.06,.34),new T.MeshBasicMaterial({map:pc.t}));pm.position.set(BX,2.26,ZB+.09);S.add(pm);box(1.16,.44,.08,met('#20263a'),BX,2.26,ZB+.03,S,.03);let pL='';const price=(n,c)=>{const s='-$'+n.toLocaleString('en-US');if(pL==s+c)return;pL=s+c;const g=pc.g;g.fillStyle='#07090f';g.fillRect(0,0,620,200);g.font='900 150px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,310,108,580);pc.t.colorSpace=T.SRGBColorSpace;pc.t.needsUpdate=true};
const drop=dropper([[7.2,-.3,0,-.7,5,0]]);
TX=[[-.9,2.1,'One button|would [stop it.]'],[2.4,4.2,'It said:|[take the loss.]'],[4.5,6.2,'$80.|He [didn’t want to.]'],[6.5,8.2,'The water|hit his [knees.]'],[8.5,10.2,'Then his [chest.]'],[10.5,12.3,'“Maybe it goes|[back down.]”'],[12.7,14.4,'It [didn’t.]'],[14.8,16.7,'Under water,|he [finally hit it.]'],[17.0,19.0,'It still worked.|It just cost [$1,600.]'],[19.3,21.3,'It was $80|when he [first looked.]'],[21.7,23.5,'Next time|he [hit it at $80.]'],[23.8,25.7,'Wet socks.|[Still in the game.]'],[26.1,28.4,'Send this to the one who|[can’t click close.]']];OF=28.7;
const HIT=15.75,H2=22.55;
const LV=[[0,1.60],[2.25,1.68],[2.26,.03],[4.4,.07],[6.4,.30],[8.3,.72],[8.35,1.0],[10.3,1.42],[12.4,1.66],[13.9,2.78],[HIT+.3,2.86],[19.0,.10],[21.4,.03],[21.5,.03],[H2+.2,.15],[25,.08],[40,.04]],PR=[[0,1190],[2.25,1260],[2.26,80],[4.5,80],[6.2,140],[8.3,310],[10.3,900],[12.4,1240],[14.4,1500],[HIT,1600],[21.45,1600],[21.46,60],[H2,80],[40,80]];
scene=t=>{const e=a=>t-a;night(0,14,40);indoor();S.background=new T.Color('#070a16');S.fog.color.set('#0c1020');hemi.intensity=.24;S.environmentIntensity=.34;key.intensity=.1;key.position.set(-3,9,6);key.target.position.set(0,0,0);
const hk=t<2.26,W=walk(t,LV),und=t>13.2&&t<16.9,done=t>HIT&&t<21.46||t>H2,dr=t>HIT&&t<19.2,P=Math.round(walk(t,PR)/10)*10;price(P,t>H2?'#4be0a0':done?'#ffb347':'#ff4a5a');
// water
const ch=dr?.05:hk||t<13.9?.022:.02,wy=(x,z)=>ch*(Math.sin(x*3.1+t*3.4)+.7*Math.sin(z*4.3-t*2.9)+.5*Math.sin((x+z)*6.1+t*5))+.05*Math.exp(-((x-PX)**2+(z-PZ)**2)*2)*Math.sin(t*16-Math.hypot(x-PX,z-PZ)*9)*(done?0:1);const p=wt.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,wy(p.getX(i),p.getZ(i)+wt.position.z)*Math.min(1,W*3));p.needsUpdate=true;wt.geometry.computeVertexNormals();wt.position.y=W;wb.scale.y=W;wb.position.y=W/2;wb.position.z=t>14.5&&t<16.95?.5:ZF-.02;edge.position.y=W;wbM.opacity=und?.40:.46;
jet.visible=!(done&&t>HIT+.35&&t<21.46)&&!(t>H2+.35);const jt=RH-.55,jl=Math.max(.05,jt-W);jet.scale.set(1,jl,1);jet.position.set(PX,W+jl/2,PZ);{const q=jet.geometry.attributes.position;for(let i=0;i<q.count;i++){const y=jp[i*3+1],k=1+.16*Math.sin(y*14+t*26+jp[i*3]*30);q.setX(i,jp[i*3]*k);q.setZ(i,jp[i*3+2]*k)}q.needsUpdate=true}
const al=!done&&t>4?1:hk?1:0;rl.intensity=al*(9+9*Math.sin(t*7));rg.material.opacity=al*(.35+.3*Math.sin(t*7));rb.material.color.set(al&&Math.sin(t*7)>-.3?'#ff4a4a':'#4a1420');
// glass
const br_=t>HIT&&t<21.46?HIT:t>H2?H2:0,uu=br_?t-br_:0;pane.visible=pane.userData.g.visible=!br_;btn.position.z=.13-.035*(br_?1-sm((uu-.35)/.3)*.0:0);btn.material.emissive.set(br_?'#25d08a':'#ff2a3a');btn.material.color.set(br_?'#0f9a62':'#e0263e');shr.forEach((s,i)=>{s.visible=br_>0&&uu<(br_==HIT?3.4:9);if(!s.visible)return;const q=s.userData.q,wet=br_==HIT,g=wet?.28:4.6,x0=BX+q[0]*.62,y0=BY+q[1]*.76,vy=.2+.5*q[2];let y=y0+vy*uu*(wet?.6:1)-g*uu*uu,tf=1;if(y<.02){y=.02;tf=0}const ue=tf?uu:Math.sqrt((y0+.4)/g);s.position.set(x0+(q[3]-.5)*.9*ue*(wet?.5:1),y,BZ+.22+(.3+.9*q[4])*ue*(wet?.6:1));s.rotation.set(q[2]*6*ue+(tf?0:1.5),q[3]*5*ue,q[4]*6*ue)});
bub.forEach((b,i)=>{const r=rnd(i+90),a=r(),c=r(),d=r(),sp=.55+.6*r(),nr=i<18;let on=W>.4,x,z;if(nr){x=PX+(a-.5)*.5;z=PZ+(c-.5)*.5}else if(und||hk){x=-.2+(a-.5)*.5;z=-.5+(c-.5)*.4}else on=false;const u=(t*sp+d)%1;b.visible=on&&(!nr||!done);b.position.set(x+.05*Math.sin(t*5+i),nr?W-(1-u)*Math.min(W,1.1):lp(Math.min(W,und?1.9:1.2),W,u),z);b.scale.setScalar((.008+.014*c)*(.6+.6*u))});
// him
const hurt=hk?.78:t<6.3?lp(.05,.18,cl(e(2.3)/4)):t<HIT?lp(.18,.95,cl(e(6.3)/8.5)):t<21.46?lp(.95,.45,sm(e(HIT+.4)/5)):.06;let x=-.38,y=0,z=-.78,ry=.25,o={lift:.3,liftR:.3,bend:.3,bendR:.3,nod:0},prs=0;const fbx=PIx*.80;
if(hk){y=.05*Math.sin(t*3);ry=.35;o={lift:1.45+.12*Math.sin(t*6),liftR:1.4+.12*Math.cos(t*5),bend:.35,bendR:.35,nod:-.34,turn:lp(0,-1.0,0)}}
else if(t<4.4){ry=fbx;o.nod=.02;x=-.42;z=-.55}
else if(t<6.4){const s=sm(e(5.0)/.5);ry=lp(fbx,.3,s);o={lift:.35,liftR:.35,bend:1.55,bendR:1.55,nod:.05,turn:t>5.4?.35*Math.sin(e(5.4)*8)*(t<6.2?1:0):0}}
else if(t<8.4){ry=.3;o.nod=.42;o.lift=o.liftR=.7;o.bend=o.bendR=.6;o.bal=.15*Math.sin(t*3)}
else if(t<10.4){ry=.2;o={lift:1.35,liftR:1.35,bend:.9,bendR:.9,nod:-.12,bal:.2*Math.sin(t*2.6)}}
else if(t<12.5){ry=.1;o={lift:1.4,liftR:1.4,bend:1.1,bendR:1.1,nod:-.30,turn:-.75*sm(e(10.7)/.4)*(1-sm(e(11.6)/.4))}}
else if(t<16.9){const f=sm(e(12.6)/1.2);y=.42*f*(1-sm(e(16.2)/.7))+.05*Math.sin(t*1.9)*f;const s=sm(e(14.45)/.6);ry=lp(.2,fbx,s);x=lp(-.38,-.02,s);z=lp(-.78,-1.12,s);if(s>0)y=lp(y,.10+.04*Math.sin(t*2),s*(1-sm(e(16.2)/.7)));o={lift:lp(1.9,1.1,s)+.35*Math.sin(t*3.4),liftR:lp(1.8,.8,s)+.35*Math.cos(t*3),bend:.5,bendR:.5,nod:-.1,lean:.1*Math.sin(t*1.7)};prs=t>14.8?1:0}
else if(t<19.2){y=0;ry=lp(fbx,.35,sm(e(17.3)/.5));x=-.12;z=-.9;const k=sm(e(17.8)/.5);o={lean:.5*k,nod:.25*k,lift:.75,liftR:.75,bend:.25,bendR:.25,crouch:.25*k,bal:.06*Math.sin(t*9)*k}}
else if(t<21.46){x=-.35;z=-.6;ry=PIx*.82;o={nod:-.10,lean:.05,lift:.22,liftR:.22,bend:.15,bendR:.15}}
else if(t<23.6){x=lp(-1.4,-.02,sm(e(21.5)/.75));z=lp(-.6,-1.12,sm(e(21.5)/.75));ry=lp(PIx/2,fbx,sm(e(22.0)/.3));o={ph:t*8,am:.6*(1-sm(e(22.0)/.25)),lift:.35,liftR:.35};prs=t>22.1?1:0;if(t>23.0)prs=1-sm(e(23.0)/.35)}
else{x=-.15;z=-.35;ry=.12;o={nod:t<24.6?.38*sm(e(23.9)/.3)*(1-sm(e(24.4)/.3)):0,lift:.25,liftR:.25,bend:.2,bendR:.2}}
act(t,x,y,z,ry,{...o,hurt});const B=man.B;['L','R'].forEach((q,i)=>{if(und&&t<16.6){B['hp'+q].rotation.x=-.25+.40*Math.sin(t*3.2+i*3);B['kn'+q].rotation.x=.5+.35*Math.sin(t*3.2+i*3+1)}else if(t>24.5&&t<25.7&&i==0){const k=sm(e(24.5)/.25)*(1-sm(e(25.4)/.3));B.hpL.rotation.x=-.75*k;B.knL.rotation.x=.55*k+.25*k*Math.sin(t*30)}});
if(prs){const h=t<20?HIT:H2,tp_=V3(BX,BY-.08,BZ+.21),bk=V3(BX-.35,BY-.05,BZ+.75);let k;if(t<20){const bang=t<15.0?0:t<h?Math.max(0,Math.sin((t-15.0)*PIx/.25)):1;k=t>=h?1:bang*.72;if(t>16.5)k=1-sm(e(16.5)/.4)}else k=t<h?sm((t-h+.16)/.16):1;const tg=bk.clone().lerp(tp_,k);ik(man,'R',tg,V3(.2,-1,.4),t<20?sm(e(14.8)/.25):prs*sm(e(22.1)/.2))}
br.forEach(b=>{b.material.opacity=0});
jolt(t,HIT,.35,6);jolt(t,H2,.18,8);if(t>14.9&&t<HIT)jolt(t,Math.floor((t-15)*4)/4+15+.12,.08,12);drop(t);
if(hk)look([-.55+.12*t,1.72,1.9-.12*t],[-.22,1.72,-.9],62);
else if(t<4.35)look([BX-.12,BY+.2,.85-.12*e(2.3)],[BX,BY+.46,ZB],54);
else if(t<6.4)look([.45,1.65,3.1],[.05,1.62,-.8],52);
else if(t<8.35)look([-.1,1.25,3.6-.1*e(6.4)],[0,1.36,-.8],55);
else if(t<10.4)look([.3,1.6,2.9],[.08,1.58,-.8],54);
else if(t<12.55)look([-.35,1.72,2.05],[-.18,1.78,-.8],54);
else if(t<14.5)look([.1,1.7,3.9],[0,1.72,-.8],56);
else if(t<16.95)look([-.35-.05*e(14.5),1.62,.85],[.36,1.95,-1.7],62);
else if(t<19.2)look([.1,1.6,4.0],[.12,1.45,-.8],56);
else if(t<21.46)look([.0,1.72,1.7-.1*e(19.2)],[.40,1.95,-1.9],58);
else if(t<23.65)look([-.55,1.7,1.35],[.28,1.86,-1.6],62);
else look([.25-.1*e(23.65),1.35,3.3],[-.02,1.44,-.4],54);
LB=null}
}
