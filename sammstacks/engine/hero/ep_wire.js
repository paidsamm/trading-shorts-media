// @suits
indoor();stars.visible=moon.visible=true;
const WT=(sd,lit,cw=12,ch=24)=>{const c=ctex(512,1024),g=c.g,r=rnd(sd);g.fillStyle='#0c1024';g.fillRect(0,0,512,1024);const w=512/cw,h=1024/ch;for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){g.fillStyle=r()<lit?`rgba(255,${185+r()*50|0},${110+r()*90|0},${.5+.5*r()})`:'#161c3a';g.fillRect(x*w+w*.18,y*h+h*.18,w*.64,h*.6)}c.t.colorSpace=T.SRGBColorSpace;c.t.needsUpdate=true;return c.t};
const TB=(x,z,w,top,d,sd,lit=.35)=>{const H=90,t=WT(sd,lit),m=new T.MeshStandardMaterial({color:'#4c5680',map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.6,roughness:.8});const b=new T.Mesh(new T.BoxGeometry(w,H,d),m);b.position.set(x,top-H/2,z);b.receiveShadow=true;S.add(b);return b};
const GP=8.5;TB(-GP-5,-2,10,-.12,12,31,.4);TB(GP+5,-2,10,-.12,12,32,.4);{const r=rnd(12);for(let i=0;i<34;i++){const a=-44+i*2.7;TB(a+r()*3,-20-r()*34,5+r()*5,-16+r()*34-(Math.abs(a)<8?10:0),5+r()*4,40+i,.2+.25*r())}for(let i=0;i<10;i++)TB(-32+i*7+r()*2,16+r()*10,6,-24-r()*14,6,90+i,.3)}
{const c=ctex(1024,1024),g=c.g,r=rnd(6);g.fillStyle='#070a18';g.fillRect(0,0,1024,1024);for(let i=0;i<9;i++){g.fillStyle='rgba(255,190,110,.35)';g.fillRect(i*120+20,0,16,1024);g.fillRect(0,i*120+50,1024,14)}for(let i=0;i<1500;i++){g.fillStyle=r()>.5?'rgba(255,220,160,.9)':'rgba(255,90,70,.8)';const v=r()>.5;const a=Math.floor(r()*9)*120;g.fillRect(v?a+22+r()*12:r()*1024,v?r()*1024:a+52+r()*10,3,3)}c.t.colorSpace=T.SRGBColorSpace;c.t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(130,130),new T.MeshBasicMaterial({map:c.t,fog:false}));m.rotation.x=-PIx/2;m.position.set(0,-70,-10);S.add(m)}
const rf=pbr('snow',4,4,{color:'#c3cbe6',ns:1});[-1,1].forEach(s=>{box(10,.16,12,rf,s*(GP+5),-.06,-2,S,.04);box(.3,.55,12,met('#6d7799'),s*(GP+.15),.12,-2-0,S,.03).visible=false;const a=box(1.6,1.1,1.4,met('#5b658a'),s*(GP+4),.55,-4.6,S,.04);cyl(.07,.09,2.2,met('#8a94b4'),s*(GP+1.3),1.0,0,S,12);cyl(.03,.03,3.4,met('#8a94b4'),s*(GP+5.5),1.7,-5,S,8);const b=ball(.09,new T.MeshBasicMaterial({color:new T.Color('#ff3b3b').multiplyScalar(1.8),fog:false}),s*(GP+5.5),3.4,-5);b.castShadow=false;const g=glow('#ff3b3b',1.4,.6);g.position.set(s*(GP+5.5),3.4,-5)});
const wm=met('#d6dcf0',1,20,{metalness:.9}),sagv=(x,px,w)=>-.10*(1-(x/GP)**2)-w*Math.max(0,1-Math.abs(x-px)/((x<px?px+GP:GP-px)||1));const WN=34,wsg=[...Array(WN)].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.028,.028,1,8),wm);m.castShadow=true;S.add(m);return m}),stickw=(m,a,b)=>{const d=b.clone().sub(a);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize())};
// net
const NW=26,ND=8,nNet=(NW+1)*ND+(ND+1)*NW,net=new T.InstancedMesh(new T.CylinderGeometry(.017,.017,1,5),new T.MeshStandardMaterial({color:'#ffd9a0',emissive:'#c98a3a',emissiveIntensity:.55,roughness:.8}),nNet);net.frustumCulled=false;net.castShadow=true;S.add(net);const _q=new T.Quaternion(),_m=new T.Matrix4(),_u=new T.Vector3(0,1,0),seg=(k,p,q)=>{const a=V3(...p),b=V3(...q),d=b.clone().sub(a),L=d.length();_q.setFromUnitVectors(_u,d.multiplyScalar(1/L));_m.compose(a.add(b).multiplyScalar(.5),_q,V3(1,L,1));net.setMatrixAt(k,_m)};const NY=-3.4,nr=[...Array(4)].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.035,.035,1,8),pbr('cloth',1,14,{color:'#e6b16a',emissive:'#7a4a18',emissiveIntensity:.4}));S.add(m);return m});
const netAt=(i,j,o)=>{const u=i/NW,v=j/ND;let x=lp(-GP,GP,u),z=lp(-1.9,1.9,v),y=NY-.7*4*u*(1-u)*(.6+.4*4*v*(1-v));if(o.fall>0){const f=o.fall;y=NY-u*Math.min(16,14*f*f*1.0)-1.5*Math.sin(u*3)*Math.min(1,f);x=lp(-GP,GP-u*Math.min(14,9*f*f),u);}if(o.d>0){const r=Math.hypot(x-o.hx,z*1.3);y-=o.d*Math.exp(-r*r/3.2)*1.0+o.d*.35*Math.max(0,1-r/7)}return[x,y,z]};
const drawNet=o=>{let k=0;const P=[...Array(NW+1)].map((_,i)=>[...Array(ND+1)].map((_,j)=>netAt(i,j,o)));for(let i=0;i<=NW;i++)for(let j=0;j<ND;j++)seg(k++,P[i][j],P[i][j+1]);for(let j=0;j<=ND;j++)for(let i=0;i<NW;i++)seg(k++,P[i][j],P[i+1][j]);net.instanceMatrix.needsUpdate=true;[[0,0],[0,ND],[NW,0],[NW,ND]].forEach(([i,j],q)=>{const a=P[i][j],s=i?1:-1;nr[q].visible=!(o.fall>0&&i);stickw(nr[q],V3(...a),V3(s*(GP+.05),-.1,a[2]*1.0))})};
const pole=cyl(.022,.022,4.2,met('#e9d3a4',1,8),0,0,0,S,10);
const N=26,cr=crowd(N,[{},{ph:0},{aL:2.1,aR:2.1,eB:.5},{aL:1.5,aR:1.5,eB:1.2}]),q_=rnd(5),CR=[...Array(N)].map((_,i)=>({s:i%2?1:-1,x:GP+.75+Math.floor(i/2)%5*.95+q_()*.3,z:-3.6+Math.floor(i/10)*1.5+q_()*.5-(i%4)*.25,r:q_(),k:.96+q_()*.1}));
const G0=t=>t>=0&&t<2.35,drop=dropper([[.55,.9,-.5,0,12,-60],[13.9,1.2,.2,0,10,-60],[14.6,1.2,-2,0,12,-60],[25.6,-1.5,.2,0,6,-60]]);
TX=[[-.9,2.2,'He took the|[net] down.'],[2.5,4.5,'It cost him|[$50 a day.]'],[4.8,6.7,'And he [never fell.]'],[7.0,8.8,'So he [cut it.]'],[9.1,11.1,'For nine days|he was a [genius.]'],[11.4,13.2,'Day ten,|[the wind blew.]'],[13.5,15.0,'[One step.]'],[15.3,17.4,'Nine days of $50.|[Gone in one.]'],[18.0,20.2,'The net was never|[the cost.]'],[20.5,22.4,'It was [the account.]'],[22.8,24.6,'So he [put it back.]'],[24.9,26.4,'And he [fell again.]'],[26.8,28.8,'Down $50.|[He got up.]'],[29.2,31.3,'Same fall.|[Different day.]'],[31.6,34.1,'Send this to the friend who|[trades without a stop.]']];OF=34.3;
const HX=-1.4,TF=25.35,TI=26.18; // second fall
scene=t=>{const e=a=>t-a,dn=sm(e(27.5)/6)*.75;night(dn,30,120);indoor();stars.visible=moon.visible=dn<.5;S.fog.color.lerp(new T.Color('#141a3c'),1-dn);
let x=0,y=0,z=0,ry=PIx/2,o={bal:1.25,lift:.12,liftR:.12},w=.16,on=1,hurt=t<2.35?.7:t<11.3?.1:t<18?lp(.2,.95,cl(e(11.3)/3.4)):t<25?lp(.95,.35,sm(e(18.5)/6)):lp(.45,.12,sm(e(27)/5)),nt={fall:0,d:0},showNet=true;
const wy=X=>sagv(X,X,.16)+.03,tum=(u,X)=>{on=0;const f=Math.min(1,u);return{pitch:lp(.1,1.2,cl(u/1.2)),roll:lp(0,.5,cl(u/1.0)),bal:1.3,lift:2+.9*Math.sin(t*19),liftR:2-.9*Math.sin(t*19),ph:t*15,am:.8,nod:-.4}};
if(t<2.35){x=1.0;const u=t-.35;showNet=false;if(u<0){y=wy(x);o={bal:1.4,roll:.35*sm(t/.35),ph:1,am:.6,crouch:.3}}else{y=wy(x)-3.6*u*u;z=.35+.35*u;o=tum(u,x)}}
else if(t<7){x=-4.6+.62*e(2.35);y=wy(x);o={...o,ph:x*PIx/.62,am:.55,nod:t<4.7?.45:.05,roll:.04*Math.sin(t*2)}}
else if(t<9){x=-GP-.8;y=.03;z=.55;ry=1.0;const c=sm(e(7.4)/.25)*(1-sm(e(7.9)/.4));o={lift:.9+.7*c,bend:.5,liftR:.2,nod:.35,lean:.12};on=2;nt.fall=Math.max(0,e(7.7))}
else if(t<11.3){x=-3.2+.95*e(9);y=wy(x);showNet=false;o={...o,ph:x*PIx/.62,am:.75,nod:-.2,bal:1.1+.2*Math.sin(t*5),roll:.05*Math.sin(t*3)}}
else if(t<13.55){x=.9+.16*e(11.3);y=wy(x);showNet=false;const k=sm(e(11.6)/.6);o={bal:1.25+.3*Math.sin(t*7)*k,roll:.24*Math.sin(t*4.3)*k,ph:e(11.3)*1.2,am:.35,crouch:.35*k,lean:.15*Math.sin(t*3.1)*k,lift:.12+.5*Math.sin(t*9)*k,liftR:.12-.5*Math.sin(t*9)*k}}
else if(t<17.7){x=1.25;showNet=false;const u=e(13.85);if(u<0){y=wy(x);o={bal:1.5,roll:.45*sm(e(13.55)/.3),ph:1.4,am:.8,crouch:.3}}else{y=wy(x)-4.2*u*u;z=.3+.3*u;o=tum(u,x)}}
else if(t<22.6){x=-GP-.75;y=.03;z=.35;ry=lp(1.35,.9,sm(e(20.4)/1));on=2;showNet=false;o={nod:.5-.45*sm(e(20.4)/.8),lean:.12,lift:.05}}
else if(t<24.7){x=-GP-.8;y=.03;z=.55;ry=1.0;on=2;o={lift:1.0+.25*Math.sin(t*9),liftR:1.0-.25*Math.sin(t*9),bend:.6,bendR:.6,nod:.3,lean:.15+.1*Math.sin(t*9)};nt.fall=Math.max(0,.95-e(22.7)*.75)}
else{const X=HX;x=X;if(t<TF){x=X-.35*(TF-t);y=wy(x);o={...o,ph:x*PIx/.62,am:.6,roll:.25*sm(e(TF-.3)/.3)}}
else{const u=e(TF);z=.12;if(t<TI){y=wy(X)-4.6*u*u;on=0;o={bal:1.3,lift:1.9+.6*Math.sin(t*19),liftR:1.9-.6*Math.sin(t*19),ph:t*14,am:.6,pitch:-.5*sm(u/.8),nod:-.2}}else{const v=e(TI),A=Math.exp(-v*1.5),b=Math.sin(v*4.6);on=0;nt.d=Math.max(0,.95*A*b)+.42;nt.hx=X;const by=NY-.7-.28-nt.d*1.12;const up=sm(e(28.0)/1.1);y=by+Math.max(0,-1.9*A*b)+lp(-.12,.06,up);o={pitch:lp(-1.15,0,up),bal:lp(1.0,.5,up)+.0,lift:lp(.9,.15,up),liftR:lp(.9,.15,up),crouch:.7*(1-up)+.6*Math.sin(PIx*up),nod:lp(.4,-.05,up),am:.12,ph:1.5};if(t>29)ry=lp(PIx/2,.35,sm(e(29.0)/1))}}
if(t<TI)nt.d=.0}
nt.hx??=0;act(t,x,y,z,ry,{...o,hurt});
net.visible=showNet;nr.forEach(m=>m.visible=showNet);if(showNet)drawNet(nt);
{const px=on==1?x:0,ww=on==1?.16:.0,vib=on!=1&&t<17.7&&t>13.8?.14*Math.sin(t*38)*Math.exp(-e(13.85)*2.2):0;for(let i=0;i<WN;i++){const a=-GP-1.3+(2*GP+2.6)*i/WN,b=-GP-1.3+(2*GP+2.6)*(i+1)/WN,h=X=>Math.abs(X)>GP?.05+(Math.abs(X)-GP)*.6:sagv(X,px,ww)+vib*(1-(X/GP)**2);stickw(wsg[i],V3(a,h(a),0),V3(b,h(b),0))}}
{const vis=on==1||(t<2.35)||(t>13.8&&t<17.7)||(t>=TF&&t<TI+.6);pole.visible=vis;if(on==1){pole.position.set(x+.30,y+1.12+.03*Math.sin(t*3),0);pole.rotation.set(PIx/2+(o.roll||0)*1.1+.05*Math.sin(t*2.2),0,0)}else{const u=t<2.35?t-.35:t<20?e(13.85):e(TF);pole.position.set(x+.3+.5*u,y+1.4+.5*u,.9*u);pole.rotation.set(PIx/2+u*2.4,u*1.2,u)}}
drop(t);fk.visible=true;flakes(t,x,y-2,0,t>11.3&&t<17.7||t<2.35?5:.8);
if(t<2.35)look([x+1.7,Math.min(-.6,y-1.6)+.1,2.9],[x+.1,y+1.5,.2],64);
else if(t<4.75)look([x+2.7,2.9,3.0],[x-.2,.85,-.3],60);
else if(t<7)look([x+3.2,1.35,2.2],[x-.1,1.5,0],50);
else if(t<9)look([-GP+2.6,1.9,5.2],[-GP+.1,.2,0],62);
else if(t<11.3)look([x+3.3,1.0,2.6],[x-.8,1.6,-.3],54);
else if(t<13.55)look([x+2.3,1.25,3.2],[x,1.4,0],52);
else if(t<15.2)look([x+1.5,2.9,3.7],[x+.1,Math.max(-6,y)*.75+.7,0],58);
else if(t<17.7)look([x+.5,2.4,1.5],[x+.35,-14,.9],56);
else if(t<20.35)look([-GP+1.9,1.05,3.3],[-GP-.6,1.35,0],52);
else if(t<22.6)look([-GP-3.3,2.3,1.35],[-GP+3,-.9,.15],60);
else if(t<24.7)look([-GP+2.6,1.9,5.2],[-GP+.1,.2,0],62);
else if(t<26.6)look([HX+2.8,-1.2,5.0],[HX+.1,lp(.9,-2.6,sm(e(TF)/.9)),0],58);
else if(t<29.05)look([HX+1.9,-2.3,5.0],[HX-.4,-3.0,0],54);
else{const k=sm(e(29.05)/5);look([HX+1.6-.3*k,-2.5,4.6-.4*k],[HX+.15,-2.75,0],52)}
CR.forEach((r,i)=>{const v=t>=9&&t<17.7||t<2.35;const X=r.s*r.x;if((!v&&t<17.7)||(t>=17.7&&t<25)||Math.hypot(X-cam.position.x,r.z-cam.position.z)<1.3){cr.hide(i);return}const clap=t<11.3&&t>9;cr.set(i,{x:X,y:.03,z:r.z,ry:-r.s*PIx/2+(r.r-.5)*.3,s:r.k,p:clap?(Math.floor(t*5+r.r*2)%2?3:0):t>25?0:0,hp:t>13.8&&t<17.7||t<2.35?.35:t>25?.25:-.02})});cr.done();
if(t>17.0&&t<17.7)BLK=sm(e(17.0)/.5);else BLK=t>=17.7?1-sm(e(17.7)/.35):0;
jolt(t,.38,.3,7);jolt(t,13.86,.4,6);jolt(t,TI,.3,7);key.position.set(x+5,Math.max(y,-6)+14,8);key.target.position.set(x,Math.max(y,-6),0);hemi.intensity=lp(.5,.85,dn);
const D=t>3&&t<6.9?'-$50':t>=15.2&&t<17.2?'-$5,000':t>=TI+.1&&t<29?'-$50':null;LB=D?g=>{const[a,b]=t<7?proj(x+.6,-2.6,1.2):t<18?[540,1150]:proj(x,y+(t<28.2?1.3:2.2),0);lab(g,Math.max(170,Math.min(910,a)),Math.max(680,Math.min(1500,b)),D,t<18&&t>7?'#ff5a6e':'#ffd28a',t<18&&t>7?110:72)}:null}
}
