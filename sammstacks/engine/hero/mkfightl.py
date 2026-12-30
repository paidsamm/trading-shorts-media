import re,base64
exec(open('mkfight.py').read().replace("open('ep_fight.js','w').write(A.replace('IK3',ik3))",""))
s=A.replace('IK3',ik3)
def R(a,b,n=None):
    global s
    c=s.count(a);assert c>=1 and (n is None or c==n),(c,a[:90])
    s=s.replace(a,b)
# ---- timeline
R("cB=K_(-13),cC=K_(-9.5),cD=K_(-6.4),cE=K_(-5),cE2=K_(-3.4),cF=K_(-2)","cB=K_(-33.5),cB2=K_(-28.5),cB3=K_(-24.5),cC=K_(-21.5),cD=K_(-18.4),cE=K_(-15.5),m2=13.05,m3=14.95,m4=15.85,m5=17.0,cG=K_(-4),cF=K_(-2),LA=K_(-18.5)",1)
R("window.CUTS=[cB,cC,cD,cE,cE2,cF,","window.CUTS=[cB,cB2,cB3,cC,cD,cE,m2,m3,m4,m5,cG,cF,",1)
i=s.index("const PU=[[");j=s.index("[1,'O','R','hook','miss','FOMO']")
s=s[:i]+"""const PU=[[-35,'O','R','hook','head','GREED'],[-34,'M','R','jab','miss'],[-33,'O','L','hook','head','FOMO'],[-32,'O','R','cross','head','REVENGE'],[-31,'O','L','hook','body','NO STOP'],[-30,'M','L','jab','miss'],[-29,'O','R','hook','head','TILT'],[-28,'O','L','cross','head','NO PLAN'],[-27,'O','R','hook','body','BOREDOM'],[-26,'O','L','hook','head','TOO BIG'],[-25,'M','R','jab','miss'],[-24,'O','R','cross','head','CHASING'],[-23,'O','L','hook','head','OVERTRADING'],[-22,'O','L','hook','body','NO SLEEP'],[-20,'O','R','upper','head','ONE MORE TRADE'],
"""+s[j:]
R("const X1=K_(-8),","const X1=K_(-20),",1)
i=s.index("mX=trk([[0,-.62]");j=s.index("[cF,-1.45]");s=s[:i]+"mX=trk([[0,-.55],[K_(-35),-.80],[K_(-34.2),-.62],[K_(-33),-.90],[K_(-32),-1.02],[K_(-31),-.98],[K_(-30.2),-.78],[K_(-29),-1.02],[K_(-28),-1.12],[K_(-27),-1.02],[K_(-26),-1.14],[K_(-25.1),-.92],[K_(-24),-1.16],[K_(-23),-1.24],[K_(-22),-1.20],[K_(-21),-1.0],[X1,-1.0],"+s[j:]
i=s.index("oX=trk([[0,.50]");j=s.index("[X1-.15,.02]");s=s[:i]+"oX=trk([[0,.55],[K_(-35.6),.30],[K_(-34.4),.50],[K_(-33.4),.20],[K_(-32.4),.08],[K_(-31.4),.08],[K_(-30.3),.36],[K_(-29.4),.06],[K_(-28.4),-.03],[K_(-27.4),.0],[K_(-26.4),-.05],[K_(-25.2),.18],[K_(-24.4),-.08],[K_(-23.4),-.15],[K_(-22.4),-.12],[K_(-21.2),.12],"+s[j:]
R("mZ=trk([[0,.05],[K_(-12),-.10],","mZ=trk([[0,.05],[K_(-32),-.10],[K_(-29),.14],[K_(-26),-.10],[K_(-23),.10],",1)
R("[[0,.05],[K_(-15.2),.2],[K_(-14.5),.05],[K_(-9),.1],[DROP,.0]","[[0,.05],[K_(-35.2),.2],[K_(-34.5),.05],[K_(-28),.15],[K_(-24),.25],[K_(-21),.35],[X1,.1],[DROP,.0]",1)
R("oDk=trk([[0,.45],[K_(-9),.7],","oDk=trk([[0,.45],[K_(-24),.35],[K_(-21.2),.8],",1)
R("K_(-6.5)","LA")
R("sm((t-11.2)/(X1-11.2))","sm(t/X1)",1);R("lp(.18,.80,","lp(.12,.80,",1);R("sm((t-11)/4)","sm((t-3)/5)",1)
R("mem=t>=cE&&t<cF","mem=t>=cE&&t<cG",1)
# ---- big screen, referee, light
R("if(t<X1+.5)jumbo('vs',1);else if(t<cE)jumbo('ct',Math.min(10,4+Math.floor(e(X1+.5)/BP*1.0)));else if(t<DROP)jumbo('ct',t<cF+.55?8:9)","if(t<X1+.6)jumbo('vs',t<cB2?1:t<cB3?2:3);else if(t<cE)jumbo('ct',Math.min(3,1+Math.floor(e(X1+.75)/.62)));else if(t<DROP)jumbo('ct',t<cG+.55?6:t<cF?7:t<cF+.55?8:9)",1)
R("t>X1+.6&&t<cE||t>=cF&&t<DROP","t>X1+.6&&t<cE||t>=cG&&t<DROP",1)
R("X=t<cE?-.75:-2.45,Z=t<cE?-1.30:-1.25,ry=t<cE?-.8:1.0","X=t<cF?-.75:-2.45,Z=t<cF?-1.30:-1.25,ry=t<cF?-.8:1.0",1)
R("fl(t,cE,.35);","fl(t,cE,.35);fl(t,cG,.25);",1)
# ---- waking up on the floor
R("hy:land>.25?.45*sm((land-.25)/.5):0}","hy:(land>.25?.45*sm((land-.25)/.5):0)*(1-sm(e(cG+.35)/.35)),lk:0};{const w=sm(e(cG+.40)/.55);MO.hn+=.55*w;MO.lean+=.16*w}",1)
R("a.lerp(g2,sm(k*1.4-.4)),V3(-.2,.6,-s*.8),1)})}}\nif(!fall)","a.lerp(g2,sm(k*1.4-.4)).lerp(V3(cp.x+.42,.30+.05*Math.sin(t*9),cp.z-s*.42),t>cG?sm(e(cG+.45)/.4)*(i?1:.35):0),V3(-.2,.6,-s*.8),1)})}}\nif(!fall)") if "a.lerp(g2,sm(k*1.4-.4)),V3(-.2,.6,-s*.8),1)})}}\nif(!fall)" in s else R("a.lerp(g2,sm(k*1.4-.4)),V3(-.2,.6,-s*.8),1)","a.lerp(g2,sm(k*1.4-.4)).lerp(V3(cp.x+.42,.30,cp.z-s*.42),t>cG?sm(e(cG+.45)/.4)*(i?1:.35):0),V3(-.2,.6,-s*.8),1)")
# ---- the notebook
FT=base64.b64encode(open('/tmp/f/package/files/permanent-marker-latin-400-normal.woff2','rb').read()).decode()
i=s.index("const BK=grp(ME)");j=s.index("// ---- who hits who")
NB=r'''{const f=new FontFace('Mark','url(data:font/woff2;base64,FONT)');await f.load();document.fonts.add(f)}
const LN=[[12.35,.62,'RISK SMALL'],[13.18,.78,'DISCIPLINE'],[14.12,.66,'STOP FIRST'],[15.02,.62,'PATIENCE'],[15.92,.62,'STUDY DAILY']],NW=.36,NH=.47,NX=.205,NZ=-.36,NY=1.004;
const nbM=(c)=>new T.MeshStandardMaterial({map:c.t,roughness:.9}),nR=ctex(900,1175),nL=ctex(900,1175),paper=g=>{g.fillStyle='#fdf8ea';g.fillRect(0,0,900,1175);g.strokeStyle='#c9d6ee';g.lineWidth=3;for(let y=250;y<1150;y+=60){g.beginPath();g.moveTo(40,y);g.lineTo(860,y);g.stroke()}};
{const g=nL.g;paper(g);const r=rnd(6);let y=640;g.fillStyle='#17203c';g.font='400 92px Mark';g.textAlign='center';g.fillText('MY SETUP',450,150);for(let i=0;i<13;i++){const u=r()>.32,h=40+r()*80,y2=y+(u?-h:h*.6);g.fillStyle=u?'#12a570':'#d3122c';g.fillRect(70+i*58,Math.min(y,y2),36,Math.abs(y2-y)+8);g.fillRect(85+i*58,Math.min(y,y2)-24,6,Math.abs(y2-y)+56);y=y2}g.strokeStyle='#e08a1a';g.lineWidth=9;g.setLineDash([26,18]);g.beginPath();g.moveTo(60,800);g.lineTo(840,800);g.stroke();g.setLineDash([]);g.fillStyle='#e08a1a';g.font='400 74px Mark';g.fillText('STOP HERE',450,890);nL.t.needsUpdate=true}
{const BK=grp(ME),cv=box(NW*2+.10,.022,NH+.05,new T.MeshStandardMaterial({color:'#0f7a55',roughness:.6}),.0,NY-.022,NZ,ME,.008);[[nL,-1],[nR,1]].forEach(([c,k])=>{const p=new T.Mesh(new T.PlaneGeometry(NW,NH),nbM(c));p.rotation.x=-PIx/2;p.position.set(k*(NW/2+.004),NY,NZ);p.receiveShadow=true;ME.add(p)});for(let i=0;i<9;i++){const r=tor(.014,.0028,met('#c9cfe4'),0,NY+.002,NZ-.20+i*.05,ME);r.rotation.y=0}}
const LY=i=>300+i*178,LW=[];{const g=nR.g;LN.forEach((l,i)=>{let z=128;g.font=`400 ${z}px Mark`;const w=g.measureText(l[2]).width;if(w>740)z*=740/w;g.font=`400 ${z}px Mark`;LW[i]=[g.measureText(l[2]).width,z]})}
let nS=-1;const note=t=>{const q=Math.round(cl(t,12,17)*60);if(q==nS)return;nS=q;const g=nR.g;paper(g);g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#17203c';g.font='400 96px Mark';g.fillText('MY RULES',235,140);LN.forEach((l,i)=>{const k=cl((t-l[0])/l[1]),y=LY(i);if(k<=0)return;g.save();g.beginPath();g.rect(60,y-150,80+(LW[i][0]+20)*k,210);g.clip();g.fillStyle='#0c8f5c';g.font=`400 ${LW[i][1]}px Mark`;g.fillText(l[2],90,y);g.restore();const u=cl((t-l[0]-l[1]-.03)/.13);if(u>0){g.strokeStyle='#e0243c';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(90,y+26);g.lineTo(90+LW[i][0]*u,y+20+6*Math.sin(u*3));g.stroke();g.lineCap='butt'}});nR.t.needsUpdate=true};
// where the pen tip is on the page, in canvas pixels, and how far it is lifted
const penAt=t=>{let a=[90,LY(0)-40,1];for(let i=0;i<LN.length;i++){const l=LN[i],e0=l[0],e1=l[0]+l[1],e2=e1+.03,e3=e2+.13,y=LY(i);if(t<e0){const u=sm((t-(e0-.18))/.18);return[lp(a[0],90,u),lp(a[1],y-40,u),lp(a[2],0,u)+.6*Math.sin(PIx*u)]}if(t<e1){const k=(t-e0)/l[1],n=l[2].length;return[90+LW[i][0]*k+10*Math.sin(k*n*PI2),y-46+44*Math.sin(k*n*PI2*1.0+1),.0]}if(t<e2)return[lp(90+LW[i][0],90,(t-e1)/.03),y+22,.5];if(t<e3)return[90+LW[i][0]*(t-e2)/.13,y+22,0];a=[90+LW[i][0],y+22,.8*sm((t-e3)/.12)]}return a};
const penP=t=>{const a=penAt(t);return V3(.004+a[0]/900*NW,NY+.002+.035*a[2],60+NZ-NH/2+a[1]/1175*NH)};
const PEN=grp();{const a=cyl(.0085,.0085,.17,new T.MeshStandardMaterial({color:'#12141c',roughness:.35}),0,.115,0,PEN,16),b=cyl(.0088,.002,.032,new T.MeshStandardMaterial({color:'#ffc247',metalness:.6,roughness:.3}),0,.016,0,PEN,16),c=cyl(.0092,.0092,.02,new T.MeshStandardMaterial({color:'#ffc247',metalness:.6,roughness:.3}),0,.205,0,PEN,16)}
'''.replace('FONT',FT)
s=s[:i]+NB+s[j:]
# ---- him at the desk
i=s.index("if(mem){MO={");j=s.index("else if(t<X1+.02||t>=cF)")
s=s[:i]+r'''if(mem){MO={t,x:0,z:60.38,ry:PIx,hip:.60};const nb=t>=m2&&t<m3||t>=m4&&t<m5;body(man,MS,MO);['L','R'].forEach((q,i)=>{B['hp'+q].rotation.set(-1.5,0,(i?-1:1)*.08);B['kn'+q].rotation.set(1.5,0,0);B['an'+q].rotation.set(0,0,0)});const up=sm(e(m5-.05)/.40),lk=.5+.5*Math.sin(t*1.1);B.spine.rotation.x=nb?.10:lp(.20,.10,up);B.chest.rotation.x=(nb?.06:lp(.20,.06,up))+.012*Math.sin(t*2.2);B.neck.rotation.set(lp(.26,-.20,up),0,0);B.head.rotation.set(lp(.34+.05*Math.sin(t*2.6),-.20,up),lp(-.10+.10*lk,0,up),0);man.g.updateMatrixWorld(true);note(t);const tp=penP(t),pd=V3(.34,.86,-.16).normalize();PEN.position.copy(tp);PEN.quaternion.setFromUnitVectors(V3(0,1,0),pd);const hp_=tp.clone().addScaledVector(pd,.060).add(V3(.006,.026,.080));ik(man,'R',hp_,V3(.75,-.6,.35),1);ik(man,'L',V3(-.25,NY+.075,59.86),V3(-.8,-.8,.3),1);board(cl((t-m5-.12)/.55)*5)}
'''+s[j:]
R("greed.g.visible=!mem;","greed.g.visible=!mem;PEN.visible=mem;man.m.hood.visible=man.m.hood.visible&&!(t>=m2&&t<m3||t>=m4&&t<m5);",1)
# ---- cameras
i=s.index("if(t<cB){const k=");j=s.index("else if(t<cF){const k=sm(W_(t,cE2,cF))");j=s.index("else if(t<DROP){const k=sm(W_(t,cF,DROP))")
s=s[:i]+r'''if(t<cB){const k=sm(W_(t,0,cB));p=[x-lp(1.15,1.35,k),lp(1.80,1.66,k),lp(1.0,1.45,k)];q=[o-.05,lp(1.78,1.66,k),-.1];f=lp(58,55,k)}
else if(t<cB2){const k=W_(t,cB,cB2);p=[mid+lp(.45,-.35,sm(k)),1.35+bob,lp(3.75,3.25,k)];q=[mid,1.38,0];f=50}
else if(t<cB3){const k=W_(t,cB2,cB3);p=[o+lp(1.05,1.40,k),lp(2.05,1.75,k),lp(1.65,2.15,k)];q=[x+.18,lp(1.50,1.45,k),-.05];f=58}
else if(t<cC){const k=sm(W_(t,cB3,cC));p=[mid+lp(-1.75,.6,k),lp(1.0,1.35,k)+bob,lp(2.8,3.25,k)];q=[mid+.05,1.45,0];f=54}
else if(t<cD){const k=W_(t,cC,cD),s=sm(e(X1-.05)/.5);p=[lp(mid+.55,-1.35,s),lp(.62,.75,s),lp(3.1,3.7,s)];q=[lp(mid,-1.55,s),lp(1.55,.95,s),0];f=lp(58,54,s)}
else if(t<cE){const k=W_(t,cD,cE);p=[-3.50+.12*k,.86+.05*k,.62-.08*k];q=[-.55,lp(.78,.92,k),-.32];f=lp(70,66,k)}
else if(t<m2){const k=sm(W_(t,cE-.3,m2+.3));p=[lp(1.45,1.0,k),lp(2.10,1.90,k),lp(62.4,61.7,k)];q=[lp(.10,.10,k),lp(1.72,1.55,k),59.2];f=lp(52,50,k)}
else if(t<m3){const k=sm(W_(t,m2-.2,m3+.2));p=[lp(.17,.20,k),lp(1.70,1.66,k),lp(59.98,59.95,k)];q=[lp(.20,.215,k),1.0,lp(59.59,59.61,k)];f=lp(54,50,k)}
else if(t<m4){const k=sm(W_(t,m3-.2,m4+.2));p=[lp(-.62,-.45,k),lp(1.10,1.16,k),lp(59.0,59.05,k)];q=[.02,lp(1.33,1.36,k),60.2];f=lp(48,43,k)}
else if(t<m5){const k=sm(W_(t,m4-.2,m5+.2));p=[lp(.21,.17,k),lp(1.64,1.74,k),lp(59.98,60.0,k)];q=[lp(.215,.185,k),1.0,lp(59.68,59.64,k)];f=lp(51,54,k)}
else if(t<cG){const k=sm(W_(t,m5-.1,cG));p=[lp(.62,.42,k),lp(1.72,1.80,k),lp(62.1,61.5,k)];q=[-.05,lp(1.80,1.98,k),58.6];f=lp(50,46,k)}
else if(t<cF){const k=sm(W_(t,cG,cF));p=[lp(-3.46,-3.36,k),lp(.98,.90,k),lp(.30,.24,k)];q=[-.75,lp(.62,.78,k),-.22];f=lp(66,60,k)}
'''+s[j:]
R("mem?9:0") if 0 else None
R("lampL.intensity=mem?5:0","lampL.intensity=mem?(t>=m2&&t<m3||t>=m4&&t<m5?2.6:5):0",1)
# ---- the get up: one continuous move, back to feet in six tenths of a second
R("LA=K_(-18.5)","LA=K_(-18.5),G0=19.10,G1=19.70",1)
R("const kn=t<DROP&&t>=cF?1-sm(e(cF+.42)/.62):0,ws=","const kn=0,ws=",1)
R("if(t<X1+.02||t>=cF){const kn=t<DROP&&t>=cF?1-sm(e(cF+.42)/.62):0;if(t>=KO+.3","if(t<X1+.02||t>=G1){const kn=0;if(t>=KO+.3",1)
R("else if(t<X1+.02||t>=cF)","else if(t<X1+.02||t>=G1)",1)
R("hip:lp(lp(.915-.135*duck+bnc,1.0,calm*(1-0)),.50,kn)-.05*rM.b","hip:lp(lp(.915-.135*duck+bnc,1.0,calm*(1-0)),.50,kn)-.05*rM.b-(t>=G1&&t<21?.30*Math.exp(-(t-G1)*9)*Math.cos((t-G1)*9):0)",1)
R("lean:.16*(1-calm)","lean:(t>=G1&&t<21?.45*Math.exp(-(t-G1)*7):0)+.16*(1-calm)",1)
R("man.g.updateMatrixWorld(true)}\n// ---- his greed","man.g.updateMatrixWorld(true);if(t>=G0)kip(t)}\n// ---- his greed",1)
R("ik(man,q,a.lerp(g2,sm(k*1.4-.4)).lerp(","if(t>=G0){const u=t-G0,hd_=B.head.getWorldPosition(V3(0,0,0)),a1=V3(hd_.x-.02,Math.max(.12,hd_.y-.16),hd_.z-s*.30),b1=V3(cp.x+.52,cp.y+.10,cp.z-s*.34),gd=V3(hd_.x+.36-(i?.12:0),hd_.y-.04,hd_.z-s*.15),z0=V3(cp.x+.42,.30,cp.z-s*.42),g3=z0.lerp(a1,sm(u/.16)).lerp(b1,sm((u-.24)/.16)).lerp(gd,sm((u-.42)/.18));ik(man,q,g3,V3(-.5,-.5,-s*.8),1);return}ik(man,q,a.lerp(g2,sm(k*1.4-.4)).lerp(",1)
R("// put a fighter in a pose",r"""const KP=spl([[G0-.01,-1.86,.150,-1.571,-.72,1.18,-.05,.10,.12],[G0+.10,-1.92,.20,-1.86,-1.75,1.95,-1.55,1.85,.42],[G0+.20,-1.93,.27,-2.02,-2.05,1.70,-1.95,1.6,.50],[G0+.31,-1.80,.55,-1.60,-.85,.30,-.75,.28,.0],[G0+.43,-1.62,.86,-.85,-.10,.95,.10,1.05,-.42],[G0+.54,-1.47,.82,-.25,-.75,1.15,-.35,1.10,-.05],[G1,-1.39,.675,.0,-1.0,1.35,-.55,1.25,.58]]);
const kip=t=>{const B=man.B,[hx_,hy_,p,hl,kl,hr,kr,ln]=KP(Math.min(t,G1)),L=man.B.hip.rp.y*MS*.985;body(man,MS,{t,x:hx_-L*Math.sin(p),y:hy_-L*Math.cos(p),z:mZ(G1)*sm((t-G0)/.5),ry:PIx/2,pitch:p,hip:.985,lean:ln,hn:.35*Math.sin(PIx*cl((t-G0)/.6)),yaw:-.48*sm((t-G0-.35)/.25)});B.hpL.rotation.set(hl,0,.10);B.knL.rotation.set(kl,0,0);B.anL.rotation.set(-.15,0,0);B.hpR.rotation.set(hr,0,-.12);B.knR.rotation.set(kr,0,0);B.anR.rotation.set(-.15,0,0);man.g.updateMatrixWorld(true);const w=sm((t-G1+.17)/.16);if(w>0)['L','R'].forEach((q,i)=>{const f=foot(G1+.01,q,mXX,mZ,mFace,MS,a=>1);f.y=.102*MS;ik3(B['hp'+q],B['kn'+q],B['an'+q],f,V3(1,.15,i?-.8:-.1),w);const pq=B['kn'+q].getWorldQuaternion(new T.Quaternion()).invert();B['an'+q].quaternion.slerp(pq.multiply(QE(0,PIx/2+(i?-.85:-.15),0)),w);B['an'+q].updateMatrixWorld(true)})};
// put a fighter in a pose""",1)
R("jolt(t,LA,.16,8);","jolt(t,LA,.16,8);jolt(t,G0+.02,.05,12);jolt(t,G1-.03,.16,9);",1)
R("else if(t<DROP){const k=sm(W_(t,cF,DROP));p=[x+lp(1.35,1.30,k),lp(.60,.95,k),lp(2.35,2.45,k)];q=[x+.10,lp(.82,1.40,k),0];f=lp(46,52,k)}","else if(t<DROP){const k=sm(W_(t,G0,G1+.12));p=[lp(-1.85,-.95,k),lp(.48,.80,k),lp(3.3,2.95,k)];q=[lp(-2.0,-1.30,k),lp(.55,1.25,k),0];f=52}",1)
R("[[LA,-1.5,-.1,0,16,0]]","[[LA,-1.5,-.1,0,16,0],[G1-.03,-1.4,.0,0,14,0]]")
R("t<cG+.55?6:t<cF?7:t<cF+.55?8:9","t<cG+.55?6:t<cF?7:t<G0?8:9",1)
open('ep_fightl.js','w').write(s)
