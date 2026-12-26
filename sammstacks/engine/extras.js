// ================= BUSY LAYER
{const base=scene,EV=(n,f)=>Q[n]?Q[n].t+Q[n].L*f:1e9,sg=q=>q<0?-1:1;
const toastL=[];const toast=(t,app,txt,col='#ff2f4d',d=1.35)=>toastL.push({t,app,txt,col,d});
const hud=T0=>g=>{toastL.forEach(a=>{const e=T0-a.t;if(e<0||e>a.d)return;const k=bk(cl(e/.22))*(1-ei(cl((e-a.d+.2)/.2))),y=lp(-190,120,k);g.save();g.translate(W/2,y);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=30;g.fillStyle='rgba(24,24,32,.95)';g.beginPath();g.roundRect(-420,0,840,150,44);g.fill();g.shadowBlur=0;g.fillStyle=a.col;g.beginPath();g.roundRect(-392,27,96,96,26);g.fill();g.fillStyle='#fff';g.font='900 62px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText(a.app[0]=='S'?'%':a.app[0]=='M'?'M':'!',-344,78);g.textAlign='left';g.font='800 34px Montserrat';g.fillStyle='#aeb4c4';g.fillText(a.app,-268,48);g.font='900 48px Montserrat';g.fillStyle='#fff';g.fillText(a.txt,-268,102,660);g.restore()})};
const walk=(G,x0,x1,t0,t1,t,z,sc=1,y=0)=>{const u=cl((t-t0)/(t1-t0)),x=lp(x0,x1,u),mv=u>0&&u<1;G.g.scale.setScalar(sc);stand(G,x,z,mv?sg(x1-x0)*1.15:0,y+1.68*sc);if(mv)run(G,t*19,.8);return x};
const prop=()=>{const g=new T.Group();S.add(g);return g};

if(MODE=='year'){
 const H=['c','d','e','f'].map(n=>EV(n,.6)),MU=['m','n','o'].map(n=>Q[n]),NEW=Q.i.t+.12;
 const W0=MU[0]?MU[0].t-.05:H[0]+.25,W1=MU[1]?MU[1].t-.05:H[2]+.2,W2=MU[2]?MU[2].t-.05:H[3]+.45;
 // TV
 const tv=prop();box(3.3,2.25,.22,M('#14151d',{roughness:.35}),0,0,0,tv,.08);const tc=ctex(480,320),ts=new T.Mesh(new T.PlaneGeometry(3.05,2.0),new T.MeshBasicMaterial({map:tc.t,toneMapped:false}));ts.position.z=.12;tv.add(ts);
 const drawTV=(t,end)=>{const g=tc.g,cr=t>H[0]&&!end;g.fillStyle=cr?'#2a0a12':'#0b1a18';g.fillRect(0,0,480,320);g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=2;for(let i=1;i<6;i++){g.beginPath();g.moveTo(0,i*54);g.lineTo(480,i*54);g.stroke()}g.strokeStyle=cr?'#ff3a55':'#35e08a';g.lineWidth=9;g.lineJoin='round';g.beginPath();for(let i=0;i<=40;i++){const x=i*12,tt=t-(40-i)*.09;let y=215-22*Math.sin(tt*2.2)-12*Math.sin(tt*5.7)-((tt*14)%50);if(cr){const k=cl((tt-H[0])/.35);y=lp(y,300+6*Math.sin(tt*30),k)}i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();fit(g,end?'DAY 1':cr?'-$2,000':'+$'+(340+Math.floor(t*37)),150,46,270,60,cr?'#ff3a55':'#35e08a');tc.t.needsUpdate=true};
 // couch
 const co=prop(),cm=M('#2c8f8a'),cd=M('#24776f');box(4.0,.85,1.6,cm,0,.6,0,co,.18);box(4.0,1.6,.55,cd,0,1.35,-.65,co,.2);[-1.95,1.95].forEach(x=>box(.55,1.35,1.7,cd,x,.85,0,co,.2));[-.9,.9].forEach(x=>box(1.6,.35,1.3,M('#37a7a1'),x,1.12,.1,co,.13));box(.8,.75,.3,M('#ffd21f'),1.1,1.6,-.15,co,.12).rotation.z=.25;
 // plant
 const pl=prop();box(.9,.9,.9,M('#c4643a'),0,.45,0,pl,.14);const lv=[];for(let i=0;i<7;i++){const h=new T.Group();h.position.y=.85;h.rotation.y=i*.9;pl.add(h);const f=box(.34,1.7,.1,M(i%2?'#37a35a':'#2c8a4a'),0,.8,.12,h,.05);lv.push(h)}pl.position.set(5.0,0,-3.4);
 // dog
 const dog=prop(),df=M('#c98a4b'),dd=M('#8a5a2c'),dk=M('#17131a');const db=new T.Group();dog.add(db);box(.95,.8,1.5,df,0,.85,-.1,db,.2);const dh=new T.Group();dh.position.set(0,1.45,.65);db.add(dh);box(1.0,.88,.85,df,0,.2,0,dh,.2);box(.56,.4,.42,M('#ecc695'),0,.02,.5,dh,.14);box(.24,.16,.1,dk,0,.17,.72,dh,.05);[-1,1].forEach(s=>{box(.26,.62,.3,dd,s*.55,.2,-.05,dh,.1);box(.16,.2,.06,dk,s*.25,.36,.42,dh,.04);box(.05,.06,.03,M('#fff'),s*.25+.03,.41,.455,dh,.01)});box(1.0,.16,.9,M('#d3182f'),0,1.12,.5,db,.06);const tl=new T.Group();tl.position.set(0,1.15,-.8);db.add(tl);box(.2,.75,.2,dd,0,.3,0,tl,.08);const lg=[[-.3,.45],[.3,.45],[-.3,-.6],[.3,-.6]].map(([x,z])=>{const g=new T.Group();g.position.set(x,.55,z);dog.add(g);box(.26,.6,.28,df,0,-.25,0,g,.08);return g});
 const bin=new T.Group();db.add(bin);box(.09,.09,2.1,M('#7a5230'),0,0,0,bin,.03);box(.75,.7,.75,M('#e0364c'),0,-.15,-1.05,bin,.25);[[-.2,0],[.2,-.2],[0,-.35]].forEach(([x,y])=>box(.12,.12,.8,M('#fff'),x,y-.05,-1.05,bin,.04));bin.position.set(.62,1.75,.1);bin.rotation.x=-.25;
 const mv=guy({top:'#f2a51f',trim:'#c47e0c',pants:'#2a3350',skin:'#c98f62',hair:'#222222',style:'cap',capc:'#2a3350',logo:'REPO'});let mk='';
 // weather
 const NP=170,wr=rnd(77),wp=[...Array(NP)].map(()=>[(wr()-.5)*13,wr()*16,lp(-3,7,wr()),wr()]),wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(NP*3),3));const wc=ctex(64,64),q=wc.g.createRadialGradient(32,32,4,32,32,30);q.addColorStop(0,'#fff');q.addColorStop(.6,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');wc.g.fillStyle=q;wc.g.fillRect(0,0,64,64);wc.t.needsUpdate=true;const wm=new T.PointsMaterial({map:wc.t,color:'#fff',size:.2,transparent:true,depthWrite:false,fog:false}),wx=new T.Points(wg,wm);wx.frustumCulled=false;S.add(wx);
 const rgm=new T.BufferGeometry();rgm.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(NP*6),3));const rn=new T.LineSegments(rgm,new T.LineBasicMaterial({color:'#9fd0ff',transparent:true,opacity:.75,fog:false}));rn.frustumCulled=false;S.add(rn);
 const lf=[...Array(26)].map((_,i)=>{const b=box(.34,.05,.26,M(['#e0762a','#c9431f','#f0b02a'][i%3]),0,0,0,S,.02);b.castShadow=false;return b});
 const wk=t=>t<Q.c.t-.05?0:t<Q.d.t-.05?1:t<Q.e.t-.05?2:t<Q.f.t-.05?3:t<Q.g.t-.05?4:t<NEW?1:0;
 // light storm of bills on wins at the start
 const fire=[0,1,2,3].map(i=>bits(34,[['#ff2f4d','#fff'],['#ffd21f','#fff'],['#5aa2ff','#fff'],['#35e08a','#fff']][i],140+i,.2)),bill=[...Array(18)].map((_,i)=>box(.7,.04,.36,M(i%2?'#4fbf74':'#3aa35e'),0,0,0,S,.02));
 toast(Q.a.t+.5,'Mom','How is trading going?','#35a0ff',1.6);[2,5,10,19].forEach((n,i)=>toast(H[i]+.05,'Prop Firm',n+' accounts closed','#e0364c',1.0));if(MU[1])toast(MU[1].t+.1,'Mom','Did you eat today?','#35a0ff',1.15);toast(Q.g.t+.5,'SALE','Evals 80% off TODAY','#ff8a1f',1.7);toast(NEW+.45,'Mom','Proud of you','#35a0ff',1.8);
 scene=t=>{base(t);HUD=hud(t);const good=t>=NEW;
  // tv + mover
  const M0=W0-.95,g0=t>=W0-.1,w1=W1-.8,mm=t<W1-.95?0:t<NEW?1:2;mv.g.visible=true;let k;
  drawTV(t,good);co.visible=t<W1+1.7;tv.visible=!g0||t<W0+1.7||good;tv.scale.setScalar(1);tv.position.set(4.25,5.7,-4.72);tv.rotation.set(0,0,t>H[0]&&!good?.08*Math.sin(t*40)*Math.exp(-(t-H[0])*4):0);co.position.set(-3.2,0,-3.1);co.rotation.set(0,.18,0);co.scale.setScalar(1);
  if(mm==0){if(!g0)walk(mv,9,4.2,M0,W0-.1,t,-3.0);else{const x=walk(mv,4.2,-8.5,W0-.1,W0+1.6,t,-2.6);mv.aL.rotation.set(-3.0,0,-.15);mv.aR.rotation.set(-3.0,0,.15);tv.position.set(x,6.05+.12*Math.sin(t*19),-2.4);tv.rotation.set(0,0,.1*Math.sin(t*9.5))}k=t<M0||t>W0+1.6?'':'h'}
  else if(mm==1){if(t<W1-.1)walk(mv,-8.5,-3.2,W1-.9,W1-.1,t,-2.4);else{const x=walk(mv,-3.2,9,W1-.1,W1+1.65,t,-2.4);mv.aL.rotation.set(-3.0,0,-.15);mv.aR.rotation.set(-3.0,0,.15);co.position.set(x,4.0+.12*Math.sin(t*19),-2.6);co.rotation.set(0,0,.09*Math.sin(t*9.5))}k=t>W1+1.65?'':'h'}
  else{const x=walk(mv,9,4.0,NEW+.35,NEW+1.15,t,-.5);mv.aL.rotation.set(-3.0,0,-.15);mv.aR.rotation.set(-3.0,0,.15);tv.visible=t>NEW+.35;tv.position.set(x,6.0,-.3);k=t<NEW+.35?'':'h'}
  mv.g.visible=k=='h';if(mk!=mm){mv.face(mm==2?'happy':'smirk');mk=mm}
  const wl=H.filter(x=>t>x).length;lv.forEach((h,i)=>{const d=good?.35:.3+.36*wl;h.rotation.x=d+.05*Math.sin(t*2+i)});
  // dog
  const lh=H.filter(x=>t>=x).slice(-1)[0]||-9,de=t-lh,go=t>=W2-.05,bk2=t>NEW+.25;let dx=-1.35,dz=2.7,dr=.15,wkg=false,dy=0;bin.visible=t>Q.f.t+.2&&!bk2;
  if(go&&!bk2){const u=cl((t-W2+.05)/1.5);dx=lp(-1.35,6.5,u);dr=1.2;wkg=true;dz=4.1;dy=2.15}if(bk2){const u=eo((t-NEW-.25)/.9);dx=lp(-7,-2.3,u);dr=lp(1.35,.25,cl((u-.8)/.2));wkg=u<.95;dz=4.7;dy=1.75}
  dog.visible=!(go&&t>W2+1.5&&!bk2);dog.scale.setScalar(1.12);dog.position.set(dx,dy+(de>0&&de<.35?.7*Math.sin(de/.35*Math.PI):0)+(wkg?.13*Math.abs(Math.sin(t*14)):0),dz);dog.rotation.y=dr;tl.rotation.z=(t<H[0]||bk2?.7*Math.sin(t*16):.08*Math.sin(t*3));tl.rotation.x=t<H[0]||bk2?-.3:-1.7;dh.rotation.set(t>H[1]&&!bk2?.28:-.05,t<H[0]?.3*Math.sin(t*1.7):go&&!bk2?0:.45,.08*Math.sin(t*2.3));lg.forEach((l,i)=>l.rotation.x=wkg?.8*Math.sin(t*15+(i%3?0:Math.PI)):0);
  // weather
  const w=wk(t),a=wg.attributes.position.array,b=rgm.attributes.position.array;wx.visible=w==1||w==3;rn.visible=w==2;lf.forEach(x=>x.visible=w==4);
  if(w==1||w==3){wm.color.set(w==1?'#ffffff':'#ff9a2f');wm.size=w==1?.24:.16;wp.forEach((p,i)=>{const s=w==1?-2.2-p[3]:2.6+2*p[3];let y=((p[1]+s*t)%16+16)%16;a[i*3]=p[0]+.6*Math.sin(t*1.6+i);a[i*3+1]=y;a[i*3+2]=p[2]});wg.attributes.position.needsUpdate=true}
  if(w==2){wp.forEach((p,i)=>{let y=((p[1]-22*t*(1+p[3]*.4))%16+16)%16,x=p[0]+y*.12;b.set([x,y,p[2],x+.1,y+.9,p[2]],i*6)});rgm.attributes.position.needsUpdate=true;const z=t-H[1];if(z>.05&&z<.5)flash=Math.max(flash,.3*(Math.sin(z*60)>0?1:0)*Math.exp(-z*5))}
  if(w==4)lf.forEach((l,i)=>{const p=wp[i],y=((p[1]-3.6*t)%15+15)%15;l.position.set(((p[0]+5.5*t+i)%13+13)%13-6.5,y,p[2]*.8);l.rotation.set(t*4+i,t*3+i,t*5)});
  bill.forEach((l,i)=>{const p=wp[i+40],z=t-Q.a.t-.3,y=15-z*(5+3*p[3]);l.visible=z>0&&y>.05&&z<4;l.position.set(p[0]*.85+.7*Math.sin(t*3+i),y,p[2]);l.rotation.set(t*3+i,i,.6*Math.sin(t*4+i))});
  fire.forEach((f,i)=>f.go(t-NEW-.15-i*.28,[-3.4,3.5,-1.2,2.0][i],[12.5,13.2,11.8,12.8][i],-1,7,4,-9,1.1));
  H.forEach((x,i)=>{const e=t-x;if(e>0&&e<.22){cam.fov*=1-.10*(1-e/.22);cam.updateProjectionMatrix()}})}}

if(MODE=='evals'){
 const L1=Q.d.t+Math.min(.5,Q.d.L*.6),L2=Q.e.t+.42,FN=Q.g.t;
 const rk=M('#4a3140',{roughness:.95});box(15,.9,2.4,rk,0,5.0,-5.4,S,.25);for(let i=0;i<8;i++)box(1.6,4.6,2,rk,-7+i*2,2.3,-5.6,S,.25).rotation.y=i;
 const cs=[['#2f6fe0','cap','#ffd21f'],['#35a35e','messy'],['#8a4fd0','bun'],['#f2a51f','flat'],['#e0558a','bun'],['#2c8f8a','cap','#e0364c'],['#d8d8e6','messy']],sk=['#f0bd94','#8a5a3a','#e0a878','#c98f62','#f0bd94','#6d4630','#e0a878'];
 const FX=cs.map((c,i)=>{const G=guy({top:c[0],trim:c[0],pants:'#20202b',skin:sk[i],hair:['#17131a','#6b3f1d','#c98a2f'][i%3],style:c[1],capc:c[2]});G.i=i;G.x=-5.7+i*1.9;return G});
 const sgn=[['GO BIG','#e0364c',1],['$100','#1fa968',0],['SEND IT','#ff8a1f',4],['BE BORING','#2f6fe0',5]].map(([s,c,i])=>{const g=new T.Group();S.add(g);box(.12,1.3,.12,M('#a07850'),0,-.9,0,g,.03);box(2.0,.95,.1,M('#fff'),0,0,0,g,.05);const l=label(1.9,.85,(k,w,h)=>{k.fillStyle=c;k.fillRect(0,0,w,h);fit(k,s,w/2,h*.55,w*.9,h*.75,'#fff','Anton',400)},140);l.redraw();l.position.z=.056;g.add(l);g.i=i;return g});
 // shark
 const fin=prop();const sh=new T.Shape();sh.moveTo(-.75,0);sh.quadraticCurveTo(-.1,.7,.55,1.45);sh.quadraticCurveTo(.4,.6,.75,0);const fm=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),M('#5a4a66',{roughness:.5}));fm.position.z=-.11;fin.add(fm);fin.scale.setScalar(1.15);
 // plane
 const pn=prop();box(1.9,.6,.6,M('#e9ecf4'),0,0,0,pn,.25);box(.5,.12,2.4,M('#e0364c'),.1,.05,0,pn,.05);box(.35,.7,.12,M('#e0364c'),-.8,.4,0,pn,.05);const pr=box(.08,1.2,.14,M('#222'),1.0,0,0,pn,.03);const bn=label(5.2,1.0,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);fit(g,'PASS IN 1 DAY!',w/2,h*.55,w*.94,h*.8,'#e0364c','Anton',400)},120);bn.redraw();bn.material.side=T.DoubleSide;bn.position.set(-4.3,0,0);pn.add(bn);
 const er=[0,1,2,3,4,5].map(i=>bits(16,['#ff7a1f','#ffd21f','#ff3a1f'],200+i,.24)),pc=[0,1].map(i=>bits(40,['#fff3c4','#fff','#ffe08a'],220+i,.14)),mt=[...Array(6)].map((_,i)=>{const m=new T.Mesh(new T.IcosahedronGeometry(.34,0),new T.MeshStandardMaterial({color:'#5a2a1a',emissive:'#ff5a14',emissiveIntensity:1.6}));S.add(m);return m});
 toast(.35,'SALE','Evals 80% off TODAY','#ff8a1f',1.5);toast(Q.c.t+.7,'Group Chat','bro just size up','#8a4fd0',1.5);toast(L1+.1,'Prop Firm','You lost HALF your room','#e0364c',1.0);toast(Q.f.t+.15,'Prop Firm','Account closed','#e0364c',1.3);toast(Q.i.t+.35,'SALE','Reset now for $80','#ff8a1f',1.6);
 const fk={};
 scene=t=>{base(t);HUD=hud(t);const st=t<L1?'happy':t<L1+.7?'shock':t<L2?'worry':t<FN?'shock':'happy',R0=[L1,L2].filter(x=>t>=x).slice(-1)[0]||-9,e=t-R0;
  FX.forEach((G,i)=>{const s=.66,bo=Math.abs(Math.sin(t*(6+i%3)+i*1.3));stand(G,G.x,-5.2,-G.x*.05,5.45+1.68*s+(st=='happy'?.42*bo:e<.5?.7*Math.sin(cl(e/.5)*Math.PI):.06*bo));G.g.scale.setScalar(s);const u=st=='happy'?1:st=='shock'?.8:.3;G.aL.rotation.set(-2.7*u,0,-.3+.3*Math.sin(t*9+i));G.aR.rotation.set(-2.7*u,0,.3-.3*Math.sin(t*9+i));if(fk[i]!=st){G.face(st,.2);fk[i]=st}});
  sgn.forEach(g=>{const G=FX[g.i];g.position.set(G.x+.75,G.g.position.y+2.75,-4.7);g.rotation.z=.16*Math.sin(t*8+g.i)});
  const a=t*1.5,u=sm((t-L2+.2)/.6),gone=cl((t-L2-1.3)/.4);fin.visible=gone<1;const fx=lp(2.35+2.5*Math.cos(a),2.35+.9*Math.cos(a*2),u),fz=lp(1.6+2.2*Math.sin(a),1.8,u);fin.position.set(fx,-.15-1.8*gone+.08*Math.sin(t*5),fz);fin.rotation.y=u>.5?a*2:-a-Math.PI/2+Math.PI;
  const px=((t*4.6+3)%26)-9;pn.position.set(px,13.0+.25*Math.sin(t*2),-4);pn.rotation.z=.04*Math.sin(t*3);pr.rotation.x=t*40;bn.rotation.z=.03*Math.sin(t*6);
  er.forEach((b,i)=>{const p=1.5,z=(t+i*.27)%(p),n=Math.floor((t+i*.27)/p),r=rnd(n*7+i*31+3);r();b.go(z,(r()-.5)*10,.1,2+r()*4,2.4,7+4*r(),-.2,1.2)});
  mt.forEach((m,i)=>{const p=1.9,z=(t+i*.33)%p,n=Math.floor((t+i*.33)/p),r=rnd(n*11+i*17+5);r();const x=(r()-.5)*15;m.position.set(x-z*3,16-z*11,-7+r()*2);m.rotation.set(z*6,z*5,0)});
  pc[0].go(t-L2-.1,-3.5,7.5,-3.5,5,8,0,1.3);pc[1].go(t-L2-.2,3.5,7.5,-3.5,5,8,0,1.3);
  [L1,L2].forEach(x=>{const z=t-x;if(z>0&&z<.22){cam.fov*=1-.12*(1-z/.22);cam.updateProjectionMatrix()}})}}

