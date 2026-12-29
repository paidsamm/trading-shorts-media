const hf=(x,z)=>.14*hN(x*1.2,z*1.2)*sm((Math.hypot(x,z)-.8)/2)+sm((Math.hypot(x,z)-16)/12)*1.3;terr(hf,-34,34,-34,20,300,240);
{const L=[],r=rnd(81);for(let i=0;i<70;i++){const a=r()*PI2,d=5.2+r()*17;const x=Math.cos(a)*d,z=Math.sin(a)*d*.95-2;if(z>1.6&&Math.abs(x)<5.5)continue;L.push([x,z,.8+r()*1.0])}forest(L,hf)}
{const c=cyl(.3,.34,.55,pbr('wood',1,1,{color:'#8d6a58'}),-1.05,.22,-.15,S,18),s=cyl(.3,.3,.1,pbr('snow',1,1,{}),-1.05,.53,-.15,S,18)}
// eyes in the dark
const er=rnd(23),EY=[...Array(15)].map((_,i)=>{const a=-PIx/2+(er()-.5)*1.55,d=5.2+er()*4.5,g=grp(),m=new T.MeshBasicMaterial({color:new T.Color('#ffcf3a').multiplyScalar(2.4),fog:false,transparent:true}),h=.55+er()*.75;const E=[-1,1].map(s=>{const b=ball(.078,m,s*.15,0,0,g);b.castShadow=false;b.scale.set(1.25,.8,.5);return b}),G=glow('#ffb31a',1.1,.5);g.q=[a,d,h,er(),er()];g.m=m;g.G=G;return g});
// oil gauge drawn on screen; oil left over time
const OL=[[0,10],[7.3,10],[9.0,7],[11.4,7],[13.1,4],[13.5,4],[15.3,0],[17.9,0],[25.1,0],[25.11,10],[27.4,10],[32.2,9],[99,9]],oil=t=>walk(t,OL);
const SNP=[7.15,11.2,13.35,27.0],KX_=[[0,0,0],[7.45,0,0],[9.0,3.0,-1.7],[9.6,3.0,-1.7],[11.2,.9,-.4],[11.6,.9,-.4],[13.1,-2.7,-1.5],[13.6,-2.7,-1.5],[15.4,1.3,-2.6],[17.6,.2,-.3],[25.1,.2,-.3],[25.11,-.95,.12],[99,-.95,.12]];
const mv=t=>{let i=0;while(i<KX_.length-2&&t>=KX_[i+1][0])i++;const a=KX_[i],b=KX_[i+1],u=cl((t-a[0])/(b[0]-a[0]));return[lp(a[1],b[1],sm(u)),lp(a[2],b[2],sm(u))]};
const drop=dropper([[8.8,3,.2,-1.7,5,.05],[13,-2.7,.2,-1.5,7,.05],[15.2,1.2,.2,-2.5,9,.05]]);
TX=[[-.9,2.2,'The dark had [eyes.]'],[2.5,4.6,'They hate [the light.]'],[4.85,6.9,'He had oil for|[ten nights.]'],[7.15,8.9,'A branch snapped.|He [ran at it.]'],[9.15,11.0,'[Nothing.]'],[11.25,13.1,'Another snap.|He [ran again.]'],[13.4,15.2,'And [again.]'],[15.5,17.5,'Ten nights of oil.|[Gone in one.]'],[17.9,19.8,'Then it [went out.]'],[20.2,22.6,'The dark didn’t take it.|He [burned it.]'],[22.8,24.9,'Your account is|[the oil.]'],[25.3,27.0,'Next time,|a branch snapped.'],[27.3,29.5,'He [sat still.]'],[29.8,32.1,'Morning came.|[Nine nights] left.'],[32.4,34.9,'Send this to the friend|who [trades every noise.]']];OF=35.2;
const gauge=(g,t)=>{if(!(t>4.7&&t<17.7||t>25.2&&t<32.3))return;const o=oil(t),w=700,x=190,y=1500;g.globalAlpha=.95;g.fillStyle='rgba(5,7,20,.72)';g.beginPath();g.roundRect(x-18,y-18,w+36,96,30);g.fill();for(let i=0;i<10;i++){const k=cl(o-i);g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.roundRect(x+i*70+4,y,62,60,12);g.fill();if(k>.02){g.fillStyle=o<4.1?'#ff4a5e':'#ffb347';g.beginPath();g.roundRect(x+i*70+4,y+60*(1-k),62,60*k,Math.min(12,30*k));g.fill()}}g.globalAlpha=1;lab(g,540,y+125,'NIGHTS OF OIL','#ffd9a8',36)};
scene=t=>{const dn=sm((t-28.6)/3.5);night(dn,lp(9,22,dn),lp(34,90,dn));const e=a=>t-a,o=oil(t),out=t>=17.7&&t<25.1;LB=g=>gauge(g,t);
if(dn<.02){hemi.intensity=out?.05:.12;key.intensity=out?.20:.40;S.environmentIntensity=out?.10:.22}
const m=mv(t),q=mv(t+.05),v=Math.hypot(q[0]-m[0],q[1]-m[1])/.05;let x=m[0],z=m[1],y=hf(x,z)+.02,ry,mo={};const run_=cl(v/2);
const N2=t>=25.1;let hurt=t<7.3?.12:t<15.4?lp(.2,.85,cl(e(7.3)/8)):t<25.1?.95:lp(.3,.1,sm(e(26)/6));
if(N2){const st=sm(e(30.3)/.9);ry=.25;y=hf(x,z)-.20*(1-st)+.02;if(st>0)z+=.35*st;mo={crouch:1.25*(1-st),lean:.12*(1-st),lift:.55,bend:.6,liftR:.35*(1-st),bendR:.3,turn:.7*e01(t,27.05,28.1,.12,.5),nod:-.05}}
else if(out){ry=.15;const k=sm(e(19.6)/.9);mo={crouch:1.35*k,lean:.35*k,nod:.6*k,lift:.42,bend:.55,turn:(1-k)*.6*Math.sin(t*3)};y-=.22*k}
else{ry=run_>.25?Math.atan2(q[0]-m[0],q[1]-m[1]):.15;if(t<7.4)ry=.15+.25*Math.sin(t*.9);mo={ph:t*9,am:1.2*run_,lean:.32*run_,lift:lp(.42,1.05,run_),bend:.55,turn:run_>.25?0:.7*Math.sin(t*2.1),nod:-.05};if(t>9.05&&t<9.6||t>13.1&&t<13.6)mo.lift=1.1}
const fl_=.9+.1*Math.sin(t*17)*Math.sin(t*6.1),dy=o<4.2&&t<18?(.55+.45*Math.sin(t*23)*Math.sin(t*5)):1,lamp=out?0:(lp(.30,1,cl(o/10))+.75*run_*(t<17&&t>7?1:0))*fl_*(t>15.4&&t<17.7?dy*lp(1,.12,e(15.4)/2.3):1);act(t,x,y,z,ry,{...mo,hurt,lamp:Math.max(.001,lamp)});if(man.pl)man.pl.distance=9;lg.visible=lg2.visible=!out;
const near=out?sm(e(17.7)/6)*.52:0,R0=out?0:.9*lamp;EY.forEach((g,i)=>{const[a,d,h,s,w]=g.q,D=lp(d,2.1+s*.9,near*1.75>1?1:near*1.75)+R0*(1.2+s),A=a+.08*Math.sin(t*.5+w*9)+(i%2?.12:-.12)*near,cx=out||N2?x:0;const px=cx+Math.cos(A)*D,pz=(out?z:0)+Math.sin(A)*D;g.position.set(px,h+.04*Math.sin(t*1.3+i),pz);g.lookAt(cam.position);const bl=((t*.35+s*3)%1)<.045?.08:1,on_=(t<2.4?cl((t-(-.4)-i*.07)/.12):1)*(1-sm((t-28.4)/1.6))*(t>25.1&&t<28.4?.55:1)*(t>2.4&&t<7?.75:1);g.scale.set(1,bl,1);g.visible=on_>.02;g.m.opacity=on_;g.G.position.copy(g.position);g.G.material.opacity=.38*on_*bl;g.G.scale.setScalar(1.25)});
SNP.forEach(q=>jolt(t,q,.10,9));jolt(t,17.7,.22,6);drop(t);flakes(t,x,0,0,.5);sun(x,0,z,dn,-6,17,9);
if(t<2.4)look([.7,1.35,5.6-.18*t],[.05,1.25,0],50);
else if(t<4.75)look([-1.5,1.75,3.4],[.25,1.35,-.4],50);
else if(t<7.1)look([1.1,1.45,4.6],[.05,1.05,0],50);
else if(t<9.1)look([Math.min(x+1.6,2.6),1.5,z+4.9],[x+.2,1.15,z],52);
else if(t<11.15)look([x-1.7,1.5,z+4.6],[x+.1,1.15,z-.2],50);
else if(t<13.3)look([x+1.2,1.4,z+5.2],[x-.1,1.15,z],52);
else if(t<15.4)look([x-1.5,1.6,z+5.4],[x+.1,1.1,z],52);
else if(t<17.8)look([x+.8,1.55,z+3.9],[x,1.2,z],48);
else if(t<20)look([x+.3,1.3,z+6.2],[x,1.1,z],50);
else if(t<25.1)look([x-.7+.05*e(20),1.45,z+5.2-.12*e(20)],[x,.95,z],50);
else if(t<29.7)look([.7,1.35,5.0-.08*e(25.1)],[-.75,.95,0],48);
else{const k=sm(e(29.7)/4);look([.8-.2*k,1.6,5.8-.6*k],[-.7,1.2,0],48)}}
}
