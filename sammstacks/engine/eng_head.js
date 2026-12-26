<!doctype html><meta charset=utf8><style>body{margin:0;background:#000}</style><canvas id=o width=1080 height=1920></canvas>
<script type="importmap">{"imports":{"three":"./node_modules/three/build/three.module.js"}}</script>
<script type=module>
import * as T from 'three';import {RoundedBoxGeometry as RB} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
const J=await (await fetch('t16_'+new URLSearchParams(location.search).get('s')+'.json')).json(),SG=J.segs,W=1080,H=1920;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,eo=x=>1-(1-cl(x))**3,ei=x=>cl(x)**3,sm=x=>{x=cl(x);return x*x*(3-2*x)},bk=x=>{x=cl(x)-1;return x*x*(2.9*x+1.9)+1};
const rnd=s=>{let a=s*7919+13;return()=>{a=(a*16807)%2147483647;return a/2147483647}};
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const S=new T.Scene(),cam=new T.PerspectiveCamera(50,W/H,.05,80);
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.62,...o});
const box=(w,h,d,m,x=0,y=0,z=0,p=S,r=.07)=>{const g=new T.Mesh(new RB(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1)),m);g.position.set(x,y,z);g.castShadow=g.receiveShadow=true;p.add(g);return g};
const ctex=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return{c,g:c.getContext('2d'),t}};

