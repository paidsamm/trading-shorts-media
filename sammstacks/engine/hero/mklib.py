c=open('ep_clock.js').read();f=open('ep_fightl.js').read()
def cut(s,a,b):
    i=s.index(a);return s[i:s.index(b,i)]
L=[]
L.append(r'''// @suits
TX=[];OF=999;
const BP=.5545,B0=20.02,DROP=20.02,K_=k=>B0+k*BP,XC=K_(-20),GAP=28.30,OT=28.86,G2=37.10,K32=K_(32),live=t=>(t<XC||t>=DROP)&&!(t>28.3&&t<28.86)&&!(t>37.1&&t<37.7),hit=(t,k=7)=>{const u=(t-B0)/BP;return live(t)?Math.exp(-(u-Math.floor(u))*BP*k):0},W_=(t,a,b)=>cl((t-a)/(b-a)),MS=1.12;
const env=q=>q<0?0:1.35*Math.exp(-q*5)*(1-Math.exp(-q*38));
''')
L.append(cut(c,"const cyc=","const SW="))
L.append(r'''
const SW=BP,RSP=4.2,RUNL=4.2*BP*.33/.76;let T_R=DROP,trn=t=>0;const rph=t=>(t-T_R)/SW+.52;
''')
L.append(cut(f,"const foot=","// put a fighter in a pose").replace("const foot=","const stance=(x,z,ry,q,s,w)=>{const f=q=='L'?.27:-.25,l=q=='L'?.10:-.13,a=f*s*w,b=l*s*(1+.12*(1-w)*(q=='L'?1:-1)),c=Math.cos(ry),n=Math.sin(ry);return[x+n*a+c*b,z+c*a-n*b]};\nconst foot=").split("const KP=")[0])
L.append(cut(f,"const body=","// gloves: guard"))
L.append(cut(f,"const wordM=","const WD=")) 
L.append(r'''
// pop-up words: [t, x,y,z, text, 'r'|'g', big]
const words=L=>{const A=L.map(a=>({a,m:wordM(a[4],a[5])}));return{pre(t){A.forEach(({a,m})=>{const u=t-a[0]+.015,L=a[6]?1.0:.55,cut=(window.CUTS||[]).find(c=>c>a[0]+.03)||99;m.visible=u>0&&u<L&&t<cut+(a[6]?9:0);if(!m.visible)return;m.position.set(a[1],a[2]+.28*eo(u/.5),a[3]);m.userData=[bk(u/.13),1-ei(cl((u-L+.22)/.22)),a]})},post(){cam.updateMatrixWorld(true);A.forEach(({a,m},i)=>{if(!m.visible)return;const[k,o]=m.userData,D=Math.max(1.0,-m.position.clone().applyMatrix4(cam.matrixWorldInverse).z),hh=Math.tan(cam.fov*PIx/360)*D,hw=hh*W/H,sc=(a[6]?1.05:.80)*(hw/1.05),q=m.position.clone().project(cam);const li=Math.max(0,1-(m.hw*sc+.05*hw)/hw),z=new T.Vector3(cl(q.x,-li,li),cl(q.y,-.6,.62),q.z).unproject(cam);m.position.copy(z);m.quaternion.copy(cam.quaternion);m.rotateZ(i%2?.08:-.08);m.scale.setScalar(Math.min(sc,(hw*.94)/m.hw)*(.35+.65*k));m.material.opacity=o})}}};
const txt=(w,h,px,fn,o={})=>{const c=ctex(Math.round(w*px),Math.round(h*px)),m=new T.Mesh(new T.PlaneGeometry(w,h),o.lit?new T.MeshStandardMaterial({map:c.t,roughness:.85,transparent:!!o.tr,side:T.DoubleSide}):new T.MeshBasicMaterial({map:c.t,transparent:!!o.tr,side:o.one?T.FrontSide:T.DoubleSide}));let k0;m.draw=(...a)=>{const k=a.join('|');if(k===k0)return;k0=k;const g=c.g;g.save();g.clearRect(0,0,c.c.width,c.c.height);g.textAlign='center';g.textBaseline='middle';fn(g,c.c.width,c.c.height,...a);g.restore();c.t.needsUpdate=true};return m};
const FT_=(g,s,x,y,z,col,mw,font='Anton')=>{g.font=`400 ${z}px ${font}`;const w=g.measureText(s).width;if(mw&&w>mw)g.font=`400 ${z*mw/w}px ${font}`;g.fillStyle=col;g.fillText(s,x,y)};
''')
L.append(cut(f,"{const f=new FontFace('Mark'","const LN="))
L.append(r'''
// confetti from t0 around x,z
const confetti=(n,sp=7,h=6.2)=>{const m=new T.InstancedMesh(new T.PlaneGeometry(.055,.085),new T.MeshStandardMaterial({color:'#fff',roughness:.6,side:T.DoubleSide,emissive:'#fff',emissiveIntensity:.12}),n),r=rnd(71),Q=[...Array(n)].map((_,i)=>{m.setColorAt(i,new T.Color(['#19d391','#ffc247','#f4f6ff','#0fa56e'][i%4]));return[r(),r(),r(),r()]}),q=new T.Object3D();m.frustumCulled=false;S.add(m);return(t,t0,x,y,z)=>{m.visible=t>=t0;if(!m.visible)return;Q.forEach((p,i)=>{const u=t-t0-p[3]*1.4;if(u<0)q.position.set(0,-90,0);else{const yy=h-(1.15+p[1]*.7)*u+.15*Math.sin(u*3+i),l=yy<.02;q.position.set(x+(p[0]-.5)*sp+.25*Math.sin(u*2+i),y+(l?.02+i*1e-5:yy),z+(p[2]-.5)*sp);q.rotation.set(l?-PIx/2:u*(3+p[1]*4)+i,u*2+i,l?i:u*3);if(q.position.distanceTo(cam.position)<1)q.position.y=-90}q.updateMatrix();m.setMatrixAt(i,q.matrix)});m.instanceMatrix.needsUpdate=true}};
const RULES_=['WAIT FOR MY SETUP','RISK SMALL','STOP GOES IN FIRST','TWO TRADES MAX','WALK AWAY DONE'];
const rulesBoard=(w,h,L=RULES_)=>txt(w,h,900/w,(g,W1,H1,n)=>{g.fillStyle='#fbf4e4';g.fillRect(0,0,W1,H1);FT_(g,'MY RULES',W1/2,H1*.125,170,'#17203c');g.fillStyle='#ffb347';g.fillRect(W1*.09,H1*.222,W1*.82,10);L.forEach((s,i)=>{const y=H1*.315+i*H1*.139,k=cl(n-i);g.strokeStyle='#17203c';g.lineWidth=9;g.strokeRect(62,y-40,80,80);if(k>0){g.strokeStyle='#0f9a62';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(78,y);const a=cl(k*3),b=cl(k*1.5-.5);g.lineTo(78+22*a,y+26*a);if(b>0)g.lineTo(100+48*b,y+26-72*b);g.stroke();g.lineCap='butt'}g.textAlign='left';FT_(g,s,186,y+6,84,'#17203c',660);g.textAlign='center'})},{lit:1});
// his own green spot. local: he stands at 0,0,0 facing +z, desk in front of him
const wdM=pbr('wood',1.6,.8,{color:'#c08f63'});
const home=(w=6)=>{const g=grp(),nF=new T.MeshStandardMaterial({color:'#07422f',emissive:'#17d391',emissiveIntensity:0,roughness:.92,envMapIntensity:.25}),nG=new T.MeshBasicMaterial({color:'#1fdc97'});box(w,1.0,w,new T.MeshStandardMaterial({color:'#0b1a1c',roughness:.45,metalness:.3}),0,-.5,0,g,.08);const f=box(w-.3,.03,w-.3,nF,0,.012,0,g,.01);f.castShadow=false;[[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b])=>box(a?.10:w,.12,a?w:.10,nG,a*w/2,0,b*w/2,g,.03).castShadow=false);const D=grp(g);box(2.6,.09,.95,wdM,-.35,.93,.92,D,.03);[[-1.5,.6],[.8,.6],[-1.5,1.25],[.8,1.25]].forEach(([x,z])=>box(.09,.93,.09,wdM,x,.46,z,D,.02));const sc=txt(1.3,.8,760,(q,a,b,d)=>{q.fillStyle=d?'#0a6a48':'#0c1226';q.fillRect(0,0,a,b);if(d){FT_(q,'DONE',a/2,b*.40,210*a/1000,'#fff');FT_(q,'FOR TODAY',a/2,b*.72,104*a/1000,'#ffd98a')}else{const r=rnd(5);let y=b*.75;for(let i=0;i<16;i++){const u=r()>.28,h=(18+r()*52)*a/1000,y2=y+(u?-h:h*.7);q.fillStyle=u?'#19c98a':'#e0364c';q.fillRect((60+i*55)*a/1000,Math.min(y,y2),34*a/1000,Math.abs(y2-y)+6);y=y2}}});const sg=grp(D);sg.position.set(-.95,1.52,1.05);sg.rotation.y=PIx+.15;box(1.40,.90,.06,met('#1a1f33'),0,0,-.04,sg,.03);sg.add(sc);box(.10,.35,.08,met('#1a1f33'),0,-.55,-.06,sg,.02);const rb=rulesBoard(1.62,2.12);const rg=grp(D);rg.position.set(-2.15,1.95,1.6);rg.rotation.y=PIx-.18;box(1.75,2.25,.09,wdM,0,0,-.06,rg,.04);rg.add(rb);[-.68,.68].forEach(x=>box(.08,1.2,.08,wdM,x,-1.4,-.1,rg,.02));rb.material.emissive=new T.Color('#fff');rb.material.emissiveMap=rb.material.map;rb.material.emissiveIntensity=.5;rb.draw(5);const RG=new T.Mesh(new T.RingGeometry(.86,1,72),new T.MeshBasicMaterial({color:'#8dffd0',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));RG.rotation.x=-PIx/2;RG.position.y=.05;g.add(RG);const pl=new T.PointLight('#3dffa8',0,16,1.3);pl.position.set(0,2.6,-1);g.add(pl);g.desk=D;g.up=(t,tl,td=99)=>{const on=t>=tl?1:0,q=t-tl,pu=on*Math.exp(-q*2.2),h=hit(t);nF.emissiveIntensity=on*(.17+.30*pu+.03*h);nG.color.set('#1fdc97').multiplyScalar(on?1+.9*pu:.12);pl.intensity=on*(3+14*pu);RG.scale.setScalar(.3+4.6*eo(cl(q/.7)));RG.material.opacity=on*.9*(1-cl(q/.7));sc.draw(t>=td)};return g};
const lights=(o)=>{hemi.intensity=o.hi;hemi.color.set(o.hc);hemi.groundColor.set(o.hg);S.environmentIntensity=o.env??.6;key.color.set(o.kc);key.intensity=o.ki;key.position.set(...o.kp);key.target.position.set(...o.kt)};
const skyT=st=>{const c=ctex(16,512),q=c.g.createLinearGradient(0,0,0,512);st.forEach(a=>q.addColorStop(...a));c.g.fillStyle=q;c.g.fillRect(0,0,16,512);c.t.needsUpdate=true;return c.t};
const flat=c=>new T.MeshBasicMaterial({color:c}),std=(c,r=.7,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const hideSnowWorld=()=>{indoor()};
const manIK=(q,p,pole,k=1)=>ik(man,q,p,pole,k),hw=(b)=>man.B[b].getWorldPosition(V3(0,0,0));
''')
s='\n'.join(L)
open('lib5.js','w').write(s);print(len(s))
