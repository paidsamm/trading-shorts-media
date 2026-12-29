// frozen wall in the xy plane, three ledges
const LY=[2.6,6.0,9.4],TOP=14.2,hf=(x,z)=>.14*hN(x*1.2,z*1.2)*sm((z-.8)/2)+sm((z-9)/9)*1.2-.3*sm((-z)/1);
terr(hf,-26,26,-1,26,220,120);{const L=[],r=rnd(61);for(let i=0;i<10;i++)L.push([(r()>.5?1:-1)*(7+r()*14),2+r()*3,.9+r()]);forest(L,hf)}
const wl=(()=>{const g=new T.PlaneGeometry(46,34,230,200),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i)+13;let z=-.55+.35*Math.sin(x*.9+Math.sin(y*.4))+.22*Math.sin(y*1.1+x*.5)+.14*Math.sin(x*3.1+y*.7)+.09*Math.sin(y*3.3-x*1.7);z*=.35+.65*sm((Math.abs(x)-1.2)/2.5);if(y>TOP)z-=(y-TOP)*2.6;p.setXYZ(i,x,y>TOP?TOP+(y-TOP)*.12:y,z-.12)}g.computeVertexNormals();{const u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)*.16,(p.getY(i)-p.getZ(i))*.16)}const m=new T.Mesh(g,pbr('ice',1,1,{phys:1,color:'#a9c8f2',ns:.9,clearcoat:.7,clearcoatRoughness:.2,roughness:.55,envMapIntensity:1.1}));m.receiveShadow=true;S.add(m);return m})();
{const r=rnd(14),L=[];for(let i=0;i<90;i++){const x=(r()-.5)*24,h=.5+r()*2.2,y=LY[i%3]+r()*2.6-1;if(Math.abs(x)<1.7)continue;L.push([[x,y,-.05-.2*r()],[PIx,0,0],[.6+r()*.8,h,.6+r()*.8]])}inst(new T.ConeGeometry(.12,1,8),new T.MeshPhysicalMaterial({color:'#cfe2ff',roughness:.12,transparent:true,opacity:.85,envMapIntensity:1.4}),L)}
const snC=pbr('snow',1.2,.5,{ns:.9});
const LX=.95,led=LY.map((y,i)=>{const g=grp();g.position.set(LX,y,0);box(2.3,.3,.95,snC,0,-.17,.12,g,.13);box(2.1,.35,.8,pbr('ice',1,1,{color:'#8fb2e6'}),0,-.42,.05,g,.12);cyl(.035,.035,.18,pbr('metal',1,1,{metalness:.9}),-.25,.95,-.12,g,10).rotation.x=PIx/2;const t=new T.Mesh(new T.TorusGeometry(.10,.018,8,24),new T.MeshStandardMaterial({color:'#ffb347',emissive:'#ff8a2a',emissiveIntensity:.9,metalness:.6,roughness:.3}));t.position.set(-.25,.88,-.02);g.add(t);const l=new T.PointLight('#ff9f42',7,5,1.6);l.position.set(.55,.55,.5);g.add(l);const b=box(.12,.17,.12,new T.MeshBasicMaterial({color:new T.Color('#ffb85a').multiplyScalar(1.7),fog:false}),.6,.1,.3,g,.02);b.castShadow=false;g.gl=glow('#ff9d3a',1.2,.7);g.gl.position.set(LX+.6,y+.1,.35);return g});
const ropeM=pbr('cloth',1,12,{color:'#ffb060',emissive:'#a8560f',emissiveIntensity:.5}),rp=new T.Mesh(new T.CylinderGeometry(.018,.018,1,6),ropeM);S.add(rp);
const ax=[0,1].map(()=>{const g=grp();cyl(.014,.014,.5,pbr('wood',1,1,{color:'#d0a088'}),0,-.2,0,g,8);box(.26,.035,.025,pbr('metal',1,1,{metalness:.9,color:'#c8d0e0'}),0,.05,-.05,g,.008).rotation.y=PIx/2;return g});
const NC=120,cq=rnd(71),CQ=[...Array(NC)].map(()=>[cq(),cq(),cq(),cq()]),chp=new T.InstancedMesh(new T.IcosahedronGeometry(.07,0),new T.MeshPhysicalMaterial({color:'#d8e8ff',roughness:.15,emissive:'#5f86d8',emissiveIntensity:.25}),NC);chp.frustumCulled=false;S.add(chp);
const YK=[[0,10.6],[2.35,11.0],[4.65,11.0],[6.9,12.2],[7.05,12.2]],F1=7.05,F2=23.7,YB=.1,yc=t=>t<F1?walk(t,YK):0;
const fall1=t=>{const u=(t-F1)*.42;return 12.2-4.9*u*u*1.25-1.0*u};let tl1=0;for(let u=F1;u<14;u+=.01)if(fall1(u)<YB){tl1=u;break}
const Y2=[[16.8,.1],[19.1,2.6],[19.11,2.62],[21.4,2.62],[21.41,3.4],[22.6,6.02],[23.0,6.02],[23.01,6.3],[23.7,7.6]];
const drop=dropper([[F1+.05,0,12,.2,8,-5],[F1+1.4,0,9.2,.3,8,-5],[F1+2.3,0,6,.3,8,-5],[tl1,.1,.1,.7,16,.02]]);
TX=[[-.9,2.15,'He was [three ledges] up.'],[2.4,4.5,'He could have|[clipped in.]'],[4.75,6.8,'But the top was|[so close.]'],[7.05,8.6,'Then the ice [let go.]'],[8.8,10.9,'He fell past|[all three.]'],[11.6,14.0,'Up all day.|Home with [nothing.]'],[14.3,16.6,'He didn’t miss the climb.|He never [banked it.]'],[17.0,18.8,'So he went again.'],[19.2,21.2,'First ledge.|[Clip.]'],[21.5,23.4,'Second ledge.|[Clip.]'],[23.7,25.3,'The ice let go. [Again.]'],[25.6,27.6,'This time he fell|[five feet.]'],[27.9,30.2,'Take some.|[Protect the rest.]'],[30.5,33.2,'Send this to the friend who’s|[always up, never paid.]']];OF=33.5;
const HUDM=(g,t)=>{LY.forEach((y,i)=>{const[a,b]=proj(LX+.35+(t>27.7&&i==1?.0:0),y+(t>27.7&&i==1?2.75:1.25),.1);if(b>520&&b<1750&&a>-100&&a<1200){const got=t>17&&(i==0&&t>19.6||i==1&&t>21.9);lab(g,Math.min(930,Math.max(140,a)),b,(got?'BANKED ':'')+'+$'+(i+1)*100,got?'#5dffb0':t>F1&&t<14?'#ff5a6e':'#ffd9a8',52)}})};
scene=t=>{const dn=sm((t-17)/10);night(dn,20,90);const e=a=>t-a;LB=g=>HUDM(g,t);let x=0,y,z=.42,ry=PIx,mo={},hurt=t<7?lp(.14,.5,t/7):t<17?.93:lp(.9,.1,sm(e(17)/9)),rope=null,axv=0;
const cM=p=>({lift:2.45+.42*Math.sin(p),liftR:2.45-.42*Math.sin(p),bend:.35-.3*Math.sin(p),bendR:.35+.3*Math.sin(p),ph:p,am:.85,nod:-.5,crouch:.3});
if(t<F1){y=yc(t);const mvg=t<2.35||t>4.65;mo=cM(mvg?t*3.6:2.35*3.6);if(!mvg){mo.turn=-.9*e01(t,2.6,3.9,.3,.3);mo.nod=.2}x=.0;axv=1}
else if(t<tl1){y=fall1(t);const u=e(F1);mo={lift:2.6+.5*Math.sin(t*9),liftR:2.4-.6*Math.sin(t*8),bal:1.1,ph:t*8,am:1,pitch:-.35*u,lean:-.2};z=.42+.25*u;ry=PIx+.3*u}
else if(t<16.8){y=YB-.12;x=.1;z=1.0;const sit=sm(e(12.4)/1.0);mo=t<12.4?{pitch:1.45,lift:1.9,liftR:1.7,bal:.9,crouch:.15}:{pitch:lp(1.45,0,sit),crouch:1.5,lean:.45,nod:.7,lift:.3,liftR:.3,bend:.3,bendR:.3};if(t<12.4)y=YB+.14;else y=lp(YB+.14,-.22,sit);z=lp(.35,1.0,sit);ry=lp(.25,.25,sit)}
else if(t<F2){let i=0;while(i<Y2.length-2&&t>=Y2[i+1][0])i++;const a=Y2[i],b=Y2[i+1];y=lp(a[1],b[1],cl((t-a[0])/(b[0]-a[0])));const st=t>19.1&&t<21.41||t>22.6&&t<23.0;if(st&&t<21.4){x=.62;z=.22;y=2.62-.03;ry=PIx-.35;const k=e01(t,19.4,20.6,.25,.3);mo={lift:1.3*k,bend:.2,nod:.1,liftR:.2}}else{mo=cM(t*4.2);axv=1;if(st){mo.lift=1.7;mo.nod=0}}rope=t>22.7?1:t>19.7?0:null}
else if(t<27.7){const u=e(F2),yb=7.6-4.9*u*u*1.1,hy=4.75;let q=yb<hy?1:0;y=q?hy+.16*Math.exp(-(u-.75)*2)*Math.sin(u*9):yb;x=.12*Math.sin(t*2.1)*(q?1:0);z=.55;mo={lift:2.7,liftR:q?.6:2.6,bal:.35,ph:t*5,am:q?.3:1,nod:-.4,roll:.08*Math.sin(t*2.1)};ry=PIx+.55;rope=1}
else{y=6.0;x=1.15;z=.36;ry=.18;mo={crouch:1.5,lean:.15,nod:-.05,lift:.45,liftR:.45,bend:.3,bendR:.3};y=5.72;rope=1}
act(t,x,y,z,ry,{...mo,hurt});
rp.visible=rope!=null;if(rp.visible){const a=new T.Vector3(LX-.25,LY[rope]+.80,0),b=new T.Vector3(x,y+.98,z-.05),d=b.clone().sub(a);rp.position.copy(a).addScaledVector(d,.5);rp.scale.set(1,Math.max(.01,d.length()),1);rp.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
man.g.updateMatrixWorld(true);ax.forEach((a,i)=>{a.visible=!!axv;if(axv){man.B[i?'haR':'haL'].getWorldPosition(wv);a.position.set(wv.x,wv.y+.08,wv.z-.10);a.rotation.set(-.25,0,0)}});
led.forEach((l,i)=>{const cl2_=l.children;l.gl.material.opacity=.55+.1*Math.sin(t*9+i)});
CQ.forEach((q,i)=>{const E=[[F1-.35,12.6],[F1,12.9],[F1+1.6,8.9],[F2-.1,8.3],[F2,8.6],[1.2,12]][i%6],u=t-E[0]-q[3]*.25;if(u<0||u>2.6){O3.scale.setScalar(1e-4);O3.position.set(0,-99,0)}else{O3.position.set((q[0]-.5)*1.4+(q[0]-.5)*1.2*u,E[1]+q[1]*.7+.4*u-4.9*u*u*.7,.3+(q[2]+.2)*1.1*u);O3.rotation.set(t*6*q[1],i,t*5);O3.scale.setScalar(.5+1.6*q[2]*q[3])}O3.updateMatrix();chp.setMatrixAt(i,O3.matrix)});chp.instanceMatrix.needsUpdate=true;
jolt(t,1.2,.12);jolt(t,F1-.3,.2);jolt(t,F1,.4,4);jolt(t,tl1,.8,5);jolt(t,F2,.3,6);jolt(t,F2+.76,.35,8);drop(t);flakes(t,x,y-1,z+2,.6);sun(x,y,0,dn,7,13,12);
if(t<2.35)look([1.6-.1*t,y-.9,5.6],[.35,y+1.05,0],50);
else if(t<4.65)look([-1.5,y+.1,5.0],[.5,y-.1,0],50);
else if(t<F1)look([.9,y-2.4,2.9],[.05,y+2.2,-.1],56);
else if(t<8.75)look([1.5,y+.4,5.8],[.3,y+.95,0],52);
else if(t<tl1+.02){look([2.4,6.4,17],[.3,5.6,0],50)}
else if(t<14.1)look([1.5,1.15,5.6],[.2,.75,.7],48);
else if(t<16.8)look([-.9,.95,4.6-.1*e(14.1)],[.15,.72,.8],46);
else if(t<19.1)look([1.7,y+1.7,6.4],[.3,y+1.25,0],50);
else if(t<21.41)look([-.7,y+1.35,4.0],[.7,y+1.05,0],48);
else if(t<F2)look([1.9,y+.9,6.2],[.4,y+1.2,0],50);
else if(t<25.45)look([2.3,6.2,8.2],[.35,6.0,0],50);
else if(t<27.7)look([-1.3,5.4,5.4],[.35,5.75,0],50);
else{const k=sm(e(27.7)/5);look([.2-.6*k,6.9+.2*k,5.2+2.2*k],[.95,6.75,0],48)}}
}
