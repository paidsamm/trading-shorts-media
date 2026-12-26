const haze=(n,col,zz=[-3,9])=>{const g=new T.BufferGeometry(),r=rnd(31),p=[];for(let i=0;i<n;i++)p.push((r()-.5)*16,r()*15,lp(zz[0],zz[1],r()));g.setAttribute('position',new T.Float32BufferAttribute(p,3));const c=ctex(64,64),q=c.g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');c.g.fillStyle=q;c.g.fillRect(0,0,64,64);c.t.needsUpdate=true;const m=new T.Points(g,new T.PointsMaterial({map:c.t,color:col,size:.13,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));S.add(m);return t=>{m.position.set(.25*Math.sin(t*.5),(t*.22)%1.2,0)}};
const shaft=(x,y,z,w,h,col,o,rz=0)=>{const c=ctex(128,256),g=c.g,q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(48,0);g.lineTo(80,0);g.lineTo(128,256);g.lineTo(0,256);g.fill();g.globalCompositeOperation='destination-in';const s=g.createLinearGradient(0,0,128,0);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(.5,'rgba(0,0,0,1)');s.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=s;g.fillRect(0,0,128,256);c.t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:c.t,color:col,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.position.set(x,y,z);m.rotation.z=rz;S.add(m);return m};
const slam=(t,T0,d=.32)=>cl((t-T0)/d);

// ================= YEAR
if(MODE=='year'){
S.background=new T.Color('#17142a');S.fog=new T.Fog('#17142a',24,52);
const brick=ctex(512,512);{const g=brick.g,r=rnd(4);g.fillStyle='#2a2342';g.fillRect(0,0,512,512);for(let y=0;y<8;y++)for(let x=-1;x<5;x++){const v=r();g.fillStyle=`rgb(${62+v*22|0},${50+v*16|0},${92+v*24|0})`;g.fillRect(x*128+(y%2)*64+4,y*64+4,120,56)}brick.t.wrapS=brick.t.wrapT=T.RepeatWrapping;brick.t.repeat.set(5,3.2);brick.t.needsUpdate=true}
const wl=new T.Mesh(new T.PlaneGeometry(34,22),new T.MeshStandardMaterial({map:brick.t,roughness:.9}));wl.position.set(0,11,-5);wl.receiveShadow=true;S.add(wl);
for(let i=0;i<26;i++)box(1.24,.2,26,M(i%2?'#5d4132':'#543a2c'),-16+i*1.27,-.1,4,S,.02);box(34,.5,.2,M('#d9cfee'),0,.25,-4.85,S,.02);
// string lights
const bulbs=[];for(let i=0;i<13;i++){const x=-6+i,y=14.6-1.0*Math.sin((i%6.5)/6.5*Math.PI);const m=new T.MeshStandardMaterial({color:'#fff',emissive:['#ff4860','#ffc83a','#35e08a','#5aa2ff'][i%4],emissiveIntensity:2});const b=new T.Mesh(new T.SphereGeometry(.16,14,10),m);b.position.set(x,y,-4.4);S.add(b);bulbs.push(m)}
const spot=new T.SpotLight('#ffe2b0',420,40,.5,.6,1.7);spot.position.set(0,17,9);spot.target.position.set(0,6,-2);S.add(spot,spot.target);const sh=shaft(0,9.5,2.2,11,17,'#ffdfa8',.10);
const red=new T.PointLight('#ff2f4d',0,30,1.5);red.position.set(0,5,7);S.add(red);const gr=new T.PointLight('#2fe08a',0,34,1.4);gr.position.set(0,10,5);S.add(gr);const dust=haze(170,'#ffe0b0');
// promise board
const bd=new T.Group();S.add(bd);box(8.5,5.7,.3,M('#8a5a36'),0,0,-.05,bd,.12);
const bt=ctex(1000,650),bp=new T.Mesh(new T.PlaneGeometry(8,5.2),new T.MeshStandardMaterial({map:bt.t,roughness:.8}));bp.position.z=.12;bd.add(bp);
const TK=[Q.b.t+Q.b.L*.12,Q.b.t+Q.b.L*.42,Q.b.t+Q.b.L*.72],XX=Q.g.t+Q.g.L*.35,NN=Q.g.t+Q.g.L*.72;
const drawB=t=>{const g=bt.g;g.fillStyle='#fbf5e6';g.fillRect(0,0,1000,650);
 g.save();const n=eo((t-NN)/.25);fit(g,'MY YEAR:',330,112,560,120,'#1b1830','Anton',400);fit(g,'2026',770,112,360,150,t>XX?'#b9b2a4':'#d3182f','Anton',400);
 if(t>XX){const u=eo((t-XX)/.22);g.strokeStyle='#d3182f';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(610,150);g.lineTo(610+320*u,150-74*u);g.stroke()}
 if(n>0){g.translate(770,212);g.rotate(-.05);g.scale(n,n);fit(g,'2027',0,0,360,150,'#d3182f','Anton',400)}g.restore();
 ['SAME SIZE','ONE SETUP','NO REVENGE TRADES'].forEach((s,i)=>{const y=292+i*118+(t>NN?14:0);if(t<TK[i]-.02&&t>.0&&0)return;g.textAlign='left';g.textBaseline='middle';g.font='900 74px Montserrat';g.fillStyle='#1b1830';let z=74;const w=g.measureText(s).width;if(w>730){z*=730/w;g.font=`900 ${z}px Montserrat`}g.fillText(s,205,y);g.lineWidth=9;g.strokeStyle='#1b1830';g.strokeRect(90,y-36,72,72);const u=cl((t-TK[i])/.16);if(u>0){g.strokeStyle='#1fa35f';g.lineWidth=17;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(100,y);g.lineTo(122,y+22);if(u>.4)g.lineTo(lp(122,172,(u-.4)/.6),lp(y+22,y-44,(u-.4)/.6));g.stroke()}
  const BL=[Q.c,Q.e,Q.f][i],bu=BL.t+BL.L*.6;if(t>bu){const e=eo((t-bu)/.2);g.strokeStyle='#d3182f';g.lineWidth=16;g.beginPath();g.moveTo(200,y+4);g.lineTo(200+(Math.min(w,730)+14)*e,y-6);g.stroke()}});bt.t.needsUpdate=true};
// new rule
const nr=new T.Group();S.add(nr);box(8.7,5.0,.5,M('#0f7a48',{roughness:.35}),0,0,0,nr,.3);const nl=label(8.2,4.5,(g,w,h)=>{fit(g,'2 LOSSES',w/2,h*.31,w*.92,h*.5,'#fff','Anton',400);fit(g,"I'M DONE",w/2,h*.76,w*.9,h*.42,'#ffd21f','Anton',400)},130);nl.redraw();nl.position.z=.27;nr.add(nl);
// month calendar
const cg=new T.Group();S.add(cg);box(2.5,2.5,.35,M('#f3eee2'),0,0,0,cg,.1);box(2.5,.62,.4,M('#d3182f'),0,1.0,.02,cg,.08);[-.7,.7].forEach(x=>box(.16,.5,.16,M('#c3c7d2',{metalness:.7,roughness:.3}),x,1.35,.12,cg,.05));
const cll=label(2.4,1.7,(g,w,h,m)=>fit(g,m,w/2,h*.55,w*.9,h*.86,'#1b1830','Anton',400),200);cll.position.set(0,-.3,.19);cg.add(cll);let lm='';
const MT=[['JAN',0],['FEB',Q.c.t-.05],['MAY',Q.d.t-.05],['AUG',Q.e.t-.05],['NOV',Q.f.t-.05],['DEC',Q.g.t-.05],['JAN',NN]];
// blown accounts
const acct=ctex(400,240);{const g=acct.g;g.fillStyle='#20263c';g.fillRect(0,0,400,240);g.fillStyle='#d3182f';g.fillRect(0,0,400,64);fit(g,'FUNDED 50K',200,34,360,46,'#fff');fit(g,'BLOWN',200,152,370,150,'#ff3a55','Anton',400);g.strokeStyle='#05070d';g.lineWidth=7;g.beginPath();[[250,0],[215,60],[262,105],[222,165],[250,240]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();acct.t.needsUpdate=true}
const rq=rnd(12),AC=[];const hits=[[Q.c,2],[Q.d,3],[Q.e,5],[Q.f,9]];const SL=[[-2.6,3.4],[2.7,3.2],[-3.5,1.6],[3.6,1.7],[-1.5,4.6],[1.4,4.7],[-3.9,3.6],[3.9,3.8],[0,5.2],[-2.7,3.2],[2.8,3.4],[-3.7,2.4],[3.7,2.6],[-1.3,4.4],[1.5,4.5],[-2.9,3.6],[2.9,3.6],[.1,4.9],[-3.6,3.2]],LY=[.35,.35,.35,.35,.35,.35,.4,.4,.4,1.05,1.05,1.1,1.1,1.05,1.05,1.75,1.75,1.05,1.8];
let ai=0;hits.forEach(([s,n],hi)=>{for(let i=0;i<n;i++){const g=new T.Group();S.add(g);box(2.1,1.3,.5,M('#141828',{roughness:.5}),0,0,0,g,.1);const p=new T.Mesh(new T.PlaneGeometry(1.95,1.17),new T.MeshStandardMaterial({map:acct.t,roughness:.6}));p.position.z=.256;g.add(p);const p2=p.clone();p2.rotation.x=-Math.PI/2;AC.push({g,t:s.t+s.L*.6-.02+i*.055,x:SL[ai][0],z:SL[ai][1],y:LY[ai]+.35,rx:-.5-.45*rq(),ry:(rq()-.5)*.7,rz:(rq()-.5)*.9,spin:(rq()-.5)*8});ai++}});
const A=PAID(),pops=hits.map((h,i)=>bits(26,['#ff2f4d','#fff','#ffd21f','#3a4470'],60+i,.17)),dn=bits(60,['#2fe08a','#fff','#ffd21f'],91,.2);
const nbk=new T.Group();S.add(nbk);box(5.0,6.4,.5,M('#15131f',{roughness:.45}),0,0,0,nbk,.18);box(4.7,6.1,.44,M('#fbf5e6'),.12,0,-.08,nbk,.08);for(let i=0;i<9;i++){const r=new T.Mesh(new T.TorusGeometry(.24,.055,10,20),M('#d5dae6',{metalness:.8,roughness:.25}));r.position.set(-2.45,-2.7+i*.675,.05);r.rotation.x=1.57;nbk.add(r)}
box(.34,6.4,.54,M('#d3182f',{roughness:.4}),1.95,0,.0,nbk,.08);const nt=label(4.1,5.4,(g,w,h)=>{fit(g,'READY',w/2,h*.2,w*.92,h*.26,'#fff','Anton',400);fit(g,'TO',w/2,h*.41,w*.4,h*.14,'#ffd21f','Anton',400);fit(g,'CHANGE?',w/2,h*.62,w*.94,h*.26,'#ff3a55','Anton',400)},180);nt.redraw();nt.position.set(-.25,0,.265);nbk.add(nt);
const RIP=Q.h.t+Q.h.L*.72,NEW=Q.i.t+.12;
scene=t=>{shadowBox(13);key.position.set(-7,16,13);key.target.position.set(0,5,0);dust(t);drawB(t);
 const good=t>=NEW,H=hits.map(([s])=>s.t+s.L*.6),nb=H.filter(x=>t>=x).length;hemi.intensity=good?1.15:lp(.95,.45,nb/4);key.intensity=good?2.2:lp(1.7,.75,nb/4);spot.intensity=good?520:lp(430,240,nb/4);sh.material.opacity=good?.13:.09;
 let rf=0;H.forEach(x=>{const e=t-x;if(e>0&&e<.7)rf=Math.max(rf,Math.exp(-e*5))});red.intensity=good?0:nb*7+130*rf;gr.intensity=good?90*Math.min(1,.35+Math.exp(-(t-NEW)*3)):0;bulbs.forEach((m,i)=>m.emissiveIntensity=.8+1.8*(Math.sin(t*5+i*1.7)>0));
 const r=cl((t-RIP)/.7);bd.position.set(0,10.1-13*r*r,-4.3+2*r);bd.rotation.set(.9*r,0,.6*r+.012*Math.sin(t*2));bd.visible=r<1;
 const k=slam(t,NEW-.2,.24);nr.visible=t>NEW-.22;nr.position.set(0,lp(17,10.1,ei(k)),lp(2,-4.1,k));nr.rotation.z=lp(.25,-.02,k);const ne=t-NEW;if(ne>0)nr.rotation.z+=.05*Math.sin(ne*40)*Math.exp(-ne*9);dn.go(ne,0,9.8,-3,9,8,0,1.3);
 let m=MT[0],mt=0;MT.forEach(a=>{if(t>=a[1]){m=a;mt=a[1]}});if(lm!=m[0]+mt){cll.redraw(m[0]);lm=m[0]+mt}const fe=t-mt;cg.position.set(-3.15,6.05,.6);cg.rotation.set(mt&&fe<.22?lp(-1.5,0,eo(fe/.22)):0,.22,0);cg.scale.setScalar(1.0);cg.visible=t<RIP+.1;
 AC.forEach(a=>{const e=t-a.t,F=.26,u=cl((e+F)/F);a.g.visible=e>-F;const b=e>0?.35*Math.abs(Math.sin(e*13))*Math.exp(-e*8):0;a.g.position.set(a.x,lp(17,a.y,u*u)+b,a.z);const w=1-u;a.g.rotation.set(a.rx+a.spin*w,a.ry,a.rz+a.spin*w*.6)});
 H.forEach((x,i)=>{const e=t-x;pops[i].go(e,i%2?2:-2,1.4,3.6,5,7,0,.9);if(e>0&&e<.6)shake=Math.max(shake,(.28+.13*i)*Math.exp(-e*8));if(i==3&&e>0&&e<.3)flash=Math.max(flash,.35*Math.exp(-e*14))});if(ne>0&&ne<.5){shake=Math.max(shake,.5*Math.exp(-ne*9));flash=Math.max(flash,.35*Math.exp(-ne*12))}
 {const e=t-Q.a.t+.12,u=cl(e/.42);nbk.visible=u<1;nbk.position.set(lp(0,-7,ei(u)),8.7+.12*Math.sin(t*3)+1.2*Math.exp(-t*9)*Math.cos(t*22),lp(5.4,7,u));nbk.rotation.set(-.05,-.16+.12*Math.sin(t*2.1)-1.2*u,.03*Math.sin(t*2.7)+.5*u);nbk.scale.setScalar(1.12)}
 stand(A,.9,1.2,-.12);A.g.scale.setScalar(1.22);A.g.position.y=2.06;const wv=Math.sin(t*7);
 if(t<Q.a.t){A.face('serious',t);A.aR.rotation.set(-2.5,0,-.2);A.aL.rotation.set(-2.5,0,.2);A.g.position.x=0}
 else if(t<Q.b.t){A.face('happy',t);A.aR.rotation.set(-2.6,0,-.3+.1*wv);A.aL.rotation.set(-.2,0,-.2);A.g.position.y+=.12*Math.abs(wv)}
 else if(t<Q.c.t){A.face('smirk');const i=TK.filter(x=>t>=x-.12).length;A.aR.rotation.set(-2.7+.25*Math.exp(-Math.max(0,t-(TK[i-1]||0))*8),0,-.12);A.head.rotation.x=-.18}
 else if(t<Q.g.t){const l=H.filter(x=>t>=x).slice(-1)[0]||-9,e=t-l;const big=nb==4;A.face(nb==0?'worry':e<.45||big?(big?'rage':'shock'):'worry',t);const q=Math.exp(-Math.max(0,e)*2.2);A.aL.rotation.set(-2.7*q-.2,0,.4*q+.1);A.aR.rotation.set(-2.7*q-.2,0,-.4*q-.1);A.g.position.y+=.5*Math.max(0,Math.sin(cl(e/.3)*Math.PI));if(big){A.aL.rotation.set(-2.5+.4*Math.sin(t*30),0,.4);A.aR.rotation.set(-2.5-.4*Math.sin(t*30),0,-.4)}}
 else if(t<RIP){A.face(t<Q.h.t?'happy':'worry',t);A.aR.rotation.set(-2.75+.22*Math.sin(t*(t<NN+.3?26:3)),0,-.1);A.aL.rotation.set(-.2,0,-.15);A.head.rotation.x=-.12}
 else if(!good){A.face('serious',t);A.aL.rotation.set(-1.2*r,0,.1);A.aR.rotation.set(-1.2*r,0,-.1)}
 else{A.face('serious',.196);A.aL.rotation.set(-.55,0,.75);A.aR.rotation.set(-.55,0,-.75);A.head.rotation.x=.04}
 const o=sm((t-Q.a.t+.15)/.7);let P=mix([.2,7.9,19.5-.5*t],[0,7.6,20],o),L0=mix([0,7.0,3],[0,7.0,0],o);const e1=sm((t-TK[0]+.3)/.4)*(1-sm((t-Q.c.t+.15)/.3));P=mix(P,[0,8.8,17],e1*.9);L0=mix(L0,[0,8.0,0],e1*.9);
 P[2]-=.35*nb;const e2=sm((t-Q.g.t)/.4)*(1-sm((t-Q.h.t+.05)/.35));P=mix(P,[.9,9.4,14.2],e2);L0=mix(L0,[.35,9.0,-1],e2);const e3=sm((t-NEW+.1)/.9);P=mix(P,[0,7.3,18.2],e3*.8);look(P,L0,47)}}

// ================= RECEIPT
if(MODE=='receipt'){
S.background=new T.Color('#0e1a24');S.fog=new T.Fog('#0e1a24',20,60);
const cn=ctex(512,512);{const g=cn.g;g.fillStyle='#1c3542';g.fillRect(0,0,512,512);g.fillStyle='#224353';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)g.fillRect(i*64,j*64,64,64);cn.t.wrapS=cn.t.wrapT=T.RepeatWrapping;cn.t.repeat.set(9,9);cn.t.needsUpdate=true}
const fl=new T.Mesh(new T.PlaneGeometry(70,70),new T.MeshStandardMaterial({map:cn.t,roughness:.35,metalness:.15}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
box(60,30,.4,M('#16303d'),0,15,-9,S,.02);
// store shelves full of funded accounts
const lb=ctex(160,200);{const g=lb.g;g.fillStyle='#f3f6fb';g.fillRect(0,0,160,200);g.fillStyle='#1b6cff';g.fillRect(0,0,160,60);fit(g,'EVAL',80,32,140,44,'#fff');fit(g,'50K',80,125,140,84,'#14202c','Anton',400);lb.t.needsUpdate=true}const lbm=new T.MeshStandardMaterial({map:lb.t,roughness:.6}),bc=['#1b6cff','#ff8a1f','#1fc98a','#b15cff'];
for(let s=0;s<5;s++){box(22,.25,1.6,M('#3b5564'),0,2.6+s*3.1,-7.6,S,.04);for(let i=0;i<11;i++){const x=-7.8+i*1.56,y=2.72+s*3.1+.95;box(1.25,1.9,.8,M(bc[(i+s)%4]),x,y,-7.5,S,.05);const p=new T.Mesh(new T.PlaneGeometry(1.0,1.35),lbm);p.position.set(x,y-.05,-7.09);S.add(p)}}
const sg=label(9,2,(g,w,h)=>{fit(g,'SALE  SALE  SALE',w/2,h/2,w*.95,h*.72,'#ffd21f','Anton',400)},110);sg.redraw();sg.material=new T.MeshBasicMaterial({map:sg.material.map,transparent:true});sg.position.set(0,19,-6.6);S.add(sg);
const sh1=shaft(-2.8,11,-1.5,9,20,'#bfe6ff',.10,.12),sh2=shaft(3.1,11,-1.5,9,20,'#ffe2b0',.09,-.12),dust=haze(150,'#cfeaff');
const spot=new T.SpotLight('#fff2da',620,46,.42,.7,1.6);spot.position.set(3,20,15);spot.target.position.set(0,7,0);S.add(spot,spot.target);const red=new T.PointLight('#ff2f4d',0,32,1.5);red.position.set(0,8,6);S.add(red);const gr=new T.PointLight('#2fe08a',0,32,1.5);gr.position.set(0,7,6);S.add(gr);
// printer
box(9.2,3.2,3.6,M('#262b38',{roughness:.4}),0,1.6,.4,S,.35);box(8.4,.3,2.6,M('#3a4152',{roughness:.35}),0,3.24,.55,S,.12);box(6.4,.16,.5,M('#0b0e15'),0,3.42,0,S,.05);box(6.6,.22,.16,M('#c3c9d6',{metalness:.8,roughness:.25}),0,3.5,.34,S,.04);
const ledm=new T.MeshStandardMaterial({color:'#111',emissive:'#2fe08a',emissiveIntensity:2});box(.5,.2,.1,ledm,3.7,2.5,2.2,S,.04);
// paper
const CW=1000,CH=2200,PW=6.0,U=PW/CW,PH=CH*U,pp=ctex(CW,CH),pg=new T.PlaneGeometry(PW,PH,1,90),pm=new T.Mesh(pg,new T.MeshStandardMaterial({map:pp.t,roughness:.85,side:T.DoubleSide,emissive:'#ffffff',emissiveMap:pp.t,emissiveIntensity:.22}));pm.castShadow=true;S.add(pm);const base=pg.attributes.position.array.slice();
const IT=[['b','EVALUATION','$100',1],['c','RESET','$80',1],['d','EVALUATION','$100',0],['e','ACTIVATION','$130',1],['f','EVALUATION','$100',0]];
const word=(s,f)=>s.t+s.L*f,FEED=[[-.4,300],[.08,455],[Q.b.t-.04,660],[Q.c.t-.04,865],[Q.d.t-.04,1070],[Q.e.t-.04,1275],[Q.f.t-.04,1480],[Q.g.t-.06,1810],[Q.h.t+Q.h.L-.12,2180]];
const ST=[word(Q.b,.62),word(Q.c,.52),word(Q.d,.72),word(Q.e,.5),0],SUM=[0,100,180,280,410,510];const FX=word(Q.j,.36);
const feed=t=>{let v=FEED[0][1];for(let i=1;i<FEED.length;i++){const u=cl((t-FEED[i][0])/(i>=7?.42:.2));v=lp(v,FEED[i][1],sm(u))}return v};
const stamp=(g,s,x,y,k,c,r,z=92)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(r);const q=lp(2.2,1,eo(k));g.scale(q,q);g.globalAlpha=cl(k*3)*.93;g.font=`400 ${z}px Anton`;const w=g.measureText(s).width;g.strokeStyle=c;g.lineWidth=9;g.strokeRect(-w/2-22,-z*.66,w+44,z*1.32);fit(g,s,0,4,900,z,c,'Anton',400);g.restore()};
const drawR=t=>{const g=pp.g;g.fillStyle='#fffdf6';g.fillRect(0,0,CW,CH);g.fillStyle='rgba(0,0,0,.025)';for(let y=0;y<CH;y+=26)g.fillRect(0,y,CW,9);const I='#16181f';
 fit(g,'2026',CW/2,130,800,190,I,'Anton',400);fit(g,'TRADING RECEIPT',CW/2,290,860,96,I);const dash=y=>{g.strokeStyle='#777';g.lineWidth=5;g.setLineDash([22,16]);g.beginPath();g.moveTo(55,y);g.lineTo(CW-55,y);g.stroke();g.setLineDash([])};dash(390);
 IT.forEach((a,i)=>{const y=540+i*205;g.textBaseline='middle';g.font='900 84px Montserrat';g.fillStyle=I;g.textAlign='left';g.fillText(a[1],58,y,600);g.textAlign='right';g.fillText(a[2],CW-58,y);const k=(t-ST[i])/.16;if(a[3])stamp(g,'BLOWN',i==1?560:500,y+10,k,'#e0102f',i%2?.09:-.1,120);else if(i==2){stamp(g,'PASSED',500,y+10,k,'#149a57',-.07,110)}});
 dash(1560);g.font='400 150px Anton';g.fillStyle=I;g.textAlign='left';g.fillText('TOTAL',58,1680);g.textAlign='right';g.fillStyle='#e0102f';g.font='400 190px Anton';g.fillText('$510',CW-58,1680);dash(1800);
 const hot=t>Q.i.t;g.fillStyle=t>FX?'#d8f5e4':hot?'#ffe08a':'#fff3c4';g.fillRect(30,1840,CW-60,220);g.textAlign='left';g.fillStyle=I;g.font='900 70px Montserrat';g.fillText('FIXING THE',58,1910);g.fillText('TRADER',58,1990);g.textAlign='right';g.font='400 170px Anton';g.fillStyle='#e0102f';g.fillText('$0',CW-70,1954);
 stamp(g,'FIX THIS FIRST',CW/2,1950,(t-FX)/.18,'#0f8a4c',-.05,150);pp.t.needsUpdate=true};
const A=PAID(),sc=[0,1,2,3].map(i=>bits(24,i==2?['#2fe08a','#fff']:['#ff2f4d','#fff','#ffd21f'],20+i,.14)),bg=bits(50,['#ff2f4d','#fff','#ffd21f'],88,.22),gb=bits(56,['#2fe08a','#fff','#ffd21f'],89,.2);
const DO=Q.g.t+Q.g.L*.35;
scene=t=>{shadowBox(14);key.position.set(-8,18,14);key.target.position.set(0,7,0);dust(t);drawR(t);const f=feed(t),f1=feed(t-.03),mv=Math.abs(f-f1)>1.5;
 const y0=3.42+f*U-PH/2;const a=pg.attributes.position.array;for(let i=0;i<a.length;i+=3){const yy=base[i+1]+y0,ab=Math.max(0,yy-3.5);a[i+2]=-.012*ab*ab*.9+.05*Math.sin(ab*.9+t*2.2)*Math.min(1,ab*.25)+(ab<=0?-.0:0)}pg.attributes.position.needsUpdate=true;pg.computeVertexNormals();pm.position.set(mv?.03*Math.sin(t*140):0,y0,0);ledm.emissive.set(mv?'#ffc21a':'#2fe08a');
 const fx=t>=FX;let rf=0;ST.slice(0,4).forEach((x,i)=>{const e=t-x;if(e>0&&IT[i][3])rf=Math.max(rf,Math.exp(-e*4.5))});const de=t-DO;if(de>0)rf=Math.max(rf,Math.exp(-de*1.4));
 hemi.intensity=fx?1.15:.85;key.intensity=fx?2.0:1.5;red.intensity=fx?0:8+130*rf;gr.intensity=fx?100*Math.max(.35,Math.exp(-(t-FX)*3)):0;spot.intensity=t>Q.h.t&&!fx?760:600;
 ST.slice(0,4).forEach((x,i)=>{const e=t-x,yy=3.42+(f-(540+i*205))*U;sc[i].go(e,0,yy,.3,5,5,3.4,.7);if(e>0&&e<.4&&IT[i][3])shake=Math.max(shake,.34*Math.exp(-e*11))});
 bg.go(de,0,4.9,.5,9,9,3.4,1.1);if(de>0&&de<.6){shake=Math.max(shake,.7*Math.exp(-de*7));flash=.35*Math.exp(-de*12)}const g0=t-FX;gb.go(g0,0,5.0,.5,9,9,3.4,1.2);if(g0>0&&g0<.5){shake=Math.max(shake,.5*Math.exp(-g0*9));flash=Math.max(flash,.3*Math.exp(-g0*12))}
 stand(A,3.72,1.5,-.32);A.g.scale.setScalar(.66);A.g.position.y=3.4+1.68*.66;A.head.rotation.y=-.35;const wv=Math.sin(t*8),ls=ST.slice(0,4).filter(x=>t>=x).slice(-1)[0]||-9,e=t-ls;
 if(t<Q.b.t){A.face('smirk');A.aL.rotation.set(-1.9,0,.5)}
 else if(t<Q.g.t){const p=t>=ST[2]&&t<Q.e.t;A.face(p?'happy':e<.5?'shock':t>=Q.f.t?'smirk':'worry',t);const q=Math.exp(-Math.max(0,e)*2.4);A.aL.rotation.set(-2.7*q-.1,0,.35*q);A.aR.rotation.set(-2.7*q-.1,0,-.35*q);if(p)A.g.position.y+=.3*Math.abs(Math.sin(t*9))}
 else if(t<Q.h.t){A.face('rage',t);A.aL.rotation.set(-2.6+.3*Math.sin(t*34),0,.4);A.aR.rotation.set(-2.6-.3*Math.sin(t*34),0,-.4)}
 else if(!fx){A.face(t<Q.i.t?'worry':'shock',t);A.aL.rotation.set(-1.5,0,.55)}
 else{A.face('serious',.196);A.aL.rotation.set(-1.7,0,.6);A.aR.rotation.set(-.5,0,-.7)}
 const o0=eo((t-.02)/.7);let P=mix([-.6,6.2,9.0],[0,7.4,15.6],o0),L0=mix([0,5.6,0],[0,6.7,0],o0);
 ST.slice(0,4).forEach((x,i)=>{const k=sm((t-x+.18)/.2)*(1-sm((t-x-.25)/.35));P=mix(P,[.2,6.9,13.6],k*.7);L0=mix(L0,[0,6.0,0],k*.6)});
 const u=sm((t-Q.g.t)/.5)*(1-sm((t-Q.h.t+.1)/.6));P=mix(P,[-.6,6.4,12.6],u);L0=mix(L0,[0,5.9,0],u);
 const h1=sm((t-Q.h.t)/.55)*(1-sm((t-Q.h.t-Q.h.L+.12)/.4));P=mix(P,[-1.5,10.2,25],h1);L0=mix(L0,[0,8.8,0],h1);
 const z=sm((t-Q.h.t-Q.h.L)/.5);P=mix(P,[-.2,6.0,11.6],z);L0=mix(L0,[0,5.5,0],z);const z2=sm((t-FX-.1)/1.1);P=mix(P,[0,7.0,14.4],z2);L0=mix(L0,[0,6.4,0],z2);look(P,L0,47)}}

