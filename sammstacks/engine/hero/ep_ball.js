const FAR=S.children.filter(c=>c.position.z<-50).map(c=>[c,c.position.x,c.position.y]);
const SL=.27,hf=(x,z)=>-SL*x+.10*hN(x*.9,z*1.1)*sm((Math.abs(z)-1.4)/3)+.03*Math.sin(x*1.7)*Math.sin(z*2)+sm((Math.abs(z)-6)/14)*(1.6+.9*hN(x*.6,z*.5));
terr(hf,-26,74,-34,14,420,240);
{const L=[],r=rnd(41);for(let i=0;i<84;i++)L.push([-24+r()*96,-7-r()*20,1.0+r()*1.5]);forest(L,hf)}
const bg=new T.IcosahedronGeometry(1,24);{const p=bg.attributes.position;for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i),k=1+.045*Math.sin(v.x*5+v.y*4)+.035*Math.sin(v.y*9-v.z*7)+.02*Math.sin(v.z*17+v.x*13);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}bg.computeVertexNormals()}
const BM=new T.Mesh(bg,pbr('snow',4,2.4,{ns:1.7,color:'#e6ecff'}));BM.castShadow=BM.receiveShadow=true;S.add(BM);
const twig=[...Array(9)].map((_,i)=>{const r=rnd(i+60),a=r()*6.28,b=r()*3-1.5,m=cyl(.012,.02,.42,pbr('wood',1,1,{color:'#8b6a5a'}),0,0,0,BM,6);const v=new T.Vector3(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b));m.position.copy(v).multiplyScalar(1.02);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.clone().add(new T.Vector3(.3,.2,.4)).normalize());return m});
const puff=[...Array(12)].map(()=>glow('#dfe8ff',1,0));
const NC=120,cq=rnd(88),CQ=[...Array(NC)].map(()=>[cq(),cq(),cq(),cq()]),chp=new T.InstancedMesh(new T.DodecahedronGeometry(1,1),pbr('snow',.6,.6,{ns:1.3,color:'#eef2ff'}),NC);chp.castShadow=chp.receiveShadow=true;chp.frustumCulled=false;S.add(chp);
const drop=dropper([[10.9,11.6,hf(11.6,0),0,6,hf(12,0)],[13.4,15.8,hf(15.8,0),0,8,hf(16,0)],[17.4,28,hf(28,0),0,8,hf(28,0)],[20.05,36.6,hf(36.6,0),0,18,hf(37,0)]]);
const BX=[[0,28.4],[2.3,36.6],[2.31,.55],[4.4,.55],[6.7,1.0],[9,4.6],[10.7,8.6],[13.1,11.9],[15.1,14.6],[15.11,16.6],[20.05,35.4],[20.06,35.4],[25.4,35.4],[25.41,-.6],[28.35,.52],[60,.52]];
const RR=[[0,2.0],[2.3,2.2],[2.31,.11],[6.7,.13],[9,.34],[10.7,.7],[13.1,1.25],[15.1,1.7],[20.05,2.7],[25.4,2.7],[25.41,.11],[60,.13]];
const MX=[[0,32.2],[2.3,39.6],[2.31,0],[9,0],[10.7,8.9],[10.71,9.75],[13.1,13.55],[15.1,16.75],[15.11,20.3],[20.05,37.2],[20.06,37.2],[23.1,37.2],[23.11,31.4],[25.4,29.3],[25.41,-.42],[27.75,-.42],[28.45,.12],[60,.12]];
TX=[[-.9,2.2,'It started as|a [$20 loss.]'],[2.5,4.2,'One [small snowball.]'],[4.4,6.6,'He could’ve stopped it|with [one foot.]'],[6.8,8.8,'He said|[“it’ll come back.”]'],[9.0,10.6,'It didn’t.'],[10.9,13.0,'So he tried to|[hold it.]'],[13.2,15.0,'It was [bigger]|than him now.'],[15.3,17.0,'So he [ran.]'],[17.3,19.8,'The whole account|[behind him.]'],[20.9,23.0,'All of it.|Over [$20.]'],[23.3,25.3,'He climbed back up.'],[25.6,27.6,'Another one [started.]'],[28.5,30.5,'This time he|[stopped it small.]'],[30.8,32.4,'[-$20.] Done.'],[32.6,34.7,'A small loss is|the [cheap one.]'],[34.9,37.4,'Send this to the friend who|[lets it roll.]']];OF=37.6;
const DL=[[6.8,'-$20'],[8,'-$80'],[9.4,'-$250'],[11,'-$600'],[13.1,'-$1,100'],[15.1,'-$1,600'],[17.3,'-$2,000']];
scene=t=>{const e=a=>t-a,dn=sm((t-26.5)/6);night(dn,20,100);let x=walk(t,MX),v=spd(t,MX),bx=walk(t,BX),R=walk(t,RR);if([2.3,10.7,15.1,20.05,23.1,25.4].some(q=>Math.abs(t-q)<.06))v=Math.min(v,3.2);
const z=0,run_=cl((v-1.4)/1.4),gone=t>20.02&&t<25.4,hold=t>10.7&&t<15.1;let y=hf(x,z),ry=PIx/2,o={ph:x*PIx/(run_>.5?1.15:.68),am:cl(v/1.1),lean:.18*run_,bal:.25*run_};
const hurt=t<2.3?.6:t<9?.1:t<20?lp(.14,.97,cl((t-9)/11)):lp(.97,.14,sm((t-24)/8));
if(t<2.3||(t>15.1&&t<20.05)){o.turn=-.95*(t<2.3?e01(t,.5,1.6):e01(t,16.2,17.4)+e01(t,18.4,19.2));o.lift=.3;o.liftR=.3;o.lean=.08}
else if(t<9){o={nod:.55*e01(t,2.5,6.3)+.12*e01(t,6.8,9),turn:0,tilt:.12*e01(t,4.6,6.4),lift:.5*e01(t,6.8,8.8),bend:.9*e01(t,6.8,8.8),bal:.2*e01(t,6.8,8.8)}}
else if(hold){ry=-PIx/2;const s=Math.sin(t*23)*.02;o={ph:-x*PIx/.6,am:.55,lean:-.02+.16*(1-sm(e(13.1)/.5))+s,lift:1.5,liftR:1.45,bend:.35,bendR:.35,crouch:.55,nod:-.45*sm(e(12.8)/.6)};y-=.02}
else if(t<23.1&&t>20.02){ry=.55;o={crouch:.9,nod:.55-.25*sm(e(21.8)/1),lift:.35,liftR:.35,bend:.5,bendR:.5,bal:.25,lean:.12};y-=.34}
else if(t<25.4&&t>23){ry=-PIx/2;o={ph:x*PIx/.6,am:.75,lean:.34,crouch:.18,nod:.2}}
else if(t>=25.4){const st=sm(e(27.75)/.7);ry=PIx/2-.95*sm(e(30.6)/.9);o={ph:PIx/2+ (1-st)*0,am:.85*Math.sin(PIx*cl(e(27.75)/.7))*.6+.42*st*(1-sm(e(30.4)/.8)),nod:.55*e01(t,25.6,30.2),lift:.15,bend:.2}}
act(t,x,y,z,ry,{...o,hurt});
const by=hf(bx,0);BM.visible=!(t>20.08&&t<25.4);const sq=t>28.3?1-.5*sm(e(28.35)/.12):1;BM.scale.set(R*(1+.35*(1-sq)),R*sq,R*(1+.35*(1-sq)));BM.position.set(bx,by+R*.93*sq,t<25.4?0:.10);const roll=[[0,28.4],[2.31,.55]].length?bx/Math.max(.3,R)*1.05:0;BM.rotation.set(0,0,t>28.3?0:-roll-(t>6.7&&t<20?t*.6:0));twig.forEach(m=>m.visible=R>.9);
puff.forEach((p,i)=>{const q=(t*1.7+i*.083*1.0)%1,k=R>.6&&BM.visible?1:0;p.position.set(bx+R*.55-(q*1.2)*R+.3*Math.sin(i*5),by+.12+q*.8*R*.6,(i%2?1:-1)*R*(.35+.5*((i*.37)%1)));p.scale.setScalar(R*(.7+1.3*q));p.material.opacity=k*.20*(1-q)});
CQ.forEach((q,i)=>{const u=t-20.05;if(u<0||t>25.4){if(R>.6&&BM.visible){const c=(t*1.1+q[0])%1,X=bx-R*.6-c*1.8*R;O3.position.set(X,hf(X,0)+.05+(1.4*R*q[1])*4*c*(1-c)*.5,(q[2]-.5)*2.2*R);O3.scale.setScalar(i<60?.03+.05*q[3]*R:1e-4)}else{O3.scale.setScalar(1e-4);O3.position.set(0,-99,0)}}else{const a=q[0]*PI2,s=.10+.42*q[3]*q[3],d=(1+3.4*q[1]),k=1-Math.exp(-u*3.5),X=36.6+Math.cos(a)*d*k+1.2*k,Z=Math.sin(a)*d*k*.95-.5,g=hf(X,Z);const nearCam=Z>1.5?.35:1;O3.position.set(X,Math.max(g+s*.35,g+1.4+4*q[2]*u-6*u*u),Z);O3.scale.setScalar(s*nearCam)}O3.rotation.set(q[0]*6+(t<20.9||t>25?t*3:62.7),q[1]*6,q[2]*6);O3.updateMatrix();chp.setMatrixAt(i,O3.matrix)});chp.instanceMatrix.needsUpdate=true;
if(R>.5&&BM.visible)jolt(t,Math.floor(t*7)/7,.02*R+.015,14);jolt(t,20.03,.7,5);jolt(t,28.4,.12,10);drop(t);flakes(t,x,y,0,.8);sun(x,y,0,dn,7,17,11);
moon.position.set(x+13,43+y,-125);mg.position.set(x+13,43+y,-124);stars.position.set(x,y,0);FAR.forEach(([c,a,b])=>{if(c!==moon&&c!==mg&&c!==stars)c.position.set(a+x,b+y,c.position.z)});
const wh=t>19.98&&t<20.95?(t<20.06?cl((t-19.98)/.06):1-sm((t-20.2)/.7)):0;
LB=g=>{if(wh>0){g.fillStyle=`rgba(232,238,255,${wh})`;g.fillRect(0,0,W,H)}let D=null;if(t>=6.8&&t<20)DL.forEach(q=>{if(t>=q[0])D=q});if(t>.2&&t<2.2)D=[.2,'-$2,000'];if(t>=30.6&&t<32.4)D=[30.6,'-$20'];if(D&&t<30){const[a,b]=proj(bx,by+R*2.15+.12,0),k=1+.35*Math.exp(-(t-D[0])*7);lab(g,cl(a/1080)*1080<150?150:Math.min(930,a),Math.max(690,Math.min(1500,b)),D[1],'#ff5a6e',72*k)}};
if(t<2.35)look([x+3.7,y+.95,2.9],[x-1.35,y+1.75,0],56);
else if(t<4.35)look([1.75,.42,2.35],[.28,.86,0],52);
else if(t<6.7)look([1.7,.95,3.4],[.32,1.12,0],50);
else if(t<9)look([bx+1.3,by+1.3,4.9+.35*(bx-1)],[bx*.62,by+1.55,0],54);
else if(t<10.7)look([bx+2.3,by+1.0,4.3],[lp(x,bx,.45),by+.85,0],52);
else if(t<13.1)look([bx+1.5,by+1.25,5.2],[bx+.75,by+1.15,0],50);
else if(t<15.1)look([x+2.6,y+.55,3.1],[bx+.3,by+1.75,0],56);
else if(t<17.2)look([x+4.6,y+1.5,4.6],[x-1.5,y+1.6,0],52);
else if(t<20.95)look([x-1.0,y+2.6,12.6],[x-2.0,y+1.75,0],46);
else if(t<23.1)look([x+1.0-.1*e(21),y+1.0,3.9],[x+.05,y+1.3,0],50);
else if(t<25.4)look([x+2.4,y+.7,3.6],[x-.5,y+1.35,0],50);
else if(t<30.6)look(t<27.6?[1.9,.75,3.5]:[1.7,.62,3.0],t<27.6?[-.1,1.3,0]:[.2,1.1,0],50);
else{const k=sm(e(30.6)/4.5);look([1.9-.3*k,1.35,4.7-.6*k],[.12,1.5,0],48)}}
}
