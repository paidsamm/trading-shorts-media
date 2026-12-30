# story first, trading only in the last ten seconds. Reads v1/ep_*.js, writes ep_*.js
import re
L=open('v1/mklib.py').read()
def r1(s,a,b,n=1):
    assert s.count(a)>=1,a[:100]
    return s.replace(a,b)
L=r1(L,"TX=[];OF=999;\n","TX=[];OF=999;\nlet REV=0;const HOMES=[];\n")
L=r1(L,"m.visible=u>0&&u<L&&t<cut+(a[6]?9:0);if","m.visible=false;if")
L=r1(L,"g.desk=D;g.up=","g.desk=D;HOMES.push(g);g.up=")
L=r1(L,"const hideSnowWorld=","""// two-line caption pinned to the picture
const capM=(a,b,col)=>{const c=ctex(1080,470),g=c.g;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const F=(s,y,z,cl_)=>{g.font=`400 ${z}px Anton`;const w=g.measureText(s).width;if(w>990){z*=990/w;g.font=`400 ${z}px Anton`}g.lineWidth=z*.20;g.strokeStyle='#0a0c16';g.strokeText(s,540,y);g.fillStyle=cl_;g.fillText(s,540,y)};F(a,118,118,'#ffffff');F(b,318,205,col=='r'?'#ff4a5c':'#3df0b0');c.t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(1,470/1080),new T.MeshBasicMaterial({map:c.t,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false}));m.renderOrder=40;m.visible=false;S.add(m);return m};
// clips: [from,to,source start,speed]. everything from the first clip on shows the trading labels
const reveal=(clips,caps)=>{const s0=scene,st=clips[0][0],C=caps.map(a=>({a,m:capM(a[2],a[3],a[4])}));window.CUTS=window.CUTS.filter(c=>c<st||c>=G2-.01).concat(clips.map(a=>a[0]),[G2]);scene=t=>{let u=t;REV=t>=st?1:0;clips.forEach(a=>{if(t>=a[0]&&t<a[1])u=a[2]+(t-a[0])*a[3]});HOMES.forEach(h=>h.desk.visible=!!REV);s0(u);if(REV)shake*=.2;cam.updateMatrixWorld(true);C.forEach(({a,m})=>{const q=t-a[0];m.visible=q>=0&&t<a[1];if(!m.visible)return;const hh=Math.tan(cam.fov*PIx/360),hw=hh*W/H,k=bk(cl(q/.16));m.quaternion.copy(cam.quaternion);m.position.set(0,-hh*.42,-1).applyMatrix4(cam.matrixWorld);m.scale.setScalar(2*hw*.94*(.55+.45*k));m.material.opacity=cl(q/.08)*cl((a[1]-t)/.12)})}};
const near=(o,s)=>o-Math.round((o-s)/BP)*BP;// same place in the beat
const hideSnowWorld=""")
open('mklib.py','w').write(L)
def rd(n):return open(f'v1/ep_{n}.js').read()
def wr(n,s,f1,f2,oth,c):
    i=s.rindex('}')
    R0='K_(22)';M='K_(24.5)';E='K_(27)'
    s=s[:i]+f"reveal([[{R0},{M},near({R0},{f1}),1],[{M},{E},near({M},{f2}),1],[{E},G2,{oth[0]},{oth[1]}]],[[{R0}+.10,{E}-.02,...{c[0]}],[{E}+.10,G2,...{c[1]}],[K32+.45,99,...{c[2]}]]);\n"+s[i:]
    open(f'ep_{n}.js','w').write(s)
