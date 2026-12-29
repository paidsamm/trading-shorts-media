const RC=6,NP=62,hf=(x,z)=>{const d=Math.hypot(x,z);return .12*hN(x*.9,z*1.1)*sm((Math.abs(d-RC)-1.1)/2)*.8+.02*Math.sin(x*1.7)*Math.sin(z*2)+sm((d-13)/16)*(1.2+.9*hN(x*.6,z*.5))};
terr(hf,-40,40,-40,26,340,280);
{const L=[],r=rnd(51);for(let i=0;i<150&&L.length<74;i++){const a=r()*PI2,d=9.6+r()*19,x=Math.cos(a)*d,z=Math.sin(a)*d;if(z>14||(z>7&&Math.abs(x)<9)||(x>3&&x<15&&z<-8))continue;L.push([x,z,.95+r()*1.35])}L.push([-.6,.4,1.35],[1.9,-1.6,.8]);forest(L,hf)}
const CBX=9.4,CBZ=-15.5;cabin(CBX,hf(CBX,CBZ+1)-.05,CBZ);const smk=[...Array(6)].map(()=>glow('#aab4e0',1.4,0));
// footprints: 0..NP-1 is the lap that was already there
const LP=[[0,1.0],[4.35,1.17],[4.36,1.42],[6.4,1.50],[6.41,2.03],[8.7,2.12],[8.71,4.60],[10.5,4.68],[10.51,5.30],[12.9,5.40],[12.91,6.02],[14.9,6.16],[14.91,6.95],[17.2,7.03],[17.21,7.45],[22.0,7.62],[60,7.62]],lapv=t=>walk(t,LP);
const rj=rnd(19),J8=[...Array(9)].map((_,i)=>i?(rj()-.5)*1.15:0),fp=new T.InstancedMesh((()=>{const a=new T.Shape();a.ellipse(0,.045,.062,.095,0,PI2);const b=new T.Shape();b.ellipse(0,-.105,.046,.042,0,PI2);return new T.ShapeGeometry([a,b],10)})(),new T.MeshBasicMaterial({color:'#3c4c92',transparent:true,opacity:.55,depthWrite:false}),NP*9+20);fp.frustumCulled=false;S.add(fp);
const rad=n=>{const L=Math.floor(n),u=n-L,a=J8[Math.min(8,L)],b=J8[Math.min(8,L+1)];return RC+lp(a,b,sm((u-.85)/.15))+.10*Math.sin(n*PI2*3+L*2)},ang=n=>-n*PI2+2.2,at_=n=>{const r=rad(n),a=ang(n);return[Math.cos(a)*r,Math.sin(a)*r]};
const drop=dropper([[8.9,...(p=>[p[0],hf(...p),p[1]])(at_(4.62)),6,0],[13.0,...(p=>[p[0],hf(...p),p[1]])(at_(6.05)),8,0],[15.2,...(p=>[p[0],hf(...p),p[1]])(at_(6.97)),10,0]]);
TX=[[-.9,2.2,'He was lost.|He found [footprints.]'],[2.5,4.2,'Someone knew|the [way out.]'],[4.5,6.2,'So he [followed.]'],[6.6,8.5,'Then there were|[two sets.]'],[8.8,10.3,'Then [five.]'],[10.6,12.7,'That many people|can’t be [wrong.]'],[13.0,14.8,'So he went [faster.]'],[15.1,17.0,'Still no [road.]'],[17.4,19.4,'It was a [circle.]'],[19.7,21.8,'Every print|was [his.]'],[22.2,24.5,'New eval. Same path.|[Same ending.]'],[24.8,26.6,'So he [stopped.]'],[27.0,29.1,'And stepped where|he [never had.]'],[29.4,31.5,'Look at your last|[three blown accounts.]'],[31.8,33.9,'Same time of day?|[Same mistake?]'],[34.2,36.6,'Send this to the one|[going in circles.]']];OF=36.8;
scene=t=>{const e=a=>t-a,dn=sm((t-29)/6);night(dn,16,80);const n=lapv(t),P=at_(n),P2=at_(n+.004),fast=t>12.9&&t<14.9;let x=P[0],z=P[1],ry=Math.atan2(P2[0]-x,P2[1]-z),st=t>17.2&&t<22?1:t<17.2?1:0;const v=t<22?2*PIx*RC*Math.abs(lapv(t+.05)-lapv(t-.05))/.1:0;let s=n*2*PIx*RC,am=cl(Math.min(v,3)/1.35);
const hurt=t<6.4?.12:t<17?lp(.16,.95,cl((t-6.4)/9)):lp(.95,.15,sm((t-24.6)/8));let o={nod:.42*(t<17.2?1:0)-.1*e01(t,2.5,4),lean:.05+(fast?.16:0)};
if(t>22){const q=at_(7.62);const go=sm(e(26.9)/.9),W_=cl(e(26.9)/6.5),tx=CBX-3.2,tz=CBZ+6.4,ta=Math.atan2(tx-q[0],tz-q[1]);let d=ta-ry;d=Math.atan2(Math.sin(d),Math.cos(d));ry+=d*sm(e(25.6)/1.1);x=lp(q[0],tx,W_*.62);z=lp(q[1],tz,W_*.62);const D=Math.hypot(tx-q[0],tz-q[1])*.62;s=W_*D;am=t>26.9&&W_<1?.75*go:0;o={nod:.5*e01(t,22.2,25.2),turn:-.5*e01(t,24.9,25.7),lean:0}}
const y=hf(x,z);act(t,x,y,z,ry,{ph:s*PIx/.66,am,...o,hurt,lift:.42,bend:.55});
if((t>2.35&&t<4.35)||(t>6.4&&t<8.7)||t>24.7)lg.visible=lg2.visible=false;else lg.visible=lg2.visible=true;
// prints
let k=0;const tot=n*NP;for(let L=0;L<8;L++)for(let i=0;i<NP;i++){const g=L*NP+i,q=g/NP,on=g<tot-.6;const[a,b]=at_(q),r=ang(q),sd=(i%2?.13:-.13);O3.position.set(a+Math.cos(r)*sd,0,b+Math.sin(r)*sd);O3.position.y=hf(O3.position.x,O3.position.z)+.014+.0006*L;{const c=at_(q+.004);O3.rotation.set(-PIx/2,0,Math.atan2(c[0]-a,c[1]-b)+PIx)}O3.scale.setScalar(on?1.3:1e-4);O3.updateMatrix();fp.setMatrixAt(k++,O3.matrix)}
{const q=at_(7.62),tx=CBX-3.2,tz=CBZ+6.4,D=Math.hypot(tx-q[0],tz-q[1]),nx=-(tz-q[1])/D,nz=(tx-q[0])/D;for(let i=0;i<20;i++){const u=(i+.4)*.62,on=t>26.9&&u<s-.2,sd=i%2?.13:-.13,X=lp(q[0],tx,u/D)+nx*sd,Z=lp(q[1],tz,u/D)+nz*sd;O3.position.set(X,hf(X,Z)+.016,Z);O3.rotation.set(-PIx/2,0,Math.atan2(tx-q[0],tz-q[1])+PIx);O3.scale.setScalar(on?1.3:1e-4);O3.updateMatrix();fp.setMatrixAt(k++,O3.matrix)}}fp.instanceMatrix.needsUpdate=true;
smk.forEach((m,i)=>{const q=(t*.18+i/6)%1;m.position.set(CBX-1.2+q*1.6,hf(CBX,CBZ+1)+5+q*4,CBZ-.5);m.scale.setScalar(.8+2.4*q);m.material.opacity=.16*(1-q)*cl(q*6)});
drop(t);flakes(t,x,0,z,.7);sun(x,0,z,dn,7,17,9);moon.position.set(-14,44,-125);mg.position.set(-14,44,-124);
const F=[Math.sin(ry),Math.cos(ry)],R_=[F[1],-F[0]],C=(f,r,h,lf,lr,lh,fv)=>look([x+F[0]*f+R_[0]*r,y+h,z+F[1]*f+R_[1]*r],[x+F[0]*lf+R_[0]*lr,y+lh,z+F[1]*lf+R_[1]*lr],fv);
if(t<2.35)C(2.9,-1.0,.5,-.2,0,1.42,56);
else if(t<4.35)C(-2.7,-.8,2.1,2.0,.2,1.15,54);
else if(t<6.4)C(3.4,-2.4,1.25,0,0,1.05,48);
else if(t<8.7)C(-2.0,-.5,2.6,1.5,0,.5,54);
else if(t<10.5)C(3.1,-1.7,.6,.1,0,1.4,54);
else if(t<12.9)C(1.75,-.8,1.75,0,0,1.62,46);
else if(t<14.9)C(4.0,-1.7,1.1,-.3,0,1.05,50);
else if(t<17.2)C(2.0,-1.3,2.3,0,0,1.1,52);
else if(t<22.05){const k=sm(e(17.2)/3.6);look([.4,lp(9.5,16.5,k),lp(10.5,12.5,k)],[0,0,lp(1.2,-.2,k)],64)}
else if(t<24.7)C(2.1,-.8,1.6,0,0,1.85,48);
else if(t<26.8)C(-2.6,-1.0,2.2,1.5,.2,1.2,52);
else if(t<29.2)look([x-1.8,y+.75,z+4.0],[x+.7,y+1.5,z-.6],54);
else if(t<34)look([x-2.6,y+2.1,z+4.2],[x+1.6,y+1.35,z-3],50);
else{const k=sm(e(34)/3);look([x-3.0+.3*k,y+2.0,z+5.4-.5*k],[x+1.6,y+1.9,z-3],50)}}
}