if(MODE=='receipt'){
 const wat=(s,w)=>{const R=s.s.split(' '),x=q=>q.length+1.6+(/[.,?]$/.test(q)?2.2:0),TT=R.reduce((a,q)=>a+x(q),0);let c=0;for(const q of R){if(q.toLowerCase().startsWith(w))return s.t+c/TT*s.L+.09;c+=x(q)}return s.t+s.L*.6};
 const BL=[wat(Q.b,'blown'),wat(Q.c,'blown'),wat(Q.e,'blown')],PS=wat(Q.d,'passed'),DO=Q.g.t+Q.g.L*.35,FXT=Q.j.t+Q.j.L*.36;
 const ev=label(.9,1.1,(g,w,h)=>{g.fillStyle='#f3f6fb';g.fillRect(0,0,w,h);g.fillStyle='#1b6cff';g.fillRect(0,0,w,h*.32);fit(g,'EVAL',w/2,h*.17,w*.85,h*.22,'#fff');fit(g,'50K',w/2,h*.65,w*.85,h*.42,'#14202c','Anton',400)},130);ev.redraw();S.remove(ev);
 const C5=['#1b6cff','#ff8a1f','#1fc98a','#b15cff','#e0364c'],bx=i=>{const g=new T.Group();S.add(g);box(1.15,1.4,.8,M(C5[i%5]),0,0,0,g,.05);const p=new T.Mesh(ev.geometry,ev.material);p.position.z=.41;g.add(p);return g};
 box(16,.5,1.7,M('#30384a'),0,1.15,3.7,S,.1);box(16,.08,1.4,M('#11151e'),0,1.43,3.7,S,.03);box(.25,2.0,.25,M('#c3c9d6',{metalness:.7,roughness:.3}),-2.2,2.2,3.0,S,.06);const las=new T.Mesh(new T.PlaneGeometry(.1,1.7),new T.MeshBasicMaterial({color:'#ff2f4d',transparent:true,toneMapped:false}));las.position.set(-2.2,2.2,4.55);S.add(las);
 const belt=[...Array(8)].map((_,i)=>bx(i));
 const sp=[guy({top:'#2f6fe0',trim:'#1f52b0',pants:'#20202b',skin:'#8a5a3a',hair:'#17131a',style:'flat'}),guy({top:'#35a35e',trim:'#257a45',pants:'#2a3350',skin:'#e0a878',hair:'#c98a2f',style:'bun'}),guy({top:'#f2a51f',trim:'#c47e0c',pants:'#20202b',skin:'#f0bd94',hair:'#4a2c1d',style:'cap',capc:'#8a4fd0'})];sp.forEach((g,i)=>g.face(['happy','shock','rage'][i],.2));
 const st=sp.map((_,i)=>[0,1,2].map(j=>{const b=bx(i+j*2);b.scale.setScalar(.8);return b}));
 const dr=[...Array(12)].map((_,i)=>bx(i+1)),coin=[0,1,2,3,4].map(i=>bits(18,['#ffd21f','#ffe98a'],260+i,.2)),bill=[...Array(20)].map((_,i)=>{const b=box(.8,.04,.4,M(i%2?'#4fbf74':'#3aa35e'),0,0,0,S,.02);return b}),r0=rnd(88),pp=[...Array(20)].map(()=>[r0(),r0(),r0()]);
 const FT=['b','c','d','e','f'].map(n=>Q[n].t),AM=[100,80,100,130,100];FT.forEach((x,i)=>toast(x+.03,'Card Charged','-$'+AM[i]+(i==1?' reset':i==3?' activation':' evaluation'),'#e0364c',.95));toast(Q.a.t+.25,'SALE','Evals 80% off TODAY','#ff8a1f',1.6);toast(DO+.1,'Bank','Low balance: $12.40','#e0364c',1.5);
 scene=t=>{base(t);HUD=hud(t);const fx=t>=FXT;
  belt.forEach((b,i)=>{const x=((i*2.1+t*(fx?0:3.0))%16.8)-8.4;b.position.set(x,2.16,3.7);b.rotation.y=.12*Math.sin(i*3)});las.material.opacity=Math.sin(t*22)>-.2?.95:.2;
  sp.forEach((G,i)=>{const p=[4.2,5.0,4.6][i],u=((t+i*1.55)%p)/p,d=i%2?-1:1,s=.95;stand(G,d*lp(-9,9,u),-4.6-i*.5,d*1.15,3.3+1.68*s);G.g.scale.setScalar(s);run(G,t*17+i,.85);G.aL.rotation.set(-1.45,0,.12);G.aR.rotation.set(-1.45,0,-.12);st[i].forEach((b,j)=>{b.position.set(G.g.position.x+d*1.0,G.g.position.y+1.3+j*1.13,G.g.position.z+.35);b.rotation.set(0,0,.09*Math.sin(t*11+i+j)*(j+1)*.6)})});
  dr.forEach((b,i)=>{const T0=i<9?BL[i%3]:DO,z=t-T0-(i%4)*.05;b.visible=z>0&&z<1.3;const x=[-3.7,3.6,-2.4,3.0,-4.1,2.2,4.2,-3.2,1.4,-3.9,3.9,-1.6][i];b.position.set(x+z*.8*sg(x),Math.max(.7,14.4-(i%3)*3.1+2*z-12*z*z),-5.9+z*5.5);b.rotation.set(z*6,z*4,z*5)});
  coin.forEach((c,i)=>c.go(t-FT[i]-.05,3.0,5.6,1.8,4,8,3.4,1.0));
  bill.forEach((b,i)=>{const p=pp[i],z=t-DO,y=15.5-z*(6+4*p[1]);b.visible=z>0&&y>.2;b.position.set((p[0]-.5)*10+.7*Math.sin(t*4+i),y,1+p[2]*5);b.rotation.set(t*4+i,i,.7*Math.sin(t*5+i))});
  [...BL,PS,DO].forEach(x=>{const z=t-x;if(z>0&&z<.2){cam.fov*=1-.09*(1-z/.2);cam.updateProjectionMatrix()}})}}
}

