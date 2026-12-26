
// ================= EVALS
if(MODE=='evals'){
S.background=new T.Color('#1a0d16');S.fog=new T.Fog('#2a1018',22,56);
const lava=ctex(512,512),lt=new T.MeshBasicMaterial({map:lava.t,toneMapped:false});lava.t.wrapS=lava.t.wrapT=T.RepeatWrapping;lava.t.repeat.set(4,4);{const g=lava.g,r=rnd(6);g.fillStyle='#ff5a14';g.fillRect(0,0,512,512);for(let i=0;i<90;i++){const x=r()*512,y=r()*512,s=20+r()*60;for(const dx of[-512,0,512])for(const dy of[-512,0,512]){const q=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,s);const c=i%3?'120,14,10':'255,196,60';q.addColorStop(0,`rgba(${c},.8)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,512,512)}}lava.t.needsUpdate=true}
const lp0=new T.Mesh(new T.PlaneGeometry(60,60),lt);lp0.rotation.x=-Math.PI/2;S.add(lp0);
const rk=[M('#33232f',{roughness:.95}),M('#3d2a38',{roughness:.95}),M('#281b27',{roughness:.95})],rr=rnd(17);for(let i=0;i<46;i++){const x=(rr()-.5)*26,h=5+rr()*13,b=box(1.6+rr()*2.4,h,2+rr()*2,rk[i%3],x,h/2-1,-7-rr()*5,S,.25);b.rotation.y=(rr()-.5)*.6}
for(const s of[-1,1])for(let i=0;i<7;i++){const h=1.5+rr()*4.5,b=box(1.5+rr(),h,1.8,rk[i%3],s*(6.0+rr()*2.6),h/2-.8,-4+i*1.7,S,.25);b.rotation.y=rr()}
const up=new T.PointLight('#ff6a1f',160,30,1.35);up.position.set(0,1.2,5);S.add(up);const up2=new T.PointLight('#ff3a1f',90,26,1.4);up2.position.set(0,1,-4);S.add(up2);const gl=new T.PointLight('#2fe08a',0,24,1.4);gl.position.set(-2.4,9,5);S.add(gl);
const spot=new T.SpotLight('#ffe6c4',520,44,.5,.6,1.6);spot.position.set(1,20,14);spot.target.position.set(0,6,0);S.add(spot,spot.target);const dust=haze(190,'#ff9a3a');shaft(0,10,-3,13,20,'#ff9a5a',.08);
const N=20,TH=6.4,XL=-2.35,XR=2.35,sl=[],bl=[];
const face1=(w,h,s,bg,fg,px)=>{const l=label(w,h,(g,a,b)=>{g.fillStyle=bg;g.fillRect(0,0,a,b);fit(g,s,a/2,b*.55,a*.9,b*.86,fg,'Anton',400)},px);l.redraw();return l};
for(let i=0;i<N;i++){const g=new T.Group();S.add(g);const h=TH/N;box(2.7,h-.03,2.0,M(i%2?'#1fa968':'#2fc47f',{roughness:.45}),0,0,0,g,.05);const f=face1(1.1,h*.86,'$100',i%2?'#1fa968':'#2fc47f','#fff',150);f.position.z=1.006;g.add(f);sl.push(g)}
for(let i=0;i<2;i++){const g=new T.Group();S.add(g);const h=TH/2;box(2.7,h-.05,2.0,M(i?'#e0364c':'#c0203a',{roughness:.45}),0,0,0,g,.14);const f=face1(2.3,1.5,'$1,000',i?'#e0364c':'#c0203a','#fff',200);f.position.z=1.006;g.add(f);bl.push(g)}
const base=x=>{box(3.1,.5,2.4,M('#574356'),x,.12,0,S,.12)};base(XL);base(XR);
const tg=(c)=>{const l=label(3.5,1.75,(g,w,h,v,s)=>{g.fillStyle='rgba(12,10,20,.88)';g.beginPath();g.roundRect(4,4,w-8,h-8,34);g.fill();g.strokeStyle=c;g.lineWidth=10;g.stroke();fit(g,v,w/2,h*.38,w*.88,h*.58,v=='BLOWN'?'#ff3a55':c,'Anton',400);fit(g,s,w/2,h*.8,w*.86,h*.2,'#fff')},150);l.material=new T.MeshBasicMaterial({map:l.material.map,transparent:true,toneMapped:false,depthWrite:false});S.add(l);return l};
const tL=tg('#35e08a'),tR=tg('#ff8a5a');let kL='',kR='';const set=(l,v,s,k)=>{if(k!=v+s)l.redraw(v,s);return v+s};
const YO=PAID(),BD=guy({top:'#2f6fe0',trim:'#1f52b0',pants:'#20202b',skin:'#e0a878',hair:'#17131a',style:'cap',capc:'#ff8a1f'});
const L1=Q.d.t+.5,L2=Q.e.t+.42,DN=Q.f.t+.1;const c1=bits(26,['#2fc47f','#fff'],31,.13),c2=bits(34,['#e0364c','#fff','#ffd21f'],32,.2),c3=bits(34,['#e0364c','#fff','#ffd21f'],33,.2),c4=bits(26,['#2fc47f','#fff'],34,.13),sp=bits(80,['#ff7a1f','#ffd21f','#ff3a1f'],35,.24),win=bits(46,['#2fe08a','#fff','#ffd21f'],36,.17);
const qm=label(2.6,3.2,(g,w,h)=>{g.lineWidth=26;g.strokeStyle='#14101c';g.lineJoin='round';g.font=`400 ${h*.95}px Anton`;g.textAlign='center';g.textBaseline='middle';g.strokeText('?',w/2,h*.55);g.fillStyle='#ffd21f';g.fillText('?',w/2,h*.55)},150);qm.redraw();qm.material=new T.MeshBasicMaterial({map:qm.material.map,transparent:true,toneMapped:false});S.add(qm);
scene=t=>{shadowBox(13);key.position.set(-6,17,13);key.target.position.set(0,5,0);hemi.intensity=.75;key.intensity=1.25;dust(t);lava.t.offset.set(t*.012,t*.02);up.intensity=150+30*Math.sin(t*6);
 const nh=(t>=L1?1:0)+(t>=L2?1:0),drop=(x,d)=>{const e=t-x;return e<=0?0:ei(e/.26)*d-(e>.26?.12*Math.sin((e-.26)*22)*Math.exp(-(e-.26)*9):0)};
 const hL=TH/N,hR=TH/2,B0=.37;const offL=drop(L1,hL)+drop(L2,hL),offR=drop(L1,hR)+drop(L2,hR);
 const shot=(g,x0,y0,s,T0)=>{const e=t-T0;if(e<=0)return false;g.position.set(x0+s*(2+13*e),y0+2.2*e-12*e*e,.3+1.8*e);g.rotation.set(e*3,0,-s*e*5);g.visible=e<1.1;return true};
 sl.forEach((g,i)=>{const y=B0+hL*(i+.5);g.visible=true;g.rotation.set(0,0,0);if(i==0&&shot(g,XL,y,-1,L1))return;if(i==1&&shot(g,XL,y-drop(L1,hL),-1,L2))return;g.position.set(XL,y-offL,0)});
 bl.forEach((g,i)=>{const y=B0+hR*(i+.5);g.visible=true;g.rotation.set(0,0,0);if(i==0&&shot(g,XR,y,1,L1))return;if(i==1&&shot(g,XR,y-drop(L1,hR),1,L2))return;g.position.set(XR,y-offR,0)});
 c1.go(t-L1,XL,.6,1,4,4,.1,.7);c4.go(t-L2,XL,.6,1,4,4,.1,.7);c2.go(t-L1,XR,1.4,1,6,6,.1,.9);c3.go(t-L2,XR,1.4,1,6,6,.1,.9);[L1,L2].forEach((x,i)=>{const e=t-x;if(e>0&&e<.6)shake=Math.max(shake,(.45+.2*i)*Math.exp(-e*8))});
 const s1=.86,topL=B0+TH-offL,topR=B0+TH-offR;
 stand(YO,XL,0,.12);YO.g.scale.setScalar(s1);YO.g.position.y=topL+1.68*s1;stand(BD,XR,0,-.12);BD.g.scale.setScalar(s1);BD.g.position.y=topR+1.68*s1;
 const fin=t>=Q.g.t;gl.intensity=fin?60:0;
 // left
 if(t<L1){YO.face(t<Q.c.t?'smirk':'serious',.196);YO.aL.rotation.set(-.5,0,.6);YO.aR.rotation.set(-.5,0,-.6)}else if(!fin){YO.face(t-L1<.4||(t>L2&&t-L2<.4)?'worry':'serious',t);YO.head.rotation.y=.55*sm((t-L2)/.5);YO.aL.rotation.set(-.4,0,.4);YO.aR.rotation.set(-.4,0,-.4)}else{YO.face(t<Q.h.t?'happy':'smirk',t);const w=t<Q.h.t?1:0;YO.aL.rotation.set(-2.8*w-.2,0,-.2);YO.aR.rotation.set(-2.8*w-.2,0,.2);YO.g.position.y+=w*.25*Math.abs(Math.sin(t*9))}win.go(t-Q.g.t,XL,topL+2,2,6,7,0,1.2);
 // right
 if(t<Q.c.t){BD.face('smirk')}else if(t<L1){BD.face('happy',t);BD.aR.rotation.set(-2.7,0,-.2+.2*Math.sin(t*8));BD.g.position.y+=.12*Math.abs(Math.sin(t*8))}else if(t<L2){BD.face('shock',t);BD.aL.rotation.set(-2.6+.3*Math.sin(t*30),0,.5);BD.aR.rotation.set(-2.6-.3*Math.sin(t*30),0,-.5);BD.b.rotation.z=.12*Math.sin(t*14)}
 else{const e=t-L2;const sink=ei((e-.25)/1.5)*3.6;BD.face('shock',t);BD.aL.rotation.set(-2.9+.35*Math.sin(t*34),0,.2);BD.aR.rotation.set(-2.9-.35*Math.sin(t*34),0,-.2);BD.g.position.y-=sink*(e>.25?1:0);BD.b.rotation.z=.1*Math.sin(t*11);BD.g.visible=e<2.2}BD.g.visible=t<L2+2.2;
 sp.go(t-L2-.2,XR,.3,.6,5,11,-.3,1.1);const db=t-DN;if(db>0&&db<.5){shake=Math.max(shake,.5*Math.exp(-db*8));flash=Math.max(flash,.25*Math.exp(-db*12))}
 // tags
 const cn=t<Q.b.t?0:1;const kin=bk((t-Q.b.t-.55)/.25);tL.visible=tR.visible=t>Q.b.t+.55;const v=t<Q.c.t?0:1;
 kL=set(tL,'$'+(2000-100*nh).toLocaleString('en-US'),t<Q.c.t?'ROOM':'RISKS $100',kL);kR=set(tR,nh==2?'BLOWN':'$'+(2000-1000*nh).toLocaleString('en-US'),t<Q.c.t+.8?(t<Q.c.t?'ROOM':'ROOM'):'RISKS $1,000',kR);
 tL.position.set(XL,topL+4.55,.6);tR.position.set(XR,Math.max(topR+4.55,5.6),.6);[tL,tR].forEach((l,i)=>{let z=kin;[L1,L2].forEach(x=>{const e=t-x;if(e>0&&e<.3)z*=1+.22*Math.sin(e/.3*Math.PI)});l.scale.setScalar(Math.max(.01,z)*.98)});
 qm.visible=t<Q.b.t+.4;qm.position.set(XR,topR+4.6+.15*Math.sin(t*5),.8);qm.rotation.z=.12*Math.sin(t*6);qm.scale.setScalar(Math.max(.01,1-ei((t-Q.b.t-.1)/.3)));
 const o=eo((t-.02)/.9);let P=mix([1.6,8.0,12.5],[0,7.6,21.0],sm((t-Q.a.t-Q.a.L+.2)/.6)),L0=mix([1.5,8.2,0],[0,6.6,0],sm((t-Q.a.t-Q.a.L+.2)/.6));P[2]-=.35*Math.min(t,1.6);
 const k1=sm((t-Q.d.t)/.4)*(1-sm((t-Q.g.t+.1)/.5));P=mix(P,[0,5.8,18.2],k1);L0=mix(L0,[0,5.5,0],k1);const k2=sm((t-L2-.05)/.4)*(1-sm((t-Q.g.t+.1)/.5));P=mix(P,[1.2,5.0,15.8],k2);L0=mix(L0,[.7,4.6,0],k2);
 const k3=sm((t-Q.g.t)/.5)*(1-sm((t-Q.h.t+.05)/.5));P=mix(P,[-1.5,8.2,15.5],k3);L0=mix(L0,[-1.3,7.7,0],k3);const k4=sm((t-Q.i.t)/1.6);P=mix(P,[0,7.4,19.3],k4);look(P,L0,47)}}

