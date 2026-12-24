const MODE=new URLSearchParams(location.search).get('s'),Q=Object.fromEntries(SG.map(s=>[s.n,s]));
await document.fonts.load('900 60px Montserrat');await document.fonts.load('800 60px Montserrat');await document.fonts.load('400 60px Anton');
const hemi=new T.HemisphereLight('#fff6dc','#ffb640',1.5),key=new T.DirectionalLight('#fff',2.5);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.0006;key.shadow.normalBias=.04;S.add(hemi,key,key.target);
const shadowBox=r=>{Object.assign(key.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*5});key.shadow.camera.updateProjectionMatrix()};
const look=(p,q,f=45)=>{cam.position.set(...p);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(...q)};
const mix=(a,b,t)=>a.map((v,i)=>lp(v,b[i],t));
const label=(w,h,fn,px=320)=>{const c=ctex(Math.round(w*px),Math.round(h*px)),m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:c.t,transparent:true,roughness:.6}));m.redraw=(...a)=>{c.g.clearRect(0,0,c.c.width,c.c.height);fn(c.g,c.c.width,c.c.height,...a);c.t.needsUpdate=true};return m};
const fit=(g,t,x,y,mw,s,col,font='Montserrat',wt=900)=>{g.font=`${wt} ${s}px ${font}`;const w=g.measureText(t).width;if(w>mw){s*=mw/w;g.font=`${wt} ${s}px ${font}`}g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)};
const money=v=>(v<0?'−$':'+$')+Math.abs(Math.round(v)).toLocaleString('en-US');
const stand=(G,x,z,ry=0,y=1.68)=>{G.g.position.set(x,y,z);G.g.rotation.set(0,ry,0);G.b.rotation.set(0,0,0);G.head.rotation.set(0,0,0);[G.lL,G.lR].forEach(l=>l.rotation.set(0,0,0));G.aL.rotation.set(0,0,-.1);G.aR.rotation.set(0,0,.1)};
const run=(G,ph,a=1)=>{const w=Math.sin(ph);G.lL.rotation.x=.95*a*w;G.lR.rotation.x=-.95*a*w;G.aL.rotation.x=-1.0*a*w;G.aR.rotation.x=1.0*a*w;G.b.rotation.x=.14*a;G.g.position.y+=.16*a*Math.abs(Math.cos(ph))};
let shake=0,flash=0,HUD=null,scene;
const PAID=()=>guy({top:'#d3182f',trim:'#a90f23',pants:'#20202b',skin:'#f0bd94',hair:'#4a2c1d',style:'messy',headset:1,logo:'PAID'});
const bits=(n,cols,seed=5,size=.12)=>{const q=rnd(seed),A=[];for(let i=0;i<n;i++){const s=size*(.5+q());const b=box(s,s*(.4+q()*.8),s*(.5+q()),M(cols[i%cols.length]),0,0,0,S,.02);b.v=[(q()-.5)*2,q(),(q()-.5)*2];b.w=[q()*12,q()*12];b.visible=false;A.push(b)}
 A.go=(t,x,y,z,sp=5,up=6,fl=0,life=1.4)=>A.forEach(b=>{b.visible=t>0&&t<life;if(!b.visible)return;b.position.set(x+b.v[0]*sp*t,Math.max(fl+.06,y+b.v[1]*up*t-9*t*t),z+b.v[2]*sp*t);b.rotation.set(b.w[0]*t,b.w[1]*t,0)});return A};

