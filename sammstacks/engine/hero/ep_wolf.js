const hf=(x,z)=>.16*hN(x*.9,z*1.1)*sm((Math.abs(z)-1.2)/3)+.03*Math.sin(x*1.7)*Math.sin(z*2)+sm((Math.abs(z)-6)/14)*(1.3+.9*hN(x*.6,z*.5));
terr(hf,-40,72,-34,14,420,240);
{const L=[],r=rnd(26);for(let i=0;i<92;i++)L.push([-36+r()*104,-6.5-r()*20,1.0+r()*1.6]);forest(L,hf)}
await loadP('wolf');const WM=new T.MeshStandardMaterial({color:'#06070d',roughness:.85,envMapIntensity:.25,transparent:true}),WF=fres(WM,'#4d74d8',3.0,.55),part=(n,p)=>{const m=new T.Mesh(CG[n],WF);m.castShadow=true;p.add(m);return m};
const wolf=grp(),wb=grp(wolf),wh=grp(wb);part('wbody',wb);wh.position.set(0,1.06,.50);part('whead',wh);const we=[1,-1].map(s=>{const e=ball(.013,new T.MeshBasicMaterial({color:new T.Color('#ffb347').multiplyScalar(2.6),fog:false,transparent:true}),s*.056,.088,.225,wh);e.castShadow=false;e.scale.set(1.2,.75,.8);return e}),wg=[1,-1].map(s=>{const g=glow('#ff9d3a',.28,.6);S.remove(g);g.position.set(s*.058,.088,.25);wh.add(g);return g});
const WL=[['wfu','wfl',.10,.33],['wfu','wfl',-.10,.33],['whu','whl',.095,-.42],['whu','whl',-.095,-.42]].map(([u,l,x,z])=>{const g=grp(wb);g.position.set(x,.74,z);part(u,g);const k=grp(g);k.position.set(0,-.31,l=='whl'?.04:.02);part(l,k);return{g,k}});
const beast=(t,x,z,ry,o={})=>{const ph=o.ph||0,a=o.am||0,s=o.s||1;wolf.position.set(x,hf(x,z)+(o.y||0),z);wolf.rotation.set(0,ry,0);wolf.scale.set(s,s,s);wb.position.y=.05*a*Math.abs(Math.sin(ph))-(o.low||0)*.10;wb.rotation.x=.05*a*Math.sin(ph*1)+(o.sit||0)*-.42;WL.forEach((L,i)=>{const p=ph+(i==0?0:i==1?.5:i==2?PIx+.35:PIx+.8),w=Math.sin(p);L.g.rotation.x=.75*a*w-(o.low||0)*.2+(o.sit||0)*(i<2?.42:-.75);L.k.rotation.x=(i<2?.9:-.2)*a*Math.max(0,-Math.cos(p))*.8+(i<2?0:.35*a)+(o.low||0)*(i<2?.35:.3)+(o.sit||0)*(i<2?0:1.55)});wh.rotation.set((o.nod||0)+.05*Math.sin(t*1.8),o.turn||0,0);wb.position.y-=(o.sit||0)*.16};
// flat shadow twin lying on the snow from his feet
const flat=grp(),fm=new T.MeshBasicMaterial({color:'#2b3058',side:T.DoubleSide,toneMapped:false}),fb=grp(flat);['wbody'].forEach(n=>{const m=new T.Mesh(CG[n],fm);fb.add(m)});{const h=new T.Mesh(CG.whead,fm);h.position.set(0,1.06,.5);fb.add(h);WL.forEach((L,i)=>{const g=grp(fb);g.position.copy(L.g.position);g.add(new T.Mesh(CG[i<2?'wfu':'whu'],fm));const k=grp(g);k.position.copy(L.k.position);k.add(new T.Mesh(CG[i<2?'wfl':'whl'],fm))})}
const hx=t=>walk(t,[[0,0],[2.5,2.0],[2.51,6],[6.2,19],[6.21,22],[10.4,36.5],[10.41,0],[15.0,3.2],[15.01,-14],[17.3,-6],[18.3,-3.6],[60,-3.6]]),HS_=t=>spd(t,[[0,0],[2.5,2.0],[2.51,6],[6.2,19],[6.21,22],[10.4,36.5],[10.41,0],[15.0,3.2],[15.01,-14],[17.3,-6],[18.3,-3.6],[60,-3.6]]);
const pz=t=>t>6.2&&t<10.41?lp(0,-2.4,sm((t-6.9)/1.6)):0;
TX=[[.25,2.35,'Something was|[following him.]'],[2.7,4.2,'So he ran.'],[4.45,6.0,'It [ran.]'],[6.4,8.2,'He took|a [new path.]'],[8.5,10.2,'So did it.'],[10.6,12.6,'He bought|a [brighter light.]'],[12.9,14.9,'It got [bigger.]'],[15.2,17.0,'He ran all night.'],[17.4,19.3,'Then he got tired|and [turned around.]'],[19.8,21.6,'It stopped too.'],[22.6,24.7,'It was his own|[shadow.]'],[25.2,27.4,'New strategy. New firm.|[Same shadow.]'],[27.8,29.8,'It was never|the strategy.'],[30.1,32.4,'It’s your [mental game]|that needs the work.'],[32.9,35.3,'You can’t outrun it.|You [train it.]'],[35.8,39.4,'Save this for the next time|you [blame the strategy.]']];OF=39.9;
const PR_=[...Array(150)].map((_,i)=>i),fp=new T.InstancedMesh(new T.CircleGeometry(.09,10),new T.MeshBasicMaterial({color:'#5a6db0',transparent:true,opacity:.35,depthWrite:false}),150);fp.frustumCulled=false;S.add(fp);
scene=t=>{const dn=sm((t-31.5)/7);night(dn,14,78);let x=hx(t),v=HS_(t),z=pz(t);const run_=cl((v-1.4)/1.4),ph=x*PIx/(run_>.5?1.15:.68),am=cl(v/1.1);const bright=e01(t,11.2,15,.3,.01);
const back=e01(t,1.2,2.4,.4,.2)*.9+e01(t,4.6,5.6)*.9+e01(t,8.6,9.6)*.9+e01(t,12.6,14.6)*.9;const tn=sm((t-18.1)/.9);
let ry=PIx/2+tn*PIx*.995+((t>6.9&&t<8.5)?.42*Math.sin((t-6.9)/1.6*PIx):0);const calm=sm((t-32.6)/1.4),cam_=t>35.4?sm((t-35.4)/1):0;if(t>32.5)ry=PIx/2+PIx*.995+lp(0,1.22,sm((t-33.6)/1.3));
const hurt=lp(.15,.95,cl(t/17))*(1-.55*sm((t-30)/7)),pant=e01(t,18.6,22,.4,.8);const lifted=e01(t,21.4,31.5,.7,.8);
act(t,x,hf(x,z)+.0,z,ry,{ph,am:am*(1+.15*run_),lean:.20*run_+.10*pant,bal:.15+.3*run_,turn:-back*.95,crouch:.10*pant*Math.abs(Math.sin(t*2.8)),nod:-.05+.40*e01(t,22.4,29.5,.6)+.45*e01(t,33,35.3,.6),lift:.42+1.25*lifted,bend:.55-.25*lifted,liftR:.65*e01(t,33.3,60,.8),bendR:.1,hurt,heal:sm((t-30.5)/5),pulse:.5*pant*Math.max(0,Math.sin(t*6)),lamp:1+.6*bright});if(bright)lg.scale.setScalar(2.1+1.6*bright);
// wolf
let wx,wz=z,o={},ws=1.15,wry=ry,vis=1;
if(t<2.5){wx=x-4.3;wz=-.75;o={ph,am:.55,low:1,nod:.15};wry=PIx/2-.05}
else if(t<10.41){wx=x-lp(4.6,3.0,cl((t-2.5)/7.9));wz=pz(t-.45)-.25;o={ph:ph*1.0+1,am:1.05,nod:-.05};wry=PIx/2}
else if(t<15){wx=x-3.0;wz=-1.0;ws=lp(1.15,2.35,sm((t-11.3)/3.2));o={ph,am:.5,low:.6,nod:.05};wry=PIx/2-.1}
else if(t<18.3){ws=1.5;wx=x-2.9;wz=-.2;o={ph:ph+1,am:t<17.3?1.05:am};wry=PIx/2}
else{ws=1.5;wx=-6.5;wz=-.2;o={am:0,low:.55*(1-sm((t-20)/1.2)),nod:.05};wry=PIx/2}
const fl_=sm((t-21.7)/1.1),rise=sm((t-32.7)/1.2);let op=1;if(t>21.6&&t<32.6){op=1-fl_}
if(t>=32.6){op=rise;ws=1.12;wx=-4.95;wz=-.05;wry=.42;o={sit:1,am:0,nod:-.12,turn:-.35*sm((t-35.5)/1)}}
beast(t,wx,wz,wry,{...o,s:ws});if(fl_>0&&t<32.6){wolf.scale.y=ws*Math.max(.02,1-fl_)}WF.opacity=op;wolf.visible=op>.01;[...we,...wg].forEach(m=>{m.material.opacity=op*(m.isSprite?.55:1)});
flat.visible=t>21.6&&t<33.6;const fo=sm((t-21.9)/1.0)*(1-sm((t-32.5)/.9));fm.color.set('#8d8fb0').lerp(new T.Color('#262b52'),fo);flat.visible=flat.visible&&fo>.03;flat.position.set(-3.75,hf(-5,0)+.035,-.12);flat.rotation.set(0,PIx,0);const sw=1+.03*Math.sin(t*1.7);fb.rotation.set(-PIx/2,0,PIx/2,'XYZ');fb.scale.set(.012,1.9*sw,1.45);
flat.rotation.set(0,0,0);fb.rotation.set(0,0,PIx/2);fb.scale.set(.02,2.0*sw*cl(.2+fl_),1.5);fb.position.set(.15,0,0);
// footprints
{let k=0;const st=.62;for(let i=0;i<75;i++){const X=Math.floor(x/st)*st-i*st,ok=X>-15.5;[[X,pz(t-(x-X)/Math.max(1,v))+((Math.round(X/st)%2)?.12:-.12),1],[X-2.5,.0,1.0]].forEach(([a,b,s],j)=>{const show=ok&&(j==0||t<21.6);O3.position.set(a,hf(a,b)+.012,b+(j?((i%2)?.14:-.14)-.2:0));O3.rotation.set(-PIx/2,0,0);O3.scale.set(show?1.25:1e-4,show?.8:1e-4,1);O3.updateMatrix();fp.setMatrixAt(k++,O3.matrix)})}fp.instanceMatrix.needsUpdate=true}
flakes(t,x,0,0,run_?1.2:.6);sun(x,0,z,dn,-6,16,12);moon.position.set(x+11,43,-125);mg.position.set(x+11,43,-124);stars.position.x=x;
const e=a=>t-a;
if(t<2.5)look([x+2.6,1.35,3.6],[x-1.3,1.25,-.4],50);
else if(t<4.35)look([x+3.6,1.0,3.9],[x-.2,1.35,z],50);
else if(t<6.2)look([wx+2.7,.75,3.1],[wx+.1,1.05,wz],52);
else if(t<8.4)look([x+4.2,2.7,5.2],[x-1.2,1.0,z],50);
else if(t<10.41)look([wx-3.3,1.7,wz+2.3],[wx+3,1.1,wz],54);
else if(t<12.75)look([x+2.1,1.75,2.7],[x-.05,1.72,0],46);
else if(t<15.0)look([x+3.3+.25*e(12.75),1.0,4.2+.3*e(12.75)],[x-1.25,1.75,-.6],54);
else if(t<17.25)look([x+.2,3.2,15],[x-1.4,1.8,0],46);
else if(t<19.55)look([x-2.6,1.55,3.4],[x-.2,1.62,0],48);
else if(t<21.9)look([x+1.7,2.15,2.2],[wx-.2,1.0,wz],50);
else if(t<27.6)look([x-1.5+.05*e(21.9),6.6-.12*e(21.9),7.4],[x-1.45,.75,-.3],46);
else if(t<32.55){const k=sm(e(27.6)/4);look([x-2.3,1.75,2.9-.3*k],[x-.1,1.75,0],46)}
else{const k=sm(e(32.55)/5);look([x-.75,1.35,5.7-.5*k],[x-.72,1.42,.1],46)}}
}
