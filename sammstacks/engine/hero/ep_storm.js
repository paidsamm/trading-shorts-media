const hf=(x,z)=>.16*hN(x*.9,z*1.1)*sm((Math.hypot(x,z+1)-4)/5)+.02*Math.sin(x*1.7)*Math.sin(z*2)+sm((Math.abs(z)-8)/14)*(1.3+.9*hN(x*.6,z*.5));
terr(hf,-40,60,-34,16,380,240);
{const L=[],r=rnd(71);for(let i=0;i<80;i++){const x=-34+r()*90,z=-8-r()*20;if(Math.abs(x)<5.5&&z>-14)continue;L.push([x,z,1+r()*1.5])}L.push([19.75,-.55,1.1],[13.5,-4.2,1.1],[26,-3.6,1.3]);forest(L,hf)}
const CZ=-4.2;const cb=cabin(0,0,CZ);const dw=box(.98,1.95,.05,new T.MeshBasicMaterial({color:new T.Color('#ffbe6a').multiplyScalar(1.55),fog:false}),-.85,1.0,1.69,cb,.01);dw.castShadow=false;const wf=pbr('wood',.5,1,{color:'#8b6a5a'});box(.1,2.1,.16,wf,-1.4,1.05,1.72,cb,.02);box(.1,2.1,.16,wf,-.3,1.05,1.72,cb,.02);box(1.2,.1,.18,wf,-.85,2.08,1.72,cb,.02);const leaf=grp(cb);leaf.position.set(-1.38,0,1.75);box(.95,1.93,.07,pbr('wood',.5,1.4,{color:'#a5735c',ns:1.4}),.47,1.0,0,leaf,.02);box(1.5,.14,.7,snM,-.85,.05,2.1,cb,.05);
const dl=new T.PointLight('#ffae55',18,9,1.6);dl.position.set(-.85,1.3,CZ+2.6);S.add(dl);const dg=glow('#ffb95e',4,.5);dg.position.set(-.85,1.2,CZ+1.9);
const sg=sign(1.25,.8,[['STORM DAY','#fff',1],['STAY IN','#ffb347',1.25]],'#3b2620','#5b3b2e',.09);sg.position.set(1.55,1.35,CZ+3.2);sg.rotation.y=.12;cyl(.05,.06,1.5,wf,1.55,.6,CZ+3.12,S,10);
const hz=[...Array(16)].map((_,i)=>glow('#b9c6f2',9+i%4*3,.0)),NS=420,sr_=rnd(909),SQ=[...Array(NS)].map(()=>[sr_(),sr_(),sr_(),sr_()]),stk=new T.InstancedMesh(new T.BoxGeometry(.34,.012,.012),new T.MeshBasicMaterial({color:'#e6edff',transparent:true,opacity:.6}),NS);stk.frustumCulled=false;S.add(stk);
const drop=dropper([[.7,8.6,0,0,6,0],[11.3,18.9,0,.1,8,0],[13.3,24,0,0,8,0],[14.6,25.4,0,0,8,0],[18.2,33,0,0,8,0],[20.2,34.6,0,0,12,0]]);
const KX=[[0,8.2],[2.35,9.4],[2.36,-.55],[6.4,-.55],[6.41,5.5],[8.5,7.6],[8.51,10.5],[10.7,12.7],[10.71,17.5],[11.25,18.55],[12.9,18.4],[12.91,23.6],[15.15,25.8],[15.16,-3.2],[17.5,2.4],[17.51,32.4],[20.0,34.4],[26.7,34.5],[26.71,-3.4],[28.6,-.95],[60,-.85]];
TX=[[-.9,2.2,'He went out|in a [storm.]'],[2.5,4.3,'The sign said|[stay in.]'],[4.5,6.3,'But he goes out|[every day.]'],[6.6,8.4,'He couldn’t see|a [thing.]'],[8.7,10.6,'No setup.|[He went anyway.]'],[10.9,12.8,'So he hit|[everything.]'],[13.0,15.0,'Every step|cost him a [candle.]'],[15.3,17.3,'He walked right past|the [open door.]'],[17.7,19.8,'“Just one [winner.]|Then I’ll stop.”'],[20.3,22.0,'Then the light|[went out.]'],[22.4,24.3,'The storm wasn’t|[after him.]'],[24.5,26.6,'He just didn’t have|to [be in it.]'],[27.0,28.7,'So he went [inside.]'],[29.0,30.7,'And lost [nothing.]'],[31.0,32.5,'That was the [win.]'],[32.7,34.9,'Some days the best trade|is [no trade.]'],[35.1,37.5,'Send this to the one who|[trades every day.]']];OF=37.7;
scene=t=>{const e=a=>t-a,dn=sm((t-29.6)/5),ST=t<2.36?1:t<6.4?.55:t<26.7?1:lp(.6,0,sm((t-29)/3));night(dn,lp(16,2.5,ST),lp(85,24,ST));S.fog.color.lerp(new T.Color('#8e9cd0'),.45*ST*(1-dn));stars.visible=ST<.3;moon.visible=mg.visible=ST<.7;
let x=walk(t,KX),z=0,v=spd(t,KX);if([2.35,6.4,8.5,10.7,12.9,15.15,17.5,26.7].some(q=>Math.abs(t-q)<.06))v=.9;let y=hf(x,0),ry=PIx/2,am=cl(v/1.05),gust=.5+.5*Math.sin(t*2.7)*Math.sin(t*1.3+1);
const hurt=t<2.36?.4:t<6.4?.1:t<20.5?lp(.16,.96,cl((t-6.4)/13.5)):lp(.96,.14,sm((t-26.8)/6));let o={lean:.26+.12*gust,nod:.28,bal:.12,liftR:.95+.2*gust,bendR:1.15,crouch:.12};
if(t<2.36){const k=e01(t,.35,1.5,.25,.6);o={lean:.30-.55*k,bal:.4+.9*k,nod:-.1,crouch:.35*k,liftR:.5+1.0*k,bendR:.4};x-=.25*k}
else if(t<6.4){z=CZ+3.55;ry=t<4.4?lp(.45,1.0,sm(e(2.6)/.6)):lp(1.0,PIx/2,sm(e(5.2)/.6));o={turn:.35*e01(t,2.7,4.2),nod:.05,lean:.03};am=t>5.5?.5:0;x+=1.1*sm(e(5.4)/1.2);v=1}
else if(t>10.7&&t<12.9){const k=cl(e(11.25)/.15)*Math.exp(-Math.max(0,e(11.25))*1.4);o={lean:.3-.9*k,bal:.2+1.0*k,crouch:.6*k+.15,nod:.2-.5*k,liftR:.9,bendR:.8};if(t>11.25)am=0}
else if(t>15.15&&t<17.5){z=.35;o.turn=0}
else if(t>=20&&t<26.7){const k=sm(e(20.2)/.8);am*=1-k;y-=.36*k;o={crouch:1.05*k,lean:.28+.12*k,nod:.65*k-.45*sm(e(24.2)/1),liftR:.4,bendR:.5,bal:.1}}
else if(t>=26.7){const u=cl(e(26.7)/1.9),w=sm(e(28.4)/1.1);z=lp(1.3,CZ+2.35,sm(u));x=lp(-3.4,-.85,sm(u));y=.06+.05*w;ry=lp(lp(2.2,PIx,u),.12,sm(e(28.7)/1.0))+(t>28.7?0:0);am=u<1?.7:0;v=1.6;o={nod:.12*(1-w),lean:.1*(1-w),liftR:.1,bendR:.2,turn:0}}
const lampOff=t>20.4&&t<26.7,lamp=t>19.2&&t<=20.4?.35+.5*Math.abs(Math.sin(t*19)):lampOff?0:t>28.4?lp(1,.3,sm(e(28.4)/.8)):1;
act(t,x,y,z,ry,{ph:(t>=26.7?e(26.7)*5.2:t>2.36&&t<6.4?e(5.4)*4.5:x*PIx/.62),am,...o,hurt,lamp,lift:.42,bend:.55});
leaf.rotation.y=t<6.4||t>=26.7?(t>33?-1.9:-1.9):-1.9-.12*Math.sin(t*3);dl.intensity=t>27?lp(18,3,sm(e(27.6)/1)):18;dg.material.opacity=.45+.05*Math.sin(t*9);
hz.forEach((m,i)=>{const q=mm(i*4.7-t*(5+i%3*2)*ST-x,30)-15;m.position.set(x+q,.8+(i%5)*.9,z-3-(i%4)*2.2);m.material.opacity=.13*ST*(1-dn)});
SQ.forEach((q,i)=>{O3.position.set(cam.position.x-11+mm(q[0]*22-t*(13+7*q[3])-cam.position.x,22),y-.3+mm(q[1]*8-t*(1.2+q[2]),8),z-6+q[2]*11);const n=O3.position.distanceTo(cam.position)<3.4||ST<.05;O3.rotation.set(0,0,.10);O3.scale.set(n?1e-4:(.5+q[3])*ST,1,1);O3.updateMatrix();stk.setMatrixAt(i,O3.matrix)});stk.instanceMatrix.needsUpdate=true;stk.visible=ST>.05;
drop(t);flakes(t,x,y,z,.7+5*ST);sun(x,y,z,dn,-7,17,10);if(ST>.7&&!lampOff)jolt(t,Math.floor(t*2)/2,.02,5);jolt(t,11.25,.4,7);jolt(t,20.6,.2,7);
if(t<2.36)look([x+2.6,y+.8,3.7],[x-.1,y+1.35,0],52);
else if(t<4.4)look([2.5,1.6,CZ+8.7],[.55,1.55,CZ+2.6],52);
else if(t<6.4)look([x+2.4,1.45,z+2.7],[x-.35,1.25,z-.7],48);
else if(t<8.5)look([x+1.3,y+1.6,2.2],[x+.05,y+1.45,0],50);
else if(t<10.7)look([x-2.8,y+1.9,2.2],[x+2.2,y+1.0,0],52);
else if(t<12.9)look([17.0,1.2,4.6],[18.8,1.5,0],50);
else if(t<15.15)look([x+2.4,y+.5,3.2],[x-.2,y+1.35,0],52);
else if(t<17.5)look([.4,1.5,6.0],[lp(x,-.4,.6),1.25,-.6],52);
else if(t<20.1)look([x+1.75,y+1.55,1.9],[x,y+1.5,0],48);
else if(t<24.4)look([x+1.9-.08*e(20.1),y+.95,3.3],[x+.1,y+1.2,0],50);
else if(t<26.7)look([x+.3,y+2.4+.15*e(24.4),7.6],[x+.1,y+.9,0],50);
else if(t<28.9)look([1.0,1.7,CZ+9.4],[-1.5,1.55,CZ+2.4],52);
else{const k=sm(e(28.9)/6);look([-.2+.4*k,1.5,CZ+6.2-.4*k],[-.62,1.62,CZ+1.8],50)}}
}