// ================= RACE
if(MODE=='race'){
S.background=new T.Color('#7cc8ff');S.fog=new T.Fog('#7cc8ff',34,80);
const LN=[-2.75,0,2.75],lane=ctex(256,512);{const g=lane.g;g.fillStyle='#e4574a';g.fillRect(0,0,256,512);g.fillStyle='#d64a3e';g.fillRect(0,0,256,256);g.fillStyle='#fff';g.fillRect(0,0,9,512);g.fillRect(247,0,9,512);lane.t.wrapS=lane.t.wrapT=T.RepeatWrapping;lane.t.repeat.set(3,18);lane.t.needsUpdate=true}
const track=new T.Mesh(new T.PlaneGeometry(8.25,99),new T.MeshStandardMaterial({map:lane.t,roughness:.9}));track.rotation.x=-Math.PI/2;track.position.set(0,.01,-30);track.receiveShadow=true;S.add(track);
const grass=new T.Mesh(new T.PlaneGeometry(200,200),M('#54c26a'));grass.rotation.x=-Math.PI/2;grass.position.z=-30;grass.receiveShadow=true;S.add(grass);
const props=[];{const r=rnd(9);for(let i=0;i<26;i++){const g=new T.Group();S.add(g);const s=i%2?1:-1;if(i%3){box(.5,1.5,.5,M('#8a5a3c'),0,.75,0,g);box(2.2,1.7,2.2,M(i%4?'#2f9e54':'#3cb563'),0,2.3,0,g,.3);box(1.5,1.2,1.5,M('#4bc873'),0,3.5,0,g,.3)}else{box(2.4,1+r(),1.6,M('#c9d2dd'),0,.5,0,g,.3)}g.x=s*(7+r()*5);g.z0=i*4;props.push(g)}}
const cl0=[];for(let i=0;i<6;i++){const g=new T.Group();S.add(g);const m=new T.MeshBasicMaterial({color:'#fff',fog:false});box(5,1.6,1,m,0,0,0,g,.5);box(3,1.6,1,m,.4,1,0,g,.5);g.position.set(-15+i*6.5,17+(i%3)*3.2,-48);cl0.push(g)}
const R1=guy({top:'#2d6cdf',trim:'#1e4fae',pants:'#2a2733',skin:'#8d5a3b',hair:'#17131a',style:'flat'}),R2=guy({top:'#23212c',trim:'#e02440',pants:'#6d6a7c',skin:'#d99e73',hair:'#111',style:'cap',capc:'#ff7a1a'}),R3=PAID();
const mk=(n,c)=>{const m=label(2.55,1.12,(g,w,h,v,txt)=>{g.fillStyle='#0d0f16';g.beginPath();g.roundRect(4,4,w-8,h-8,46);g.fill();fit(g,n,w/2,h*.28,w*.86,96,c);fit(g,txt||money(v),w/2,h*.68,w*.86,190,txt?'#ff3a55':v<0?'#ff3a55':'#2fe08a')});m.material=new T.MeshBasicMaterial({map:m.material.map,transparent:true,toneMapped:false,fog:false});m.scale.setScalar(.92);S.add(m);return m};
const L1=mk('MOTIVATION','#7db4ff'),L2=mk('REVENGE','#ffab5c'),L3=mk('DISCIPLINE','#fff');
const hole=new T.Mesh(new T.CircleGeometry(1.35,40),new T.MeshBasicMaterial({color:'#0a0508'}));hole.rotation.x=-Math.PI/2;S.add(hole);const rim=new T.Mesh(new T.RingGeometry(1.3,1.55,40),M('#7a2a22'));rim.rotation.x=-Math.PI/2;S.add(rim);
const fin=new T.Group();S.add(fin);[-4.4,4.4].forEach(x=>box(.4,8,.4,M('#17161e'),x,4,0,fin));{const p=label(8.6,1.5,(g,w,h)=>{g.fillStyle='#17161e';g.fillRect(0,0,w,h);for(let i=0;i<40;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#fff':'#111';g.fillRect(i*w/40,j*22,w/40,22)}fit(g,'DAY 365',w/2,h*.62,w*.5,220,'#ffd21f')},200);p.redraw();p.position.set(0,7.4,0);fin.add(p)}
const conf=bits(60,['#ffd21f','#ff3a55','#2fe08a','#3f8efc','#fff'],12,.2);
const t1=Q.mot.t,t2=Q.rev.t,t3=Q.dis.t,t4=Q.end.t,SP=9,fall=t2+Q.rev.L*.62,stop=t1+Q.mot.L*.78;
const day=t=>t<t1?1+t*.8:t<t2?lp(3,14,(t-t1)/(t2-t1)):t<t3?lp(14,30,(t-t2)/(t3-t2)):t<t4?lp(30,364,sm((t-t3)/(t4-t3))):365;
scene=t=>{shadowBox(13);key.position.set(-7,17,14);key.target.position.set(0,0,-1);const scr=t<t4?t*SP:t4*SP+SP*.5*(1-Math.exp(-(t-t4)*2));lane.t.offset.y=(scr/5.5)%1;props.forEach(g=>{let z=((g.z0+scr)%104)-88;g.position.set(g.x,0,z)});cl0.forEach((g,i)=>g.position.x=-15+i*6.5+t*.25);
const a=t*13;const nrm=v=>v;
// motivation
let z1=t<t1?0:t<stop?4.2*sm((t-t1)/1.0):4.2-(t-stop)*SP;stand(R1,LN[0],z1);R1.g.visible=z1>-60;if(t<stop){run(R1,a*(t<t1?1:1.6),t<t1?.9:1.15);R1.face(t<t1?'calm':'happy',t)}else{R1.face('worry',t);R1.b.rotation.x=.5;R1.head.rotation.x=.25;R1.aL.rotation.x=R1.aR.rotation.x=-.5;R1.g.position.y=lp(1.68,.95,eo((t-stop)/.25));R1.lL.rotation.x=R1.lR.rotation.x=-1.35*eo((t-stop)/.25)}
if(t<t1)R1.face('smirk',t);L1.position.set(LN[0],R1.g.position.y+4.1,z1+.3);L1.visible=R1.g.visible;L1.redraw(t<t1?-300:t<stop?lp(-300,420,sm((t-t1)/(stop-t1))):lp(420,-280,sm((t-stop)/.9)));
// revenge
let z2=t<t2?-.6:t<fall?lp(-.6,4.6,sm((t-t2)/(fall-t2))):4.6;stand(R2,LN[2],z2);run(R2,a*(t<t2?1.05:1.8),t<t2?.9:1.2);R2.face(t<fall?'rage':'shock',t);const hz=t<fall?4.6-(t-fall)*-SP:4.6;hole.position.set(LN[2],.03,t<fall?4.6+(t-fall)*SP:4.6+(t-fall>.75?(t-fall-.75)*SP:0));rim.position.copy(hole.position);rim.position.y=.025;hole.visible=rim.visible=hole.position.z>-60&&hole.position.z<14&&t>t2-.4;
if(t>=fall){const e=t-fall;R2.g.position.y=1.68+1.2*e-11*e*e;R2.aL.rotation.set(-2.9+.4*Math.sin(t*40),0,-.2);R2.aR.rotation.set(-2.9-.4*Math.sin(t*40),0,.2);R2.g.visible=e<.75;shake=.12*Math.exp(-e*6)}else R2.g.visible=true;
const v2=t<t2?-300:t<fall?lp(-300,-2400,ei((t-t2)/(fall-t2))):0;L2.redraw(v2,t>=fall?'BLOWN':'');L2.visible=t<t3;L2.position.set(LN[2],Math.max(1.4,R2.g.position.y+4.1),z2+.3);if(t>=fall)L2.position.y=lp(5.78,4.3,ei((t-fall)/.5));
// discipline
const z3=t<t3?-.3:lp(-.3,1.5,sm((t-t3)/1.2));stand(R3,LN[1],z3);run(R3,a,t<t4?.9:.9*Math.exp(-(t-t4)*4));R3.face(t<t3?'calm':t<t4?'calm':'happy',t);if(t<t3)R3.face('serious',.196);else if(t<t4)R3.face('smirk',t);if(t>t4){const e=eo((t-t4)/.3);R3.aL.rotation.set(-2.9*e,0,-.25);R3.aR.rotation.set(-2.9*e,0,.25);R3.g.position.y+=.35*Math.abs(Math.sin((t-t4)*8))}
L3.redraw(t<t3?-300+t*6:t<t4?lp(-250,1140,(t-t3)/(t4-t3)):1140);L3.position.set(0,R3.g.position.y+4.15,z3+.3);L3.visible=true;
const fz=t<t4?(t-t4)*SP-1.8:-1.8+SP*.5*(1-Math.exp(-(t-t4)*2));fin.position.z=fz;fin.visible=fz>-60;conf.go(t-t4,0,6.5,2.5,6,4,0,2.6);
if(t<t1)look(mix([1.0,3.6,16.5],[0,5.0,20.6],eo(t/1.1)),[0,2.9,0],45);else if(t<t2)look(mix([0,5.0,20.6],[-1.5,4.8,20.2],eo((t-t1)/.8)),mix([0,2.9,0],[-.75,3.0,1],eo((t-t1)/.8)),45);else if(t<t3)look(mix([-.6,5.0,20.4],[2.2,6.6,18.6],sm((t-t2)/1.6)),mix([-.3,3.0,0],[1.35,2.5,3],sm((t-t2)/1.4)),45);else if(t<t4)look(mix([-3.4,2.6,12.5],[-1.6,3.0,11.8],sm((t-t3)/(t4-t3))),[0,3.6,0],45);else look(mix([.6,2.0,13.2],[0,2.6,12.0],eo((t-t4)/1.2)),[0,4.6,1],48);
HUD=o=>{const d=Math.max(1,Math.floor(day(t)));if(t>=t4)return;o.save();o.textAlign='center';o.lineJoin='round';o.font='400 128px Anton';o.lineWidth=22;o.strokeStyle='#0b0910';o.strokeText('DAY '+d,W/2,330);o.fillStyle=d>=365?'#ffd21f':'#fff';o.fillText('DAY '+d,W/2,330);o.restore()}}}

// ================= DOMINO CHAIN
if(MODE=='chain'){
S.background=new T.Color('#ffc21a');S.fog=new T.Fog('#ffc21a',60,130);const g0=ctex(512,512);{const g=g0.g;g.fillStyle='#ffc21a';g.fillRect(0,0,512,512);g.strokeStyle='#ffdf7d';g.lineWidth=7;g.strokeRect(0,0,512,512);g0.t.wrapS=g0.t.wrapT=T.RepeatWrapping;g0.t.repeat.set(90,90);g0.t.needsUpdate=true}
const fl=new T.Mesh(new T.PlaneGeometry(270,270),new T.MeshStandardMaterial({map:g0.t,roughness:.9}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const TX=['−$100','−$180','MOVED STOP','−$420','DOUBLE SIZE','−$1,100','ONE MORE','ONE MORE','ONE MORE','ACCOUNT'],CO=['#fff7e6','#ffd9c2','#ffb59b','#ff927a','#ff6f5e','#f5503f','#e3352f','#cc2030','#a81430','#15121c'];
const K=1.36,H0=.62,D=[];let x=0;for(let i=0;i<10;i++){const h=H0*K**i,th=h*.17,w=h*.56,piv=new T.Group();piv.position.set(x,0,0);S.add(piv);box(th,h,w,M(CO[i],{roughness:.35}),-th/2,h/2,0,piv,h*.035);const l=label(w*.9,h*.8,(g,W1,H1)=>{const dk=i<4?'#c4152f':'#fff',ws=TX[i].split(' ');ws.forEach((s,k)=>fit(g,s,W1/2,H1*(.42+(k-(ws.length-1)/2)*.27),W1*.96,W1*.42,dk,'Anton',400))},Math.max(60,360/h));l.redraw();l.rotation.y=Math.PI/2;l.position.set(.006*h,h*.5,0);piv.add(l);const l2=l.clone();l2.rotation.y=-Math.PI/2;l2.position.x=-th-.006*h;piv.add(l2);D.push({piv,h,th,w,x,S:h*K*.5});x+=h*K*.5}
D.forEach((d,i)=>{d.S=i<9?D[i+1].x-d.x:1;const gap=d.S-(D[i+1]?.th||0);d.c=Math.asin(cl(gap/d.h));d.rest=Math.acos((D[i+1]?D[i+1].th:0)/d.S)});
const A=PAID(),last=D[9];const s=Q;const ST=[.62,1.25,s.b.t+.25,s.b.t+.95,s.c.t+.45,s.c.t+1.15,s.d.t+.42,s.d.t+1.05,s.d.t+1.62,s.d.t+2.15],LAND=s.d.t+s.d.L+.62;
const GX=last.x+last.h*.62;const dust=bits(46,['#fff3cf','#ffe08a','#e9b93a','#d3182f'],31,.6);
const ang=(i,t)=>{const d=D[i];if(t<ST[i])return 0;if(i==9){const u=(t-ST[9])/(LAND-ST[9]);return u<1?Math.PI/2*(.06*u+.94*u**3.2):Math.PI/2}const T1=ST[i+1]-ST[i],u=(t-ST[i])/T1;if(u<1)return d.c*(.15*u+.85*u*u);return lp(d.c,d.rest,cl((t-ST[i+1])/(T1*.9+.12))**1.6)};
const hand=new T.Group();S.add(hand);box(.9,.3,.36,M('#f0bd94'),-.62,0,0,hand,.12);box(.42,.42,.44,M('#d3182f'),-1.2,0,0,hand,.1);box(3,.46,.46,M('#d3182f'),-2.8,0,0,hand,.12);
scene=t=>{D.forEach((d,i)=>{d.piv.rotation.z=-ang(i,t);d.piv.visible=true});let f=0;for(let i=0;i<10;i++){if(t>=ST[i]){f=i+cl((t-ST[i])/((i<9?ST[i+1]:LAND)-ST[i]))}}f=Math.min(8.7,f);const i=Math.floor(f),q=f-i;const e=lp(i,i+1,q),h=H0*K**e,fx=lp(D[i].x,D[i+1].x,q);
shadowBox(Math.max(3,h*2.3));key.position.set(fx-h*1.6,h*4+3,h*2.6+2);key.target.position.set(fx,0,0);
hand.position.set(lp(-1.4,-.12-D[0].th,eo((t-.1)/.5))-(t>.75?eo((t-.75)/.4)*2.5:0),.5,0);hand.visible=t<1.3;
A.g.visible=t<LAND+.02;stand(A,GX,0,-Math.PI/2);A.g.scale.setScalar(1.1);{const th9=ang(9,t);if(th9>.05){const c=Math.max(.02,((GX-1.0-last.x)/Math.tan(Math.min(1.55,th9)))/5.9);if(c<1)A.g.scale.set(1.1+.5*(1-c),1.1*c,1.1+.5*(1-c))}}A.g.position.y=1.68*A.g.scale.y;A.face(t>ST[8]?'shock':'worry',t);if(t>ST[8]){A.aL.rotation.set(-2.7,0,-.2);A.aR.rotation.set(-2.7,0,.2);A.head.rotation.x=-.35}
const m=h*1.0;if(t<ST[9]+.25){const b=Math.max(.9,h);look([fx-b*3.6,b*1.75+.1,b*2.2],[fx+b*1.05,b*.72,b*.05],44)}else{const u=eo((t-ST[9]-.25)/.7);const b=H0*K**8.7;look(mix([GX+6,8.5,27],[GX+10,6.4,24],u),[last.x+last.h*.35,3.6,0],45)}
if(t>=LAND){const e2=t-LAND;shake=.9*Math.exp(-e2*6);flash=.5*Math.exp(-e2*12);dust.go(e2,GX,.6,0,11,8,0,1.6)}else dust.go(-1);
if(t>=s.e.t&&t<s.f.t){D.forEach((d,i)=>{d.piv.rotation.z=i==9?-Math.PI/2:-d.rest});const u=sm((t-s.e.t)/s.e.L);look([lp(GX+6,8,u),lp(8,4.5,u),lp(19,9,u)],[lp(last.x+4,2.5,u),lp(2.5,1,u),0],46)}
if(t>=s.f.t){D.forEach((d,i)=>d.piv.rotation.z=0);hand.visible=false;const u=eo((t-s.f.t)/.5);D.forEach((d,i)=>d.piv.visible=i==0);look(mix([4.6,1.7,2.6],[2.5,.8,1.1],u),[0,.22,0],36);key.position.set(3,6,4);key.target.position.set(0,0,0);shadowBox(3);A.g.visible=false}
const V=[-100,-180,-300,-420,-700,-1100,-1900,-3200,-5400,-10000];let v=0;for(let k=0;k<10;k++){const a0=ST[k];if(t>=a0)v=lp(k?V[k-1]:V[0],V[k],cl((t-a0)/.35))}if(t>=s.f.t)v=-100;if(t<ST[0])v=-100;
HUD=o=>{const tx=t>=LAND&&t<s.f.t?'BLOWN':money(v);const z=t>=LAND&&t<s.f.t?1+.7*(1-eo((t-LAND)/.18)):1;o.save();o.translate(W/2,330);o.scale(z,z);o.textAlign='center';o.lineJoin='round';o.font=`400 ${tx=='BLOWN'?210:170}px Anton`;o.lineWidth=28;o.strokeStyle='#0b0910';o.strokeText(tx,0,40);o.fillStyle='#ff3a55';o.fillText(tx,0,40);o.restore()}}}

// ================= PRESS
if(MODE=='press'){
S.background=new T.Color('#1b2233');S.fog=new T.Fog('#1b2233',22,46);const dk=M('#262c3a'),yl=M('#ffc21a',{roughness:.45}),st0=M('#aeb7c6',{metalness:.75,roughness:.28}),bk0=M('#14171f');
const fl=new T.Mesh(new T.PlaneGeometry(90,90),M('#2b3347'));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);box(40,20,.4,M('#28324a'),0,10,-7,S,.02);for(let i=-4;i<5;i++)box(.2,20,.3,M('#323e5b'),i*2.6,10,-6.7,S,.02);
box(8.2,1.5,4.4,yl,0,.75,-.2,S,.12);box(6.4,.35,4,st0,0,1.65,0,S,.05);for(let i=0;i<9;i++){const b=box(.5,.62,.05,bk0,-3.4+i*.85,.75,2.02,S,.01);b.rotation.z=-.5}
[-3.7,3.7].forEach(x=>box(.75,11.6,1.4,yl,x,6.6,-1.2,S,.1));box(8.6,2,2.6,yl,0,12,-1.0,S,.14);const nm=label(4.6,1.0,(g,w,h)=>{g.fillStyle='#14171f';g.beginPath();g.roundRect(0,0,w,h,30);g.fill();fit(g,'PRESSURE',w/2,h*.55,w*.86,h*.8,'#ffc21a','Anton',400)},160);nm.redraw();nm.position.set(0,12,.34);S.add(nm);
const P=new T.Group();S.add(P);const rod=new T.Mesh(new T.CylinderGeometry(.8,.8,9,36),st0);rod.position.y=5.2;rod.castShadow=true;P.add(rod);const plate=new T.Group();P.add(plate);box(5.4,.8,3.6,dk,0,.4,0,plate,.08);box(5.5,.22,3.7,yl,0,.75,0,plate,.05);const crk=label(5.2,.72,(g,w,h)=>{g.strokeStyle='#ff5a2a';g.lineWidth=9;const r=rnd(5);[.3,.5,.72].forEach(k=>{g.beginPath();let x=w*k;g.moveTo(x,h);for(let i=1;i<6;i++){x+=(r()-.5)*70;g.lineTo(x,h*(1-i/5))}g.stroke()})},150);crk.redraw();crk.position.set(0,.4,1.83);plate.add(crk);
const lab=(tx,w,h,col='#fff')=>{const l=label(w,h,(g,W1,H1)=>{const L=tx.split('|');L.forEach((s,k)=>fit(g,s,W1/2,H1*(.53+(k-(L.length-1)/2)*(.92/L.length)),W1*.94,H1*.82/L.length,col,'Anton',400))},200);l.redraw();return l};
const Y0=1.83,obj={};
{const g=new T.Group();S.add(g);const m=new T.MeshPhysicalMaterial({color:'#9fe4ff',transparent:true,opacity:.55,roughness:.05,metalness:0});const b=new T.Mesh(new RB(3.5,2.9,2.4,3,.06),m);b.position.y=1.45;b.castShadow=true;g.add(b);const l=lab('NO STOP|LOSS',3.1,2.2);l.position.set(0,1.45,1.24);g.add(l);obj.stop=g}
{const g=new T.Group();S.add(g);box(3.4,3,2.6,M('#ff2f4d',{roughness:.18}),0,1.5,0,g,.6);const l=lab('REVENGE|TRADING',2.9,2.0);l.position.set(0,1.5,1.33);g.add(l);obj.rev=g}
{const g=new T.Group();S.add(g);const s0=new T.Mesh(new T.SphereGeometry(1.75,48,32),M('#ffb300',{roughness:.12,metalness:.25}));s0.position.y=1.75;s0.castShadow=true;g.add(s0);const l=lab('EGO',2.3,1.4,'#1a1206');l.position.set(0,1.75,1.8);g.add(l);obj.ego=g;for(let i=0;i<5;i++){const c=new T.Mesh(new T.ConeGeometry(.22,.7,4),M('#ffe27a',{metalness:.4,roughness:.25}));const a=i/5*6.28;c.position.set(Math.cos(a)*.62,3.6,Math.sin(a)*.62);g.add(c)}}
{const g=new T.Group();S.add(g);box(3.1,2.9,2.6,M('#c4152f',{metalness:.35,roughness:.3}),0,1.45,0,g,.1);[[-1.3,.2],[1.3,.2],[-1.3,2.7],[1.3,2.7]].forEach(a=>box(.34,.34,.1,st0,a[0],a[1],1.32,g,.06));const l=lab('THE|PLAN',2.3,2.2);l.position.set(0,1.45,1.33);g.add(l);obj.plan=g}
const HT={stop:2.9,rev:3,ego:3.95,plan:2.9},glass=bits(70,['#bfefff','#eafaff','#7fd3f2'],3,.42),goo=bits(46,['#ff2f4d','#ff6b80','#d3182f'],8,.34),gold=bits(46,['#ffb300','#ffe27a','#ff8a00'],17,.34),spark=bits(70,['#ffd21f','#fff3b0','#ff7a1a'],23,.17);
const A=PAID();const order=['stop','rev','ego','plan'];const hitOf=n=>Q[n].t+Q[n].L*.62,sl=new T.PointLight('#ffb060',0,16,1.4);sl.position.set(0,4,4);S.add(sl);const BR=Q.plan.t+Q.plan.L+.42;
scene=t=>{hemi.color.set('#cfe0ff');hemi.groundColor.set('#3a4460');hemi.intensity=1.5;key.intensity=2.8;shadowBox(10);key.position.set(-6,13,12);key.target.position.set(0,3,0);
let cur=order[0];order.forEach(n=>{if(t>=Q[n].t-.12)cur=n});if(t<Q.stop.t-.12)cur='plan0';order.forEach(n=>{obj[n].visible=false;obj[n].scale.set(1,1,1);obj[n].position.set(0,Y0,0)});crk.visible=false;plate.rotation.z=0;rod.visible=true;plate.position.set(0,0,0);A.g.visible=false;glass.go(-1);goo.go(-1);gold.go(-1);spark.go(-1);sl.intensity=0;let press=0,y=8.2;
if(cur=='plan0'){obj.rev.visible=true;const u=ei((t)/1.35);y=lp(8.2,Y0+3.25,u);press=u*.4}
else{const n=cur,h=HT[n],hit=hitOf(n),t0=Q[n].t-.12,g=obj[n];
const down=ei((t-t0)/(hit-t0));y=lp(7.2,Y0+h,down);press=down*.35;g.visible=true;g.position.y=Y0+(1-bk((t-t0)/.2))*1.2*0;const pop=.6+.4*bk((t-t0)/.2);if(t-t0<.2)g.scale.setScalar(pop);
if(t>=hit){const e=t-hit;if(n=='stop'){const k=.16;if(e<k){g.scale.y=1-.06*e/k;y=Y0+h*g.scale.y}else{g.visible=false;glass.go((e-k)*.8,0,Y0+1.4,.6,9,7,Y0-.1);y=lp(Y0+h*.94,Y0+.12,ei((e-k)/.12));shake=.35*Math.exp(-(e-k)*7);flash=.35*Math.exp(-(e-k)*14);if(e>.75)y=lp(Y0+.12,7.2,sm((e-.75)/.35))}press=.7}
if(n=='rev'){const u=sm(e/.42),s=lp(1,.12,u),b=1/Math.sqrt(s);g.scale.set(lp(1,1.62,u),s,lp(1,1.5,u));if(e>.42){const w=Math.exp(-(e-.42)*5)*Math.sin((e-.42)*30)*.06;g.scale.x+=w}y=Y0+h*s;goo.go((e-.3)*.8,0,Y0+.5,1.0,10,5,0);shake=.12*Math.exp(-Math.max(0,e-.35)*6)*(e>.35);press=.8;if(e>.95){y=lp(Y0+h*.12,7.2,sm((e-.95)/.35))}}
if(n=='ego'){const k=.3;if(e<k){const s=1-.42*e/k;g.scale.set(1+.45*e/k,s,1+.4*e/k);y=Y0+h*s}else{g.visible=false;y=lp(Y0+h*.58,Y0+.1,ei((e-k)/.1));gold.go((e-k)*.8,0,Y0+1.2,.8,11,9,0);flash=.55*Math.exp(-(e-k)*13);shake=.4*Math.exp(-(e-k)*7);if(e>.72)y=lp(Y0+.1,7.2,sm((e-.72)/.3))}press=.85}
if(n=='plan'){press=lp(.6,1,cl(e/(BR-hit)));if(t<BR){const j=cl(e/(BR-hit));y=Y0+h*(1-.012*j);P.position.x=Math.sin(t*90)*.05*j;spark.go((e%.45)*.9,1.2*Math.sin(Math.floor(e/.45)*3),Y0+h,1.5,5,3,0,.42);shake=.05+.12*j;crk.visible=j>.35;sl.color.set('#ff7a3a');sl.intensity=26*j}else{const e2=t-BR;crk.visible=true;P.position.x=0;y=Y0+h+Math.min(1.6,e2*5);plate.rotation.z=-.42*eo(e2/.3);plate.position.y=-.25*eo(e2/.3);spark.go(e2*.75,0,Y0+h+.2,1.2,13,8,0,1.6);flash=.7*Math.exp(-e2*11);shake=.6*Math.exp(-e2*6);press=0;sl.intensity=30*Math.exp(-e2*2)}}
}}
if(t<BR)P.position.x=cur=='plan'?P.position.x:0;P.position.y=y;
const zc=[0,5.2,17.2];if(t<Q.stop.t-.12)look(mix([1.6,3.6,11.8],[1.2,4.6,14.6],eo(t/1.2)),[0,2.75,0],45);else if(cur!='plan')look([.9*Math.sin(t*.7),5.0,15.6-.5*cl((t-Q[cur].t)/1)],[0,3.1,0],45);else if(t<BR)look(mix([0,4.9,15.4],[.9,3.9,12.2],cl((t-Q.plan.t)/(BR-Q.plan.t))),[0,2.75,0],45);else{const u=eo((t-BR)/.5),v=cl((t-Q.end.t)/3);look(mix([.9,3.9,12.2],[.2+v*.9,4.6,18.6-v*1.6],u),mix([0,2.75,0],[1.35,2.9,0],u),45);const w=eo((t-Q.end.t+.1)/.55);A.g.visible=t>Q.end.t-.1;stand(A,lp(9,3.55,w),3.0,-.3);A.g.scale.setScalar(.95);A.g.position.y=1.62;if(w<.97)run(A,t*14,.8);A.face(t>Q.end.t+1.4?'happy':'smirk',t);A.aL.rotation.set(-1.1*w,0,-.95*w)}
HUD=o=>{const p=t>=BR?0:press,x0=170,w=740;o.save();o.fillStyle='#0b0910';o.beginPath();o.roundRect(x0-14,238,w+28,92,46);o.fill();const c=t>=BR?'#2fe08a':p>.8?'#ff2f4d':p>.5?'#ff9a1a':'#ffd21f';o.fillStyle=c;const ww=t>=BR?w:Math.max(66,w*p);o.beginPath();o.roundRect(x0,252,ww,64,32);o.fill();o.font='900 44px Montserrat';o.textAlign='center';o.fillStyle=t>=BR?'#06240f':'#fff';o.fillText(t>=BR?'STILL STANDING':'PRESSURE '+Math.round(p*100)+'%',W/2,300);o.restore()}}}

const RED=/^(stuck|loss|bucks|stop|size|more|account|first|revenge|ego|everything|breaks|break|week|one)$/i,GOLD=/^(discipline|plan|day|made)$/i;
const o=document.getElementById('o').getContext('2d');
window.renderAt=T0=>{let i=0;SG.forEach((s,k)=>{if(T0>=s.t-.05)i=k});const s=SG[i],t=Math.max(0,T0-s.t+.05),L=s.L;shake=0;flash=0;HUD=null;cam.rotation.set(0,0,0);scene(T0);
cam.position.x+=shake*.5*Math.sin(T0*97);cam.position.y+=shake*.5*Math.cos(T0*113);cam.rotation.z+=shake*.06*Math.sin(T0*89);R.render(S,cam);o.drawImage(R.domElement,0,0);
if(flash>.02){o.fillStyle=`rgba(255,255,255,${flash})`;o.fillRect(0,0,W,H)}
const vg=o.createRadialGradient(W/2,H/2,750,W/2,H/2,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);if(HUD)HUD(o);
const raw=s.s.split(' '),ex=w=>w.length+1.6+(/[.,?]$/.test(w)?2.2:0),tot=raw.reduce((a,w)=>a+ex(w),0);let acc=0,cur=null,ct=0;raw.forEach(w=>{const a=acc/tot*L;if(t-.03>=a){cur=w.replace(/[.,?]/g,'');ct=t-.03-a}acc+=ex(w)});
if(cur&&t<L+.35){const c=RED.test(cur)?'#ff2f4d':GOLD.test(cur)?'#ffd21f':'#fff',sz=c=='#fff'?118:150,z=.7+.3*bk(ct/.1);o.save();o.translate(W/2,1390);o.scale(z,z);o.textAlign='center';o.lineJoin='round';o.font=`900 ${sz}px Montserrat`;const mw=o.measureText(cur).width;if(mw>940)o.scale(940/mw,940/mw);o.lineWidth=sz*.2;o.strokeStyle='#0b0910';o.strokeText(cur,0,0);o.fillStyle=c;o.fillText(cur,0,0);o.restore()}
return document.getElementById('o').toDataURL('image/jpeg',.93)};
window.ready=1;
</script>
