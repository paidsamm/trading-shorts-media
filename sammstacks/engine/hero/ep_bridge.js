const BL=24,dk=x=>-1.35*Math.sin(PIx*cl(x/BL)),wob=(x,z)=>.5*Math.sin(z*.55+x*.1)+.35*Math.sin(z*1.4+1)+.2*Math.sin(z*3.1);
const hf=(x,z)=>{const e=Math.max(sm((-x+wob(x,z)*.8+.1)/1.6),sm((x-BL+wob(x,z+9)*.8+.1)/1.6),sm((-z-34+x*.1)/8)),b=-36+2*hN(x,z);let y=lp(b,0,Math.pow(e,.55));if(e>.02&&e<.98)y+=1.4*Math.sin(z*1.7+y*.5)*e*(1-e)*2;return y+(e>.95?.10*hN(x*1.4,z*1.4)*sm(Math.max(-x,x-BL,-z-36)/3)+.02:0)};
terr(hf,-26,50,-56,16,300,260);
{const L=[],r=rnd(5);for(let i=0;i<34;i++)L.push(i<14?[-3.5-r()*14,-3-r()*20,.9+r()]:i<26?[BL+4+r()*14,-4-r()*18,.9+r()]:[r()*30-4,-42-r()*8,1.2+r()]);forest(L,hf)}cabin(31,.1,-4.6);
let riverT;const riv=new T.Mesh(new T.PlaneGeometry(60,80),(()=>{const c=ctex(512,512),g=c.g,r=rnd(4);g.fillStyle='#040c22';g.fillRect(0,0,512,512);for(let i=0;i<120;i++){g.strokeStyle=`rgba(90,140,230,${.05+.14*r()})`;g.lineWidth=1+r()*4;g.beginPath();const x=r()*512,y=r()*512;g.moveTo(x,y);g.bezierCurveTo(x+(r()-.5)*40,y+40,x+(r()-.5)*40,y+90,x+(r()-.5)*30,y+130);g.stroke()}c.t.needsUpdate=true;c.t.wrapS=c.t.wrapT=T.RepeatWrapping;c.t.repeat.set(3,2);riverT=c.t;return new T.MeshBasicMaterial({map:c.t,fog:false})})());riv.rotation.x=-PIx/2;riv.position.set(12,-33,-14);S.add(riv);const mist=[...Array(12)].map((_,i)=>{const g=glow('#6f8fe0',20+i%3*8,.10);g.position.set(2+i*1.9,-17-(i%4)*3,-10-(i%5)*3);return g});
// bridge
const wd=pbr('wood',.8,.25,{color:'#c8a48c',ns:1.4}),rp_=pbr('cloth',1,30,{color:'#a88b66',ns:1.6}),NP=55,px=i=>.25+i*.458,plk=[...Array(NP)].map((_,i)=>{const r=rnd(i+3),b=box(.36,.055,1.25+.08*r(),wd,px(i),dk(px(i))-.03,0,S,.015);b.ry=(r()-.5)*.05;return b});
const BR={9:.6,13:3.2,15:4.6,17:5.4,20:8.6,22:9.0,23:9.4,25:9.9,27:10.4};for(let i=8;i<33;i++)if(!(i in BR))BR[i]=11.0+(i-8)*.045+(i%3)*.12;
const rope=(z,h,rr,sag)=>{const P=[...Array(41)].map((_,i)=>{const x=-1+i*(BL+2)/40;return new T.Vector3(x,dk(x)+h-sag*Math.sin(PIx*cl(x/BL)),z)});const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),160,rr,8),rp_);m.castShadow=true;S.add(m)};[-.62,.62].forEach(z=>{rope(z,-.08,.03,0);rope(z*1.08,1.05,.026,.12)});
inst(new T.CylinderGeometry(.011,.011,1.08,6),rp_,[...Array(60)].flatMap((_,i)=>{const x=.2+i*.4;return[-1,1].map(s=>[[x,dk(x)+.46-.06*Math.sin(PIx*x/BL),s*.645],[s*.04,0,(i%2?.16:-.16)],1])}));
[[-1],[BL+1]].forEach(([x])=>[-1,1].forEach(s=>{cyl(.13,.16,2.0,pbr('wood',1,2,{color:'#a88474'}),x,.75,s*.72,S,12);const c=ball(.15,snM,x,1.78,s*.72);c.scale.y=.5}));
const drop=dropper([[.62,4.9,dk(4.9),0,5,-60],[3.3,6.3,dk(6.3),0,5,-60],[4.7,7.8,dk(7.8),0,6,-60],[5.5,8.6,dk(8.6),0,6,-60],[8.7,12,dk(12),0,8,-60],[9.5,13,dk(13),0,8,-60],[10.4,14.2,dk(14),0,9,-60]]);
const KX=[[0,4.1],[.62,4.75],[2.6,5.7],[4.8,7.9],[6.8,9.9],[11,15.3],[11.6,15.75],[29.7,15.75],[30.7,16.75],[32.6,16.75],[33.6,17.7],[34.69,17.9],[34.7,21.6],[37.2,24.6],[38.6,25.6],[60,25.65]];
TX=[[.25,2.4,'He lost one [plank.]'],[2.75,4.6,'So he sped up.'],[4.9,6.5,'Lost [three.]'],[6.8,8.5,'So he ran.'],[8.8,10.7,'Lost [nine.]'],[11.3,13.6,'Now he can’t|go back.'],[16.2,18.6,'Every plank is|a [losing trade.]'],[19.0,21.3,'Running never|put one back.'],[21.7,23.6,'So he stopped.'],[24.0,26.0,'Took a breath.'],[26.6,29.2,'Looked for one|[solid plank.]'],[29.9,31.8,'One good step.'],[32.2,34.3,'Then he [waited.]'],[34.9,37.3,'That’s how you|cross a [drawdown.]'],[37.8,41.2,'Save this for the next time|you want to [win it back.]']];OF=41.7;
const G1=glow('#ffc45e',1.6,0);
scene=t=>{const dn=sm((t-33.5)/6);night(dn,22,100);let x=walk(t,KX),s=spd(t,KX),ph=x*PIx/(s>1.3?.95:.66),am=cl(s/1.0),run_=cl((s-.8)/.5);const on=x>.1&&x<BL-.1;
const stum=e01(t,.62,1.3,.1,.5),pant=e01(t,11.8,23,.4,1);let y=x<25.35?(x>0?dk(x):0)+.02+.10*sm((x-24.4)/.9):Math.max(hf(x,0),.05)+.02;if(x<.1)y=hf(x,0)+.02;y-=.16*stum;
const hurt=t<11?[[0,.10],[.62,.2],[3.3,.32],[5.5,.46],[8.7,.6],[10.6,.85],[11,.9]].reduce((a,b,i,A)=>i&&t>=A[i-1][0]?lp(A[i-1][1],b[1],sm((t-b[0]+.4)/.4)):a,.1):lp(.92,.18,sm((t-22)/15));
const sway=.03*Math.sin(t*1.5);act(t,x,y,0,PIx/2+(e01(t,11.5,13.6)*.9)-1.15*sm((t-39)/.9),{ph,am,lean:.16*run_+.05*pant,crouch:.7*stum+.12*pant*Math.abs(Math.sin(t*2.6)),bal:.5*stum+.3*am+.15,nod:.2*stum+.35*e01(t,14,20)+.12*e01(t,26.5,33.5),roll:sway*(on?1:0),turn:e01(t,11.3,13.4)*.5,hurt});if(on&&run_>0)jolt(t,Math.floor(t*3)/3,.05*run_,12);
plk.forEach((b,i)=>{const X0=px(i),T0=BR[i];let Y=dk(X0)-.03,e=T0!=null?t-T0:-1;const nr=on?Math.max(0,1-Math.abs(X0-x)/.6):0;b.visible=e<3.2;b.position.set(X0,Y-.035*nr-(e>0?4.9*e*e:0),(e>0?.25*e*((i%2)-.5):0));b.rotation.set(sway*.4+(e>0?e*(2+(i%3)):0),b.ry,e>0?e*(1.5-(i%4)):.0);b.material=wd});
[.62,3.3,4.7,5.5,8.7,9.4,10.4,11.1].forEach((q,i)=>jolt(t,q,.12+.03*i,8));drop(t);const gk=e01(t,27,30.6,.6,.4)+0;G1.position.set(16.9,dk(16.9)+.05,0);G1.material.opacity=.55*gk;
riverT.offset.y=t*.02;mist.forEach((m,i)=>{m.position.x=2+i*1.9+1.5*Math.sin(t*.12+i);m.material.opacity=.09*(1-.4*dn)});flakes(t,x,y-2,0);sun(x,y,0,dn,8,18,9);
const e=a=>t-a;
if(t<2.6)look([x+2.9,y+.55,4.3-.12*t],[x+.1,y+1.28,0],48);
else if(t<4.75)look([x+.2,y+1.4,6.6],[x+.1,y+1.35,0],44);
else if(t<6.7)look([x+1.6,y-1.6,4.2],[x-.3,y+1.35,0],50);
else if(t<8.7)look([x+3.6,y+1.6,1.7],[x-.4,y+1.45,0],50);
else if(t<11)look([x-1.5+.3*e(8.7),y+2.2,17],[x-2.2,y-1.4,0],46);
else if(t<13.8)look([x+3.4,y+2.5,2.1],[x-4,y+.35,-.2],52);
else if(t<16.1){const k=sm(e(13.8)/2.2);look([x-.6,y+6.5-k*1.2,1.2],[x-2.2,y-8,-.8],54)}
else if(t<21.5)look([x+.5-.18*e(16.1),y-2.5,15.5-.25*e(16.1)],[x-2.6,y+2.4,0],46);
else if(t<26.4)look([x+2.0,y+1.72,2.3-.09*e(21.5)],[x+.05,y+1.72,0],46);
else if(t<29.6)look([x-2.3+.12*e(26.4),y+2.3,1.7],[x+2.4,y+.5,-.1],50);
else if(t<34.7)look([x+1.4,y+.75,5.6-.12*e(29.6)],[x+.1,y+1.35,0],45);
else if(t<37.6)look([x+4.6,1.9,6.6],[x-.6,1.25,-.8],47);
else{const k=sm(e(37.6)/3);look([BL+.9-.2*k,1.75,9.2-1.2*k],[BL+2.75,2.0,-1],46)}}
}