# ---- anchor
s=rd('anchor')
s=r1(s,"tagM.draw(v);","tagM.draw(v);tagM.visible=false;")
s=r1(s,"SG_.forEach((g,i)=>{g.rotation.z=.05*Math.sin(t*1.4+i);g.visible=","SGN.forEach(g=>g.visible=false);SG_.forEach((g,i)=>{g.rotation.z=.05*Math.sin(t*1.4+i);g.visible=false&&(")
s=r1(s,"t<XC||t>DROP&&t<GAP});","t<XC||t>DROP&&t<GAP)});")
wr('anchor',s,'2.5','7.5',('b2+.34','.85'),["['THE ANCHOR IS','A LOSING TRADE','r']","['THE LONGER YOU HOLD','THE HEAVIER IT GETS','r']","['TAKE THE SMALL LOSS','AND LET GO','g']"])
# ---- puppet
s=rd('puppet')
s=r1(s,"g.cap=c;return g","g.cap=c;g.tx=t;return g")
s=r1(s,"SCI.add(t)}","SCI.add(t);SCI.tx=t}")
s=r1(s,"const VAL=[[0,'$5,000']","const bar=txt(4.65,2.1,200,(g,w,h,k,bg)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=16;g.beginPath();g.roundRect(w*.10,h*.26,w*.76,h*.48,34);g.stroke();g.fillStyle='#fff';g.fillRect(w*.875,h*.40,26,h*.20);const n=Math.ceil(k*5);g.fillStyle=k>.55?'#22d69a':k>.25?'#ffb347':'#ff3a50';for(let i=0;i<n;i++){g.beginPath();g.roundRect(w*(.125+i*.144),h*.33,w*.118,h*.34,16);g.fill()}});BD.add(bar);\nconst VAL=[[0,'$5,000']")
s=r1(s,"if(t<OT)bd.draw(","bd.visible=t>=K32;bar.visible=t<K32;SCI.tx.visible=!!REV;BTN.forEach(g=>g.tx.visible=!!REV&&t<OT);{const n=VAL.filter(a=>t>=a[0]).length-1;bar.draw(t<OT?Math.max(0,1-n/9):1,t<OT?(t>=XC?'#3a0611':'#0b0e20'):'#0a3a2a')}if(t<OT)bd.draw(")
s=r1(s,"t>=GAP&&t<OT&&i<4)m.visible=false","t>=GAP&&t<OT&&i<4||!REV)m.visible=false")
wr('puppet',s,'2.5','4.7',('e2+.1','1.2'),["['THE STRINGS ARE','YOUR EMOTIONS','r']","['WHEN THEY PULL','YOU CLICK','r']","['YOUR RULES','CUT THE STRINGS','g']"])
# ---- chase
s=rd('chase')
s=r1(s,"cO_.scale.set(1,len+wu+wd,1);","cO_.scale.set(REV?1:1e-4,len+wu+wd,REV?1:1e-4);")
s=r1(s,"LNe.visible=lvl.visible=t>XC+.8&&t<K_(4);","LNe.visible=t>XC+.8&&t<K_(4);lvl.visible=LNe.visible&&!!REV;")
s=r1(s,"TG.visible=","TG.visible=!!REV&&")
s=r1(s,"const HM=home(6);","""const HM=home(6);
// the thing everyone runs after
const STR=grp(),stG=(()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PIx/5+PIx/2,r=i%2?.125:.27;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelSegments:4});g.translate(0,0,-.035);return g})();{const m=new T.Mesh(stG,new T.MeshStandardMaterial({color:'#ffc93c',roughness:.25,metalness:.35,emissive:'#ffae00',emissiveIntensity:.75}));m.castShadow=true;STR.add(m)}const STW=glow('#ffd35c',2.0,.55),STL=new T.PointLight('#ffcf5a',5,5,1.4);S.add(STL);const TRL=[...Array(14)].map(()=>glow('#ffd35c',.3,0));
const stP=t=>{const w=a=>.09*Math.sin(t*a);if(t<XC+.1){const u=t+.16,p=Apos(Math.min(u,XC));return V3(p.x+.95+.10*Math.sin(t*2.3),lp(Apos(t).y,p.y,.5)+2.02+w(5),.22)}const a=V3(XT+.95,Hh(NA-1)+2.1,.22);if(t<b1)return a.add(V3(2.2*ei((t-XC-.1)/.6),3.5*ei((t-XC-.1)/.6),0));const q=V3(XG+.62+.5*Math.sin(t*.9),2.75+.18*Math.sin(t*1.6),-.75),n=V3(X0+.1,topR(0,t)+2.15,.1);if(t<b4)return q;if(t<DROP){const k=sm((t-b4)/2.3),m=V3(XG+.75,2.05+w(2.2),.05);return q.lerp(m,k).lerp(n,sm((t-18.1)/1.2))}const p=t<OT?Rpos(t):t<LND?{x:lp(XL,HX-.15,cl((t-OT)/(LND-OT))),y:YT+4*1.35*cl((t-OT)/(LND-OT))*(1-cl((t-OT)/(LND-OT)))}:{x:HX,y:YT};const L_=sm((t-LND)/.8);return V3(p.x+lp(.62,.34,L_),p.y+lp(1.75,2.2,L_)+w(3),lp(.42,.15,L_))};
const star=t=>{const p=stP(t);STR.position.copy(p);STR.rotation.set(0,t*2.6,.12*Math.sin(t*3));STR.scale.setScalar(1.0+.12*hit(t));STW.position.copy(p);STL.position.copy(p).add(V3(0,0,.4));TRL.forEach((m,i)=>{const d=.05+i*.045,a=stP(t-d);m.position.copy(a);m.scale.setScalar(.34*(1-i/14));m.material.opacity=a.distanceTo(p)>.05&&a.distanceTo(p)<4?.42*(1-i/14):0})};""")
s=r1(s,"drp(t);CF(t,K32,HX,YT,0);","drp(t);star(t);CF(t,K32,HX,YT,0);")
wr('chase',s,'2.5','8.0',('e2+.2','1.25'),["['THE STAR IS','A MOVE YOU MISSED','r']","['CHASE IT','AND YOU BUY THE TOP','r']","['WAIT FOR YOUR SPOT','LET IT COME TO YOU','g']"])
# ---- boulder
s=rd('boulder')
s=r1(s,"p.visible=t<b3});note.h.visible=t>=b3;","p.visible=false});note.h.visible=false;")
s=r1(s,"FB.forEach((b,i)=>{b.visible=false});","FB.forEach((b,i)=>{b.visible=false;b.p.forEach(p=>p.visible=!!REV)});")
s=r1(s,"m.draw(1);m.position.set(0,3.05,-.06);m.rotation.y=PIx;BE.add(m)}","m.draw(1);m.position.set(0,3.05,-.06);m.rotation.y=PIx;BE.add(m);const c=txt(4.6,.85,200,(g,w,h)=>{const n=16,z=w/n;for(let i=0;i<n;i++)for(let j=0;j<3;j++){g.fillStyle=(i+j)%2?'#15131c':'#ffffff';g.fillRect(i*z,j*h/3,z+1,h/3+1)}});c.draw(1);c.position.copy(m.position);c.rotation.y=PIx;BE.add(c);BE.a=m;BE.b=c}")
s=r1(s,"BE.visible=t<XC+.6;","BE.visible=t<XC+.6;BE.a.visible=!!REV;BE.b.visible=!REV;")
wr('boulder',s,'2.5','4.75',('XC-.38','1.0'),["['THE BOULDER IS','YESTERDAY’S LOSS','r']","['TRY TO WIN IT BACK','AND IT CRUSHES YOU','r']","['LEAVE IT THERE','START FRESH','g']"])
# ---- key
s=rd('key5')
s=r1(s,"const barM=","const BA=[],BB_=[],stl=std('#8a97bd',.42,{metalness:.35});const barM=")
s=r1(s,"inst(new RB(.17,1,.17,2,.02),barM,BR,W1);inst(new T.BoxGeometry(.045,1,.045),barM,BS,W1);","BA.push(inst(new RB(.17,1,.17,2,.02),barM,BR,W1),inst(new T.BoxGeometry(.045,1,.045),barM,BS,W1));BB_.push(inst(new T.CylinderGeometry(.045,.045,1,14),stl,BS,W1));")
s=r1(s,"for(let k=0;k<n;k++){box(.17,1.55+.3*Math.sin(k*2.1),.17,barM,0,1.45+.15*Math.sin(k*1.7),z0+k*.42,g,.02);box(.045,3.1,.045,barM,0,1.55,z0+k*.42,g,.01)}","for(let k=0;k<n;k++){BA.push(box(.17,1.55+.3*Math.sin(k*2.1),.17,barM,0,1.45+.15*Math.sin(k*1.7),z0+k*.42,g,.02),box(.045,3.1,.045,barM,0,1.55,z0+k*.42,g,.01));BB_.push(cyl(.045,.045,3.1,stl,0,1.55,z0+k*.42,g,14))}")
s=r1(s,"const mon=txt(.95,.62,300,(g,w,h)=>{g.fillStyle='#10204a';g.fillRect(0,0,w,h);","const mon=txt(.95,.62,300,(g,w,h,v)=>{g.fillStyle='#10204a';g.fillRect(0,0,w,h);if(!v){g.fillStyle='#6fa8ff';g.fillRect(10,10,w-20,h-20);return}")
s=r1(s,"q.rotation.y=r;g.add(q)});","q.rotation.y=r;q.visible=false;g.add(q)});")
s=r1(s,"WIN.visible=t>=K32;W2.sg.visible=t<K32;","WIN.visible=t>=K32;W2.sg.visible=false;BA.forEach(m=>m.visible=!!REV);BB_.forEach(m=>m.visible=!REV);mon.draw(REV);KEY.tag.visible=KEY.tag.visible&&!!REV;")
wr('key5',s,'3.0','7.5',('e2+.05','1.2'),["['THE CELL IS','OVERTRADING','r']","['LOOK CLOSER','THEY ALL HAVE THE KEY','r']","['THE KEY IS','FOLLOWING YOUR RULES','g']"])