// ---------- people
function guy(o){const g=new T.Group();S.add(g);const hood=M(o.top),pant=M(o.pants),sk=M(o.skin,{roughness:.5}),hr=M(o.hair,{roughness:.8});
const b=new T.Group();g.add(b);const torso=box(1.55,1.55,.85,hood,0,.8,0,b,.12);box(1.0,.42,.06,M(o.trim),0,.42,.43,b,.03);
if(o.logo){const p=ctex(256,96);p.g.fillStyle='#fff';p.g.font='900 84px Montserrat';p.g.textAlign='center';p.g.fillText(o.logo,128,78);p.t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(1,.375),new T.MeshStandardMaterial({map:p.t,transparent:true}));m.position.set(0,1.05,.436);b.add(m)}
box(1.0,.3,.95,hood,0,1.6,-.05,b,.13);
const head=new T.Group();head.position.y=1.68;b.add(head);box(1.22,1.14,1.1,sk,0,.6,0,head,.2);
const f=ctex(512,480),fm=new T.Mesh(new T.PlaneGeometry(1.1,1.03),new T.MeshStandardMaterial({map:f.t,transparent:true,roughness:.5}));fm.position.set(0,.58,.556);head.add(fm);
if(o.style=='messy'){box(1.34,.42,1.24,hr,0,1.14,-.03,head,.16);box(1.32,.75,.35,hr,0,.8,-.5,head,.14);const r=rnd(8);for(let i=0;i<13;i++){const q=box(.34,.3,.34,hr,-.55+(i%5)*.27,1.3+r()*.1,-.42+Math.floor(i/5)*.42,head,.09);q.rotation.set(r()-.5,r()*2,r()-.5)}for(let i=0;i<4;i++){const q=box(.3,.26,.16,hr,-.45+i*.3,1.0,.56,head,.07);q.rotation.z=(r()-.5)*.8}}
if(o.style=='cap'){box(1.3,.42,1.2,M(o.capc),0,1.16,0,head,.17);box(1,.1,.6,M(o.capc),0,1.02,.8,head,.05)}
if(o.style=='bun'){box(1.34,.36,1.24,hr,0,1.14,0,head,.16);box(1.32,1.2,.35,hr,0,.6,-.5,head,.14);box(.55,.5,.5,hr,0,1.5,-.15,head,.2)}
if(o.style=='flat'){box(1.28,.6,1.18,hr,0,1.28,0,head,.1)}
if(o.headset){const c=M('#f2e8d8'),d=M('#e02440');box(1.52,.14,.22,c,0,1.42,0,head,.06);[-1,1].forEach(s=>{box(.14,.9,.2,c,s*.72,1.0,0,head,.05);box(.24,.52,.5,c,s*.74,.55,0,head,.1);box(.1,.34,.32,d,s*.86,.55,0,head,.04)})}
const limb=(x,y,m1,m2,w,L,p)=>{const a=new T.Group();a.position.set(x,y,0);p.add(a);box(w,L*.72,w,m1,0,-L*.36+.12,0,a,.1);box(w*.9,L*.34,w*.9,m2,0,-L*.84+.1,0,a,.1);return a};
const aL=limb(-1.08,1.38,hood,sk,.58,1.65,b),aR=limb(1.08,1.38,hood,sk,.58,1.65,b),lL=limb(-.4,0,pant,M('#f2f2f2'),.7,1.75,g),lR=limb(.4,0,pant,M('#f2f2f2'),.7,1.75,g);
const G={g,b,head,aL,aR,lL,lR,face(n,tt=0){if(G.k===n+Math.floor(tt*12)&&0)return;const c=f.g;c.clearRect(0,0,512,480);const I='#1d1518';c.lineCap='round';c.lineJoin='round';
const eye=(x,y,w,h)=>{c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();c.lineWidth=7;c.strokeStyle=I;c.stroke()},pup=(x,y,r)=>{c.fillStyle=I;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+r*.3,y-r*.35,r*.28,0,7);c.fill()},ln=(P,w=20,col=I)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
if(n=='smirk'){eye(155,200,46,40);eye(357,200,46,40);pup(163,204,24);pup(365,204,24);c.fillStyle=o.skin;c.fillRect(100,150,112,34);c.fillRect(302,150,112,34);ln([[104,182],[206,182]],10);ln([[306,182],[408,182]],10);ln([[95,140],[205,150]],24);ln([[307,128],[417,112]],24);c.strokeStyle=I;c.lineWidth=16;c.beginPath();c.moveTo(190,350);c.quadraticCurveTo(290,385,350,315);c.stroke()}
if(n=='worry'){const j=Math.sin(tt*50)*4;eye(155,205,56,62);eye(357,205,56,62);pup(155+j,215,17);pup(357+j,215,17);ln([[90,150],[205,100]],22);ln([[422,150],[307,100]],22);c.strokeStyle=I;c.lineWidth=15;c.beginPath();for(let i=0;i<=20;i++){const x=176+i*8;c.lineTo(x,365+Math.sin(i*1.3+tt*30)*11)}c.stroke();[[70,120+((tt*160)%200)],[440,70+((tt*190+90)%230)]].forEach(p=>{c.fillStyle='#6fd0ff';c.beginPath();c.moveTo(p[0],p[1]-30);c.quadraticCurveTo(p[0]+24,p[1]+14,p[0],p[1]+22);c.quadraticCurveTo(p[0]-24,p[1]+14,p[0],p[1]-30);c.fill()})}
if(n=='shock'){eye(155,195,68,78);eye(357,195,68,78);pup(155,195,11);pup(357,195,11);ln([[90,84],[210,62]],20);ln([[422,84],[302,62]],20);c.fillStyle='#4a0d18';c.beginPath();c.ellipse(256,382,54,72,0,0,7);c.fill();c.lineWidth=9;c.strokeStyle=I;c.stroke()}
if(n=='rage'){c.fillStyle='rgba(230,20,40,.38)';c.beginPath();c.roundRect(0,0,512,480,70);c.fill();eye(155,205,52,42);eye(357,205,52,42);pup(168,208,16);pup(344,208,16);ln([[80,118],[222,184]],34);ln([[432,118],[290,184]],34);const m=60+18*Math.sin(tt*38);c.fillStyle='#4a0d18';c.beginPath();c.roundRect(146,300,220,m+62,40);c.fill();c.lineWidth=10;c.strokeStyle=I;c.stroke();c.fillStyle='#fff';c.fillRect(170,306,172,24);c.fillRect(178,300+m+32,156,20);c.strokeStyle='#c4152f';c.lineWidth=11;ln([[404,40],[440,62],[430,24]],10,'#c4152f');ln([[462,50],[440,62],[470,86]],10,'#c4152f')}
if(n=='serious'){const o2=.5+.5*Math.sin(tt*24);eye(155,205,46,44);eye(357,205,46,44);pup(155,206,25);pup(357,206,25);ln([[92,138],[212,152]],28);ln([[420,138],[300,152]],28);c.fillStyle='#4a0d18';c.beginPath();c.ellipse(256,362,62,10+30*o2,0,0,7);c.fill();c.lineWidth=11;c.strokeStyle=I;c.stroke()}
if(n=='happy'){c.lineWidth=20;c.strokeStyle=I;[155,357].forEach(x=>{c.beginPath();c.arc(x,222,42,Math.PI*1.1,Math.PI*1.9);c.stroke()});c.fillStyle='#4a0d18';c.beginPath();c.arc(256,310,78,0,Math.PI);c.closePath();c.fill();c.lineWidth=10;c.stroke();c.fillStyle='#ff7d8c';c.beginPath();c.ellipse(256,370,40,16,0,0,7);c.fill()}
f.t.needsUpdate=true}};return G}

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

const haze=(n,col,zz=[-3,9])=>{const g=new T.BufferGeometry(),r=rnd(31),p=[];for(let i=0;i<n;i++)p.push((r()-.5)*16,r()*15,lp(zz[0],zz[1],r()));g.setAttribute('position',new T.Float32BufferAttribute(p,3));const c=ctex(64,64),q=c.g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');c.g.fillStyle=q;c.g.fillRect(0,0,64,64);c.t.needsUpdate=true;const m=new T.Points(g,new T.PointsMaterial({map:c.t,color:col,size:.13,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));S.add(m);return t=>{m.position.set(.25*Math.sin(t*.5),(t*.22)%1.2,0)}};
const shaft=(x,y,z,w,h,col,o,rz=0)=>{const c=ctex(128,256),g=c.g,q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(48,0);g.lineTo(80,0);g.lineTo(128,256);g.lineTo(0,256);g.fill();g.globalCompositeOperation='destination-in';const s=g.createLinearGradient(0,0,128,0);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(.5,'rgba(0,0,0,1)');s.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=s;g.fillRect(0,0,128,256);c.t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:c.t,color:col,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.position.set(x,y,z);m.rotation.z=rz;S.add(m);return m};
const slam=(t,T0,d=.32)=>cl((t-T0)/d);

