// @suits
indoor();TX=[];OF=999;
const BP=.5545,B0=20.02,DROP=20.02,bt=t=>(t-B0)/BP,bk0=t=>{const u=bt(t);return u-Math.floor(u)},K_=k=>B0+k*BP,live=t=>t>=DROP&&!(t>28.3&&t<28.86)&&!(t>37.1&&t<37.7),hit=(t,k=7)=>live(t)?Math.exp(-bk0(t)*BP*k):0;
const c1=K_(-12),c2=K_(-8),c3=K_(-4),c4=DROP,c5=K_(5),c6=K_(8),c7=K_(12),c8=K_(16)-.02,c9=K_(20),cA=K_(24);window.CUTS=[c1,c2,c3,c4,c5,c6,c7,c8,c9,cA];
const NVm=new T.MeshStandardMaterial({color:'#1a2140',roughness:.8}),bk=ctex(16,512);{const g=bk.g,q=g.createLinearGradient(0,0,0,512);[[0,'#0a0f2e'],[.34,'#2a2562'],[.50,'#8a4a86'],[.60,'#e07a72'],[.68,'#5a2f5e'],[1,'#1a0d24']].forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,16,512);bk.t.needsUpdate=true}S.background=bk.t;
// street that simply ends
const LEN=96,WD=17;{const m=new T.MeshStandardMaterial({color:'#2b3152',roughness:.55,metalness:.25});const b=box(WD,40,LEN,m,0,-20,-LEN/2,S,.06);b.receiveShadow=true;[-1,1].forEach(s=>{box(.5,.22,LEN,met('#59648c'),s*(WD/2-.25),.08,-LEN/2,S,.05)});const w=new T.MeshStandardMaterial({color:'#cdd5f5',roughness:.7});for(let i=0;i<20;i++){const l=box(.26,.02,2.2,w,0,.012,-5.0-i*4.6,S,.01);l.castShadow=false}
for(let i=0;i<9;i++){const h=box(.62,.02,1.5,new T.MeshStandardMaterial({color:i%2?'#ffb347':'#cdd5f5',roughness:.6}),-WD/2+1.4+i*1.775,.013,-.80,S,.01);h.castShadow=false}
const r=rnd(12);for(let i=0;i<20;i++){const x=(i%2?1:-1)*(3.2+r()*5),s=.18+r()*.4;box(s,s*1.4,s,m,x,-.35-r()*7,.05+r()*.2,S,.08).rotation.set(r(),r(),r())}}
// city on both sides
{const r=rnd(31);[-1,1].forEach(s=>{for(let i=0;i<11;i++){const w=8+r()*3,h=17+r()*26,c=ctex(128,256),g=c.g;g.fillStyle='#000';g.fillRect(0,0,128,256);for(let y=0;y<20;y++)for(let x=0;x<8;x++)if(r()<.36){g.fillStyle=r()<.7?'#ffc27a':'#9fb4ff';g.globalAlpha=.35+.65*r();g.fillRect(8+x*15,8+y*12.4,8,7)}g.globalAlpha=1;c.t.needsUpdate=true;const m=new T.MeshStandardMaterial({color:'#20264a',roughness:.75,emissive:'#fff',emissiveMap:c.t,emissiveIntensity:.75});const b=new T.Mesh(new T.BoxGeometry(w,h+40,8.6),m);b.position.set(s*(WD/2+w/2+.5+r()*.6),h/2-20,-5-i*8.9);const u=b.geometry.attributes.uv;b.castShadow=false;b.receiveShadow=true;S.add(b)}});
for(let i=0;i<16;i++){const h=20+r()*50,x=(i<8?-1:1)*(26+r()*60),b=box(9+r()*8,h+60,9,new T.MeshStandardMaterial({color:'#241f4c',roughness:1}),x,h/2-34,52+r()*50,S,.1);b.castShadow=false}}
// the phone: taller than the buildings, on the far side of nothing
const PG=grp(),PZ_=30;PG.position.set(0,13,PZ_);{const m=new T.MeshPhysicalMaterial({color:'#11142a',metalness:.6,roughness:.25,clearcoat:1});box(18.6,38,1.6,m,0,0,.86,PG,.75);const e=box(18.9,38.3,.9,new T.MeshStandardMaterial({color:'#aab4dd',metalness:.9,roughness:.25}),0,0,1.05,PG,.44);box(4.6,.75,.2,new T.MeshBasicMaterial({color:'#05060d'}),0,17.3,-.03,PG,.09)}
const pc=ctex(880,1840),pm=new T.MeshBasicMaterial({map:pc.t,fog:false,transparent:true}),pf=new T.Mesh(new T.PlaneGeometry(17.4,36.4),pm);pf.rotation.y=PIx;pf.position.z=.04;PG.add(pf);
const drawP=(c,s,big)=>{const g=c.g,W_=880,H_=1840;g.clearRect(0,0,W_,H_);g.save();g.beginPath();g.roundRect(0,0,W_,H_,70);g.clip();const q=g.createLinearGradient(0,0,0,H_);(s=='off'?[[0,'#10142c'],[1,'#080a18']]:s=='idle'?[[0,'#1b2552'],[1,'#3a2a5e']]:s=='last'?[[0,'#ff5a4a'],[1,'#b3102e']]:[[0,'#19e39a'],[1,'#067a55']]).forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,W_,H_);g.textAlign='center';g.textBaseline='middle';const T_=(x,y,z,f='400',fam='Anton',c_='#fff',mx=780)=>{g.font=`${f} ${z}px ${fam}`;const w=g.measureText(x).width;if(w>mx){z*=mx/w;g.font=`${f} ${z}px ${fam}`}g.fillStyle=c_;g.fillText(x,440,y)};
const card=(y,a,b)=>{g.fillStyle='rgba(255,255,255,.94)';g.beginPath();g.roundRect(50,y,780,230,54);g.fill();g.fillStyle='#ff3b4e';g.beginPath();g.arc(165,y+115,62,0,7);g.fill();g.fillStyle='#fff';g.font='900 88px Montserrat';g.fillText('1',165,y+122);g.textAlign='left';g.fillStyle='#141a36';g.font='900 74px Montserrat';g.fillText(a,265,y+82);g.fillStyle='#5a6388';g.font='700 48px Montserrat';g.fillText(b,265,y+158);g.textAlign='center'};
if(s=='idle'){T_('9:29',430,300,'800','Montserrat')}else if(s=='off'){}else{card(230,s=='last'?'HURRY UP':'NEW SIGNAL','right now');T_(s=='last'?'LAST':'BUY',s=='last'?850:890,s=='last'?430:600);T_(s=='last'?'CHANCE':'NOW',s=='last'?1270:1430,s=='last'?430:500)}g.restore();c.t.colorSpace=T.SRGBColorSpace;c.t.anisotropy=8;c.t.needsUpdate=true};
let pS='';const giant=s=>{if(s!=pS){pS=s;drawP(pc,s)}};
const hg=glow('#3dffb0',90,0),hg2=glow('#3dffb0',46,0);hg.position.set(0,12,PZ_+3);hg2.position.set(0,12,PZ_-1);
const pit=[0,1,2,3].map(i=>{const g=glow('#ff2a3c',[70,50,50,44][i],.5);g.position.set([0,-13,13,0][i],-34,[12,9,9,20][i]);return g});const pL=new T.PointLight('#ff3a44',160,34,1.2);pL.position.set(0,-11,8);S.add(pL);
const beam=new T.SpotLight('#7dffcb',900,120,.62,.8,1.1);beam.position.set(0,24,PZ_-2);beam.target.position.set(0,0,-26);S.add(beam,beam.target);
const fill=new T.PointLight('#ffd9b0',7,9,1.5),rim=new T.PointLight('#9fb0ff',20,10,1.5);S.add(fill,rim);
const SUNm=ball(9,new T.MeshBasicMaterial({color:'#fff8e8',fog:false,toneMapped:false})),SG=glow('#ffb870',80,0),SG2=glow('#ffcf98',160,0);SUNm.castShadow=false;const dist_=[...Array(20)].map(()=>glow('#c8d0ff',.6,0));
// ---- the crowd: thirty two frames of a run, so nobody stutters
const NP=32,RP=[...Array(NP)].map((_,i)=>{const a=i/NP*PI2,s=Math.sin(a),c=Math.cos(a);return{hL:.72*s+.20,hR:-.72*s+.20,kL:.28+1.15*Math.max(0,c)**1.15,kR:.28+1.15*Math.max(0,-c)**1.15,aL:1.28+.05*Math.sin(2*a),aR:.80*s,eB:.42}});
const NW=20,WP=[...Array(NW)].map((_,i)=>{const a=i/NW*PI2,s=Math.sin(a),c=Math.cos(a);return{hL:.46*s+.04,hR:-.46*s+.04,kL:.10+.78*Math.max(0,c)**1.4,kR:.10+.78*Math.max(0,-c)**1.4,aL:-.36*s,aR:.36*s,eB:.28}});const ftY=P=>Math.min(...[[P.hL,P.kL],[P.hR,P.kR]].map(([h,k])=>.88-.40*Math.cos(h)-.39*Math.cos(h-k)-.048)),stY=ftY({hL:0,hR:0,kL:0,kR:0});
const ALLP=[{ph:1,aL:0,aR:.06,eB:.12},...RP,...WP],GY=ALLP.map((P,i)=>i>NP?-(ftY(P)-stY)*HB:i?-(ftY(P)-stY)*HB+.05*Math.max(0,Math.cos((i-1)/NP*PI2*2+.5)):0);
const COL=9,ROW=30,NC=COL*ROW,LL=72,ZF=-12;
const B_=ALLP.map((p,i)=>{const m=new T.InstancedMesh(suit(p),sM,i?Math.min(NC,60):NC);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m);return m}),Hd=new T.InstancedMesh(hd,hM,NC);Hd.castShadow=Hd.receiveShadow=true;Hd.frustumCulled=false;S.add(Hd);
const phB=new T.InstancedMesh(new T.BoxGeometry(.115,.215,.016),new T.MeshStandardMaterial({color:'#0c0f1e',metalness:.6,roughness:.3}),NC),phS=new T.InstancedMesh(new T.BoxGeometry(.100,.196,.004),new T.MeshBasicMaterial({color:'#fff'}),NC);[phB,phS].forEach(m=>{m.frustumCulled=false;m.castShadow=false;S.add(m)});
hM.emissive=new T.Color('#5fffc0');hM.emissiveIntensity=0;
const hnd=P=>{const a=P.aL,e=P.eB,y=1.46-.29*Math.cos(a),z=-.02+.29*Math.sin(a);return V3(.235,y-.27*Math.cos(a+e),z+.27*Math.sin(a+e))},HN=ALLP.map((P,i)=>i?hnd(P).add(V3(0,.09,.075)):V3(.115,1.345,.315));
const cr_=rnd(77),PP=[...Array(NC)].map((_,i)=>{const c=i%COL,r=Math.floor(i/COL);return{x:(c-4)*1.72+(r%2?.42:-.42)+(cr_()-.5)*.5,z:ZF-r*(LL/ROW)-(cr_()-.5)*.9,v:4.05+cr_()*.95,d:cr_()*.34,f:cr_(),s:.93+.13*cr_(),q:cr_(),w:cr_()}});
const START=DROP+.02,runD=(t,p)=>{const w=Math.max(0,t-START-p.d);return p.v*(w-.26*(1-Math.exp(-w/.26)))};
const HEAD=K_(-10);
// ---- him
const cyc=(K,k=1)=>u=>{u=mm(u,1);let i=0;while(i<K.length-2&&u>=K[i+1][0])i++;const n=K.length-1,a=K[i],b=K[i+1],p=i?K[i-1]:[K[n-1][0]-1,K[n-1][1]],q=i+2<=n?K[i+2]:[K[1][0]+1,K[1][1]],L=b[0]-a[0],w=(u-a[0])/L,m0=(b[1]-p[1])/(b[0]-p[0])*L,m1=(q[1]-a[1])/(q[0]-a[0])*L,w2=w*w,w3=w2*w;return((2*w3-3*w2+1)*a[1]+(w3-2*w2+w)*m0+(-2*w3+3*w2)*b[1]+(w3-w2)*m1)*k};
// where the foot is through one stride: planted and still on the ground from 0 to DU, then up behind, through and out in front
const DU=.33,fX=cyc([[0,.33],[.11,.077],[.22,-.177],[.33,-.43],[.42,-.55],[.54,-.42],[.66,-.06],[.78,.29],[.90,.44],[1,.33]]),fY=cyc([[0,.115],[.05,.100],[.18,.100],[.26,.130],[.33,.215],[.42,.42],[.54,.63],[.66,.57],[.78,.41],[.90,.235],[1,.115]]),fP=cyc([[0,-10],[.06,0],[.18,2],[.26,18],[.33,46],[.42,60],[.54,40],[.66,12],[.78,-4],[.90,-14],[1,-10]],PIx/180),aR_=cyc([[0,-6],[.33,24],[.42,32],[.54,22],[.66,6],[.78,-4],[.90,-8],[1,-6]],PIx/180),aS=cyc([[0,-46],[.14,-30],[.32,2],[.48,24],[.56,25],[.72,2],[.88,-36],[1,-46]],PIx/180),aE=cyc([[0,82],[.25,86],[.5,112],[.62,108],[.8,88],[1,82]],PIx/180);
const ik3=(a_,b_,c_,tg,pole,k)=>{const w=o=>o.getWorldPosition(new T.Vector3()),aim=(b,p0,p1)=>{const qd=new T.Quaternion().setFromUnitVectors(p0.clone().normalize(),p1.clone().normalize()),wq=b.getWorldQuaternion(new T.Quaternion()),pq=b.parent.getWorldQuaternion(new T.Quaternion()).invert();b.quaternion.slerp(pq.multiply(qd.multiply(wq)),k);b.updateMatrixWorld(true)};const s=w(a_),e=w(b_),h=w(c_),l1=e.distanceTo(s),l2=h.distanceTo(e),d=tg.clone().sub(s),D=Math.min(d.length(),(l1+l2)*.998),n=d.normalize(),a=(l1*l1-l2*l2+D*D)/(2*D),hh=Math.sqrt(Math.max(0,l1*l1-a*a)),p=pole.clone().addScaledVector(n,-pole.dot(n)).normalize(),e2=s.clone().addScaledVector(n,a).addScaledVector(p,hh);aim(a_,e.clone().sub(s),e2.clone().sub(s));const e3=w(b_),h3=w(c_);aim(b_,h3.sub(e3),s.clone().addScaledVector(n,D).sub(e3))};
const JG={value:new T.Vector3()},JT={value:0};if(man.m.hoodup){const m=man.m.hoodup.material,o0=m.onBeforeCompile;m.onBeforeCompile=q=>{o0(q);q.uniforms.jg=JG;q.uniforms.jt=JT;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nuniform vec3 jg;uniform float jt;').replace('#include <skinning_vertex>','#include <skinning_vertex>\n{float hm=smoothstep(1.16,.86,position.y);transformed+=jg*hm;float rp=length(jg);transformed.z+=hm*rp*.22*sin(position.x*26.+jt*21.);transformed.x+=hm*rp*.16*sin(position.y*34.-jt*17.);}')};m.needsUpdate=true}
const runner=(t,w,x,z,sp)=>{const B=man.B,f=rph(t),nz=(a,b)=>Math.sin(t*a+b)+.6*Math.sin(t*a*1.73+b*2.1),mx=(o,k,v)=>o.rotation[k]=lp(o.rotation[k],v,w),C=(a,l=0)=>Math.cos(PI2*(a*f-l)),ry=man.g.rotation.y,rush=Math.exp(-Math.max(0,t-T_R)*1.9),tr=trn(t),lb=Math.min(1,Math.abs(tr));
// weight: lowest as each foot takes the load, highest in the air
const H0=B.hip.rp.y*1.12,yy=H0*(.925-.03*rush)-.040*C(2,.36)*(.45+.55*sp)-.012*rush;man.g.position.y=lp(man.g.position.y,0,w);B.hip.position.y=lp(B.hip.position.y,yy/1.12,w);B.hip.position.x=lp(B.hip.position.x,B.hip.rp.x+.020*Math.cos(PI2*(f-.17)),w);
const lean=.21+.20*rush;
mx(B.hip,'x',lean*.75+.03*C(2,.5));mx(B.hip,'y',-.17*C(1,.0)*(.5+.5*sp));mx(B.hip,'z',.085*Math.cos(PI2*(f-.17)));
mx(B.spine,'x',lean*.45+.03*C(2,.42));mx(B.spine,'y',.17*C(1,.02)+tr*.10);mx(B.spine,'z',-.06*Math.cos(PI2*(f-.19)));
mx(B.chest,'x',lean*.35+.035*C(2,.46)+.012*nz(1.3,0));mx(B.chest,'y',.24*C(1,.035)+tr*.26);mx(B.chest,'z',-.065*Math.cos(PI2*(f-.22)));
mx(B.neck,'x',-lean*.6-.03*C(2,.50));mx(B.neck,'y',tr*.40-.10*C(1,.05));mx(B.neck,'z',.03*C(1,.25));mx(B.head,'x',-lean*.85+.035*C(2,.58)+.015*nz(2.1,1));mx(B.head,'y',tr*.50-.10*C(1,.07));mx(B.head,'z',.035*Math.cos(PI2*(f-.27))+.02*nz(1.7,3));
['L','R'].forEach((q,i)=>{const s1=i?-1:1,pa=f+(i?.0:.5)+.02,am=(.86+.14*sp)*(1+.05*nz(1.1,i*3)),sw=aS(pa),fw=cl(sw*2.2,0,1);mx(B['sh'+q],'x',-sw*am+lean*.55-.10+.16*lb*(i?1:-.4));mx(B['sh'+q],'y',-s1*(.10+.42*fw));mx(B['sh'+q],'z',-s1*(.42+.08*fw-.10*lb));mx(B['el'+q],'x',-aE(pa-.03)*(1-.06*lb));mx(B['el'+q],'y',0);mx(B['el'+q],'z',-s1*(.10+.14*fw));mx(B['ha'+q],'x',.12+.26*Math.sin(PI2*(pa-.16)));mx(B['ha'+q],'z',-s1*.10)});
man.g.updateMatrixWorld(true);
['L','R'].forEach((q,i)=>{const u=mm(f+(i?.5:0),1),s1=i?-1:1,k=Math.max(.32,sp),hv=1+.05*nz(.9,i*2),px=fX(u)*k*RUNL,py=.0+fY(u)*(u>DU?hv*(.6+.4*sp):1)+(u>DU?(1-(.6+.4*sp))*.10:0),wd=.072+.018*Math.sin(PI2*(u-.6));const c=Math.cos(ry),n=Math.sin(ry),lx=s1*wd,tg=V3(x+c*lx+n*px,py,z-n*lx+c*px),pole=V3(n+c*s1*.10,.12,c-n*s1*.10);ik3(B['hp'+q],B['kn'+q],B['an'+q],tg,pole,w);const qa=QE(fP(u)*(.7+.3*sp),ry+s1*.09,0),pq=B['kn'+q].getWorldQuaternion(new T.Quaternion()).invert();const lq=pq.multiply(qa),rq=new T.Quaternion().setFromEuler(new T.Euler(aR_(u),0,0)),bl=u<DU?0:sm((u-DU)/.10)*(1-sm((u-.86)/.14));lq.slerp(rq,bl);B['an'+q].quaternion.slerp(lq,w);B['an'+q].updateMatrixWorld(true)});
JG.value.set(0,.024*C(2,.62),-.030-.012*C(2,.55)).multiplyScalar(w*sp);JT.value=t};
const SW=BP,T_R=DROP+.03,RSP=4.2,RUNL=4.2*BP*.33/.76,TSX=K_(14)-.12,rph=t=>(t-T_R)/SW+.52,d0=t=>{const w=Math.max(0,t-T_R);return RSP*(w-.20*(1-Math.exp(-w/.20)))},dst=t=>t<TSX?d0(t):d0(TSX)+RSP*.27*(1-(1-cl((t-TSX)/.54))**2);
const Z0=-.42-dst(40),FLP=K_(22)-.02,TRN=K_(24)-.35;
const trn=trk([[0,0],[HEAD+.5,0],[17.9,.35],[18.6,-.35],[19.3,0],[21.6,.9],[22.4,0],[K_(9),-.5],[K_(10.4),0],[c8+.4,.45],[c8+1.1,-.35],[c8+1.8,0],[K_(26),.35],[K_(27.5),0]],2.2,.7);
const nodH=trk([[0,.42],[HEAD+.12,-.22],[c2-.1,-.12],[c2,.30],[c3,-.10],[19.5,.12],[DROP,-.05],[TSX,.35],[28.15,.55],[28.8,.45],[c8+.9,.0],[c9-.5,.36],[c9,.34],[FLP+.45,-.02],[FLP+1.2,-.10],[cA,.02]],2.6,.6);
const leanH=trk([[0,.03],[HEAD,.0],[c3,.05],[18.9,.22],[19.6,.34],[DROP,.10],[TSX,-.34],[28.0,.26],[28.32,.20],[28.62,-.06],[c8,.03]],2.7,.42);
const crH=trk([[0,.03],[18.7,.15],[19.55,.62],[DROP,.1],[TSX,.78],[28.05,.25],[28.6,.06],[c8,.03]],3.0,.5);
const armL=trk([[0,.3],[TSX,1.5],[28.02,1.6],[28.36,.5],[28.8,.35]],3.0,.42),armR=trk([[0,.15],[19.4,-.5],[TSX,1.9],[28.0,1.5],[28.36,.25],[28.8,.15]],3.4,.4);
const rnW=t=>sm((t-DROP)/.22)*(1-sm((t-TSX-.02)/.20));
const mp=grp();{box(.118,.226,.018,new T.MeshStandardMaterial({color:'#0c0f1e',metalness:.6,roughness:.3}),0,0,0,mp,.008);const l=cyl(.018,.018,.008,new T.MeshStandardMaterial({color:'#39406a',metalness:.8,roughness:.2}),-.03,.082,.012,mp,20);l.rotation.x=PIx/2}
const mc_=ctex(880,1840),mS=new T.Mesh(new T.PlaneGeometry(.106,.212),new T.MeshBasicMaterial({map:mc_.t,transparent:true}));mS.rotation.y=PIx;mS.position.z=-.0105;mp.add(mS);let mSt='';const mine=s=>{if(s!=mSt){mSt=s;drawP(mc_,s)}};const mg2=glow('#5affc0',1,0);
const bz=(t,a)=>{const e=t-a;return e>0&&e<.42?Math.sin(e*150)*(1-e/.42):0};
const BZ=[K_(-16)+.06,K_(-14),K_(-12),K_(-10),K_(-8),K_(-7),K_(-6),K_(-5),K_(-4),K_(-3),K_(-2),K_(-1)],buzz=t=>BZ.reduce((s,a)=>s+bz(t,a),0)+(live(t)&&t<cA+2.6?bz(t,B0+Math.floor(bt(t))*BP)*.7:0);
const manZ=t=>{const k=Math.max(0,t-TRN-.25);return Z0+dst(t)-1.18*(k-.3*(1-Math.exp(-k/.3)))},zAt=(t,p)=>{const D=runD(t,p);return p.z+D-Math.max(0,Math.floor((p.z+D+LL-12)/LL))*LL};
PP.forEach(p=>{p.tw=1e9;if(p.q<.12)return;for(let t=cA+.1;t<36.2;t+=.04){const a=zAt(t,p),m=manZ(t);if(a>m+.35+p.w*1.7&&a<-.45&&a<m+3.2){p.tw=t;break}if(a>-.45&&a<1)break}});
scene=t=>{JG.value.set(0,0,0);man.B.hip.position.x=man.B.hip.rp.x;const e=a=>t-a,h=hit(t),B=man.B;
const DEAD=K_(27),pw=t<DEAD?1:Math.max(0,1-e(DEAD)/.10)+(e(DEAD)>.16&&e(DEAD)<.26?.5:0),st=t>=DEAD+.3?'off':t<K_(-16)+.06?'idle':t>=c8+.02?'last':'sig',red=st=='last';giant(st);const bza=buzz(t);
const C_=red?'#ff5a52':'#4dffb6';PG.rotation.z=.012*bza;PG.position.x=.10*bza;PG.position.y=13+.05*Math.sin(t*1.1);const gl=pw*(t<DROP?.62+.38*Math.abs(bza):.70+.45*h);pm.color.setScalar(st=='off'?.9:.78+.30*gl);hg.material.color.set(C_);hg2.material.color.set(C_);hg.material.opacity=.42*gl;hg2.material.opacity=.34*gl;
const FA=Math.max(0,e(DEAD+.22)),SUNK=sm(e(DEAD+.35)/1.2);PG.rotation.x=.30*FA**2.2;PG.position.y-=9.5*FA*FA+2.5*FA**3;PG.visible=FA<2.4;SUNm.position.set(0,lp(15,20,SUNK),118);SUNm.material.opacity=1;SUNm.visible=SG.visible=t>c8+.1;SG.position.set(0,lp(15,20,SUNK),112);SG.material.opacity=.75*SUNK;SG2.position.copy(SG.position);SG2.material.opacity=.42*SUNK;S.fog.color.set('#3a2a58').lerp(new T.Color('#d98a72'),SUNK*.8);S.fog.near=22;S.fog.far=128;hemi.intensity=.42;hemi.color.set('#8f9cf0');hemi.groundColor.set('#5a2038');S.environmentIntensity=.5+.35*SUNK;hemi.intensity=.42+.35*SUNK;pit.forEach(g=>g.visible=t<DEAD+.3);beam.color.set(C_);beam.intensity=900*gl;stars.visible=true;stars.material.opacity=.5;
// ---- him: position first
const mv=dst(t),out=t>=TRN,wk=Math.max(0,t-TRN-.25),turnK=sm(e(TRN)/.62),wd_=1.18*(wk-.3*(1-Math.exp(-wk/.3))),x=0,z=Z0+mv-wd_,ry=PIx*turnK,wph=wd_/1.18*PIx/.5545*1.0,am=.60*cl(wk/.4);
const hurt=t<HEAD?.10:t<DROP?lp(.10,.45,sm(e(HEAD)/4)):t<TSX?lp(.45,.90,sm(e(DROP)/5)):t<FLP?lp(.90,.55,sm(e(c8)/2)):lp(.55,.03,sm(e(FLP)/2.6));
act(t,x,0,z,ry,{nod:nodH(t),turn:trn(t),lean:leanH(t)+.04*turnK,crouch:Math.max(-.1,crH(t)),lift:Math.max(-.6,armL(t)),liftR:Math.max(-.6,armR(t)),bend:.35,bendR:.40,ph:wph,am,hurt});br.forEach(b=>b.material.opacity=0);
const w=rnW(t);if(w>.01)runner(t,w,x,z,cl((dst(t+.02)-dst(t-.02))/.04/RSP,0,1.1));man.g.updateMatrixWorld(true);
// heels dig in, then he hangs over the edge
if(t>TSX-.05&&t<c8){const k=sm(e(TSX)/.16)*(1-sm(e(28.05)/.45));B.hpL.rotation.x-=.62*k;B.knL.rotation.x+=.18*k;B.anL.rotation.x-=.25*k;B.hpR.rotation.x-=.10*k;B.knR.rotation.x+=.55*k;const f=Math.exp(-Math.max(0,e(28.0))*3.4)*sm(e(27.75)/.2);B.shR.rotation.z+=.7*Math.sin(t*19)*f;B.shL.rotation.z+=.5*Math.sin(t*19+2)*f;man.g.updateMatrixWorld(true)}
// his phone
const fw=V3(Math.sin(ry),0,Math.cos(ry)),sd=V3(Math.cos(ry),0,-Math.sin(ry)),fl_=sm(e(FLP)/.34),low=sm(e(FLP+.55)/.7);
const upK=t<DROP?1:t<TSX?lp(1,.0,sm(e(DROP)/.3))+sm(e(DROP)/.3):1;const fwd=lp(t>=c2&&t<c3?.56:.36,.60,rnW(t)),hy=lp(t>=c2&&t<c3?1.62:1.36,1.47,rnW(t))-(t>HEAD&&t<c2?.10*sm(e(HEAD+.1)/.4):0)-.42*low;const flail=t>TSX&&t<c8?sm(e(TSX)/.15)*(1-sm(e(28.45)/.4)):0;
const hb=B.hip.position.y*1.12-B.hip.rp.y*1.12;const tg=V3(x,hy+hb*.8,z).addScaledVector(fw,fwd-.12*low+leanH(t)*.35).addScaledVector(sd,lp(.13,.26,low));ik(man,'L',tg,V3(sd.x*.7,-1,sd.z*.7),(1-.9*flail)*(1-.85*sm(e(TRN+.2)/.5)));
{const hw=B.haL.getWorldPosition(V3(0,0,0));mp.position.copy(hw).addScaledVector(fw,.045).add(V3(0,.085*(1-low*.55)+(t>=c2&&t<c3?.075:0),0));mp.position.x+=.004*bza;mp.rotation.set(-.30*(1-low)+low*1.15,ry+PIx*fl_,.03*bza+.16*(1-fl_),'YXZ');if(turnK>.3){mp.rotation.set(1.3,ry+PIx,0,'YXZ')}mine(t>FLP+.62?'off':st=='off'?'off':st);const on=t<FLP+.3?1-fl_:0;mg2.position.copy(mp.position).addScaledVector(fw,-.03);mg2.material.color.set(C_);mg2.material.opacity=.22*on*(t>c2&&t<c3||t>c9&&t<cA?.35:1)*(.7+.3*Math.abs(bza));mg2.scale.setScalar(.8);
// light of the screen on his chest
rim.color.set(C_);rim.position.copy(mp.position).addScaledVector(fw,-.02).add(V3(0,.05,0));rim.intensity=1.0*on*(.7+.5*Math.abs(bza));rim.distance=2.2}
// lights
key.color.set('#c9d2ff');key.intensity=1.05;key.position.set(x-7,15,z+7);key.target.position.set(x,0,z);fill.color.set('#ffd9b0');fill.intensity=7;fill.distance=9;shot(t,x,z,e);
if(SUNK>0){key.color.lerp(new T.Color('#ffc890'),SUNK);key.intensity=lp(1.05,2.3,SUNK);key.position.set(x-5,9,z-9)}
// ---- everyone else
{const cnt=ALLP.map(()=>0),a=new T.Matrix4(),b=new T.Matrix4(),q=new T.Matrix4(),go_=t>=DROP;hM.emissive.set(C_);hM.emissiveIntensity=.16*gl*(t<HEAD?1.5:1);phS.material.color.set(C_).multiplyScalar(pw>.5?1.25:.15);
PP.forEach((p,i)=>{const wok=t>p.tw,wt=wok?t-p.tw:0,slow=.55,D=runD(Math.min(t,p.tw),p)+(wok?p.v*.16*(1-Math.exp(-wt/.16)):0),laps=Math.max(0,Math.floor((p.z+D+LL-12)/LL));let zz=p.z+D-laps*LL,X=p.x*(1),Y=0,rx=0,P=0;const dl=t-START-p.d,run=dl>0;
const zm=t<DROP?Z0:z,dz=zz-zm,dx=X-x,need=t>=c8?1.25:.98,s0=dx>=0?1:-1;const wz=Math.exp(-((dz/1.7)**2));X=x+s0*lp(Math.abs(dx),Math.max(Math.abs(dx),need+.25*p.q),wz);
const lat=t>=c7&&t<c8||t>=c8?1:0;
const hN_=hnod(t,p);let hy=0,hp=hN_,RY=(p.w-.5)*.10;
if(wok){const tk=sm((wt-.28)/.5),wk=Math.max(0,wt-.60),d=1.12*(wk-.3*(1-Math.exp(-wk/.3)));zz-=d;RY=PIx*tk*(p.x>0?1:-1);if(d>.02){P=1+NP+Math.floor(mm(d/1.24+p.f,1)*NW)%NW;Y=GY[P]*cl(d/.25)}hp=lp(.30,.02,sm(wt/.7));hy=.55*Math.sin(wt*5)*Math.exp(-wt*1.6)}
else if(run){const cyc_=((dl/(BP*(4.55/p.v))+p.f)%1+1)%1;P=1+Math.floor(cyc_*NP)%NP;Y=GY[P]*cl(dl/.15);rx=.20+.12*Math.exp(-dl*2.4);hp=-.18;const w_=zz/p.v;if(zz>.12){const u=Math.max(0,w_-.10);Y-=6.6*u*u;rx+=1.5*Math.min(1.4,u*u*1.1);X+=(p.q-.5)*2.4*u*u}}
else{rx=.02*Math.sin(t*1.3+p.f*6)+(t>c3?.22*sm(e(18.3)/1.5)*(0.7+.6*p.q):0);hy=(p.q-.5)*.10*Math.sin(t*.8+p.w*6)}
const s=p.s*HB;let hide=t<DROP&&Math.abs(zz-Z0)<.9&&Math.abs(p.x)<.75;if(NEAR&&NEAR(X,zz))hide=true;
a.compose(V3(X,Y,zz),QE(rx,RY,(p.q-.5)*.05),V3(s,s,s));if(hide||Y<-46){Hd.setMatrixAt(i,M0);phB.setMatrixAt(i,M0);phS.setMatrixAt(i,M0);return}
const m=B_[P];if(cnt[P]<m.instanceMatrix.count)m.setMatrixAt(cnt[P]++,a);b.compose(V3(0,1.79,.02),QE(hp,hy,0),V3(1,1,1));Hd.setMatrixAt(i,b.premultiply(a));const bb=bza*.05*(1-.3*p.q);q.compose(HN[P],QE(-.30,PIx*0,.10+bb),V3(1,1,1));q.premultiply(a);if(P>NP)q.copy(M0);phB.setMatrixAt(i,q);b.makeTranslation(0,0,-.0095);phS.setMatrixAt(i,b.premultiply(q))});
B_.forEach((m,k)=>{m.count=cnt[k];m.visible=cnt[k]>0;m.instanceMatrix.needsUpdate=true});[Hd,phB,phS].forEach(m=>m.instanceMatrix.needsUpdate=true)}
pit.forEach((g,i)=>g.material.opacity=(.42+.10*Math.sin(t*2+i*2))*(t>c5?1:.6));pL.intensity=160;
dist_.forEach((d,i)=>{const q=t-TSX,a=PP[i],k=cl((q-a.d)/.9);d.position.set(x+(a.q-.5)*.9,.08+.5*k*a.w,Z0+dst(TSX+.35*a.f)+.2+.5*k);d.scale.setScalar(.25+1.0*k);d.material.opacity=q>a.d&&k<1?.22*(1-k):0});
jolt(t,DROP,.16,7);if(t>DROP&&t<TSX)jolt(t,B0+Math.floor(bt(t))*BP,.03,11);jolt(t,TSX+.02,.16,8);if(t<c1)jolt(t,BZ[0],.10,6);
// ---- cameras
};
let NEAR=null;const hnod=(t,p)=>{const u=t-HEAD-p.d*.35;if(u<0)return .46+.05*p.q;const k=1-Math.exp(-u*9)*Math.cos(u*15);return lp(.46,-.24-.08*p.q,k)};
const L3=(a,b,k)=>a.map((v,i)=>lp(v,b[i],k)),W_=(t,a,b)=>cl((t-a)/(b-a));
const shot=(t,x,z,e)=>{const bob=.016*Math.sin(PI2*t/BP*2);let p,q,f=50;NEAR=null;fill.position.set(x+.8,2.4,z+1.6);
if(t<c1){const k=W_(t,11,c1);p=[1.2-.7*k,lp(4.6,3.7,sm(k)),Z0-13+3.4*k];q=[0,lp(8.2,7.6,k),30];f=56;fill.intensity=0}
else if(t<c2){const k=W_(t,c1,c2);p=[lp(2.6,.95,sm(k)),1.95-.02*k,Z0+2.55-.25*k];q=[lp(.9,-.15,sm(k)),1.86,Z0-1.6];f=42;NEAR=(X,zz)=>zz>Z0+.75&&zz<Z0+4&&X>.2&&X<4;fill.position.set(x+.6,2.5,Z0+2);fill.intensity=5}
else if(t<c3){const k=W_(t,c2,c3);p=[.02+.04*k,1.99-.02*k,Z0+.17+.05*k];q=[.10,1.70-.03*k,Z0+.80];f=lp(56,47,k);NEAR=(X,zz)=>Math.abs(X)<.75&&Math.abs(zz-Z0)<1.1;fill.intensity=2}
else if(t<c4){const k=W_(t,c3,c4);p=[lp(.9,.45,sm(k)),lp(1.55,.95,sm(k)),Z0+lp(4.6,3.2,sm(k))];q=[0,lp(1.72,1.55,k),Z0-.6];f=lp(46,42,k);NEAR=(X,zz)=>zz>Z0+2.0&&zz<Z0+6.5;fill.position.set(.8,1.9,Z0+2.6);fill.intensity=8}
else if(t<c5){const k=W_(t,c4,c5);p=[x+lp(.9,-.5,sm(k)),.80+.25*k+bob,z+lp(3.0,3.9,sm(k*1.6))];q=[x,1.55+bob,z-1.2];f=54;NEAR=(X,zz)=>zz>z+.55&&zz<z+6.5&&Math.abs(X-x)<2.9;fill.position.set(x+.6,1.9,z+2.2);fill.intensity=8}
else if(t<c6){const k=W_(t,c5,c6);p=[x-3.6,1.15+.35*k+bob,z+1.9-1.6*k];q=[x+.15,1.25+bob,z+.35];f=46;NEAR=(X,zz)=>X<x-.4&&zz>z-3&&zz<z+4;fill.position.set(x-2,2.3,z+1);fill.intensity=12;key.position.set(x-7,9,z+6)}
else if(t<c7){const k=W_(t,c6,c7);p=[lp(12.2,11.0,k),lp(3.4,6.4,sm(k)),lp(7.6,10.2,k)];q=[lp(1,.2,k),lp(-.8,-2.0,k),lp(-1.6,-.6,k)];f=56;fill.intensity=0}
else if(t<c8){const k=sm(W_(t,c7,27.5)),k2=sm(W_(t,27.6,28.3)),b=Math.min(0,z);p=[lp(1.5,.62,k2),lp(1.25,1.62,k2),lp(3.6,2.5,k2)+(1-k)*.8];q=[0,lp(1.15,1.62,k2),lp(-3.6,-.6,k)];f=lp(58,50,k2);NEAR=(X,zz)=>zz>z+.25&&X>-1.7&&X<3.2;fill.position.set(1,2.2,2.2);fill.intensity=9;fill.distance=12}
else if(t<c9){const k=W_(t,c8,c9);p=[1.35-.35*k,2.25+.25*k,z-3.6-.5*k];q=[-.05,3.1+.7*k,z+8];f=60;NEAR=(X,zz)=>zz<z-1.2&&zz>z-5.5&&Math.abs(X)<2.5;fill.position.set(1.3,2.6,z-2.2);fill.intensity=6}
else if(t<cA){const k=W_(t,c9,cA),k2=sm(e(FLP+.35)/.6);p=[-.62+.06*k,1.98-.04*k+.05*k2,z+1.30+.25*k2];q=[.06,lp(1.50,1.72,k2),z+.12];f=lp(40,42,k);NEAR=(X,zz)=>zz>z+.2&&zz<z+4&&Math.abs(X)<2.2;fill.position.set(-.9,2.3,z+1.6);fill.intensity=9}
else{const k=W_(t,cA,37.12);p=[lp(.35,.0,k),lp(1.72,1.95,k),z-lp(2.9,3.3,sm(k))];q=[0,lp(1.85,2.6,sm(k)),z+3];f=lp(50,54,k);NEAR=(X,zz)=>zz<z-1.5&&zz>z-4.6&&Math.abs(X)<1.9;fill.position.set(.7,2.3,z-1.9);fill.intensity=10}
look(p,q,f)};
}
