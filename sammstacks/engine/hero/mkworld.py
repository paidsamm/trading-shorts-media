s=open('ice8.js').read();g=lambda a,b,o=0:s[s.index(a):s.index(b,s.index(a)+o)]
W=["""if(1){
const PIx=Math.PI,PI2=Math.PI*2,KIND={bridge:'C',fire:'C',sled:'C',wolf:'A',gate:'A'}[MODE]||'A',LANT={bridge:1,wolf:1}[MODE]||0;
R.toneMappingExposure=1.25;cam.far=220;cam.near=.05;const AM='#ffb347';let TX=[],OF=99,LB=null,BLK=0;
"""]
W.append(g("// --- sky","const au=["));W.append(g("const mts=()=>","mts();\n"));W.append("mts();\n")
W.append(g("const uvW=","// --- sculpted snow shore"));W.append(g("const hN=","edgeX=").rstrip(',')+";\nconst snM=pbr('snow',1,1,{ns:.9});\n")
W.append("const terr=(hf,x0,x1,z0,z1,nx,nz,m=snM,k=.3)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0,nx,nz);g.rotateX(-PIx/2);g.translate((x0+x1)/2,0,(z0+z1)/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,hf(p.getX(i),p.getZ(i)));g.computeVertexNormals();uvW(g,k);const q=new T.Mesh(g,m);q.receiveShadow=true;S.add(q);return q};\n")
f=g("{const r=rnd(21),br=[]","// --- log cabin")
h0=f.index("for(let i=0;i<400");h1=f.index("k++;const s=")
f=f[:h0]+"for(const[x,z,s0]of PL){const s=s0"+f[h1+len("k++;const s=.9+r()*1.25"):]
f=f.replace("y=hS(x,z)-.1","y=hf(x,z)-.1").replace("const bg=new T.ConeGeometry","}\nconst bg=new T.ConeGeometry",0)
f=f.replace(";window.NI=br.length+sn.length}","}").replace(",shore",",S")
W.append("const forest=(PL,hf)=>"+f+"\n")
c=g("const cb=grp(shore)","// --- ice sheet").replace("grp(shore)","grp()").replace("cb.position.set(-7.5,hS(-7.5,-2.4)-.15,-2.4)","cb.position.set(X,Y,Z)").replace("cl2.position.set(-4.4,2,-1.4)","cl2.position.set(X+3.1,Y+1.4,Z+1)").replace("cg.position.set(-5.2,2,-1.4)","cg.position.set(X+2.3,Y+1.4,Z+1)")
W.append("const cabin=(X,Y,Z)=>{"+c+"return cb};\n")
a=s.index("const fres=");b=s.index("const br=[0,1,2,3,4]")
ch=s[a:b].replace("hero(LK[new URLSearchParams(location.search).get('k')||'A'])","hero(LK[KIND])").replace("lantern:1","lantern:LANT")
ch=ch.replace(".filter(c=>!/^(chest|spine|sh.|el.)$/.test(c[5]))","").replace("AL.push([m,L]);","AL.push([m,L]);if(/^(chest|spine|sh.|el.)$/.test(n)){(G.inner??=[]).push(m);m.visible=false};").replace("dress(G,add);const by","dress(G,add);G.coat=on=>{G.m.hoodup.visible=G.m.hood.visible=on;G.inner.forEach(m=>m.visible=!on)};const by")
ch=ch.replace("man.pl.distance=15;man.pl.decay=1.6;","if(man.pl){man.pl.distance=15;man.pl.decay=1.6}")
W.append(ch);W.append("const br=[0,1,2,3,4].map(()=>glow('#c8d4ff',.4,0));\n")
W.append(r"""
const O3=new T.Object3D(),mm=(a,n)=>((a%n)+n)%n,NF=900,fr_=rnd(500),FQ=[...Array(NF)].map(()=>[fr_(),fr_(),fr_(),fr_()]),fk=new T.InstancedMesh(new T.CylinderGeometry(.024,.024,.005,6),new T.MeshStandardMaterial({color:'#fff',emissive:'#9fb4ff',emissiveIntensity:.45,roughness:.3}),NF);fk.frustumCulled=false;S.add(fk);
const flakes=(t,cx,cy=0,cz=0,w=.7)=>{for(let i=0;i<NF;i++){const q=FQ[i];O3.position.set(cx-13+mm(q[0]*26-t*(w+q[3]*.5)-cx+.25*Math.sin(t*1.3+q[3]*9),26),cy+mm(q[1]*13-t*(.7+.5*q[3])-cy,13)-2,cz-14+q[2]*24);O3.rotation.set(t*(1+q[0]*2)+q[1]*6,t*q[2]*2,q[3]*6);O3.scale.setScalar(Math.hypot(O3.position.x-cam.position.x,O3.position.y-cam.position.y,O3.position.z-cam.position.z)<1.6?1e-4:.55+q[3]*.8);O3.updateMatrix();fk.setMatrixAt(i,O3.matrix)}fk.instanceMatrix.needsUpdate=true};
// candles that fall off at events [t,x,y,z,n,floorY]
const dropper=E=>{const r=rnd(303),Q=[];E.forEach(e=>{for(let i=0;i<e[4];i++)Q.push([e,r()-.5,r(),r()-.5,r()])});const m=new T.InstancedMesh(new RB(.032,.11,.032,2,.005),new T.MeshStandardMaterial({color:'#d3122c',emissive:'#d3122c',emissiveIntensity:.3,roughness:.42}),Q.length);m.frustumCulled=false;m.castShadow=true;S.add(m);return t=>{Q.forEach(([E,a,b,c,d],i)=>{const e=t-E[0]-d*.12;if(e<0){O3.scale.setScalar(1e-4);O3.position.set(0,-99,0)}else{const y0=E[2]+.35+.75*b,fy=E[5],vy=.6+1.6*d,g=9.8,tl=(vy+Math.sqrt(vy*vy+2*g*Math.max(.05,y0-fy-.02)))/g,u=Math.min(e,tl),s1=Math.min(1,e/tl);O3.position.set(E[1]+a*(.25+1.5*u),Math.max(fy+.018,y0+vy*u-.5*g*u*u),E[3]+c*(.25+1.6*u));O3.rotation.set(lp(b*9*u*(1-s1),PIx/2,s1),d*6+u*3*(1-s1),a*3*(1-s1));O3.scale.setScalar(.95)}O3.updateMatrix();m.setMatrixAt(i,O3.matrix)});m.instanceMatrix.needsUpdate=true}};
// place the man: position, facing, pose; hurt 0..1 = redness or cracks
const act=(t,x,y,z,ry,o={})=>{const G=man;G.g.position.set(x,y,z);G.g.rotation.set(o.pitch||0,ry,o.roll||0,'YXZ');G.pose({t,...(LANT?{lift:.42,bend:.55}:{}),...o});if(G.pl){G.pl.getWorldPosition(wv);lg.position.copy(wv);lg2.position.copy(wv);lg2.scale.setScalar(.75);lg.scale.setScalar(2.1);lg.material.depthTest=lg2.material.depthTest=false;lg2.material.opacity=.7;const k=o.lamp??1;G.pl.intensity=k*(15+2*Math.sin(t*13)*Math.sin(t*7.1));lg.material.opacity=k*(.6+.06*Math.sin(t*11))}else lg.visible=lg2.visible=false;
const h=o.hurt||0;if(G.heat)G.heat(Math.min(.97,h));else{SU.dmg.value=.12+h*.95;SU.pw.value=.85+(o.pulse||0);SU.hc.value.set('#ff5c10').lerp(new T.Color('#ffb63a'),o.heal||0);G.cl.intensity=(.25+1.1*SU.dmg.value)*SU.pw.value}
br.forEach((b,i)=>{const e=(t*.45+i*.2)%1;b.position.set(x+Math.sin(ry)*(.35+e*.7),y+1.9+e*.35,z+Math.cos(ry)*(.35+e*.7));b.scale.setScalar(.15+.55*e);b.material.opacity=.16*(1-e)})};
const night=(dn=0,fn=18,ff=95)=>{paint(dn);S.fog.color.set('#39437c').lerp(new T.Color('#f2b896'),dn*.8);S.fog.near=fn;S.fog.far=ff;hemi.color.set('#8fa2e8').lerp(new T.Color('#ffd9c0'),dn);hemi.groundColor.set('#2a2f58');hemi.intensity=lp(.3,.8,dn);S.environmentIntensity=lp(.7,1,dn);key.color.set('#c2ceff').lerp(new T.Color('#ffc08a'),dn);key.intensity=lp(1.5,2.4,dn);stars.material.opacity=.8*(1-dn);snow.visible=false;mg.position.copy(moon.position);mg.position.z+=1;mg.material.opacity=.5*(1-.6*dn)};
const sun=(x,y,z,dn=0,sx=9,sy=20,sz=9)=>{key.position.set(x+sx,y+lp(sy,sy*.6,dn),z+sz);key.target.position.set(x,y,z)};
const walk=(t,K)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const A=K[i],B=K[i+1],u=cl((t-A[0])/(B[0]-A[0]));return lp(A[1],B[1],u)},spd=(t,K)=>{const d=.05;return Math.abs(walk(t+d,K)-walk(t-d,K))/(2*d)};
const e01=(t,a,b,i=.25,o=.3)=>sm((t-a)/i)*(1-sm((t-b)/o));
""")
u=g("const bookI=","window.BED={turn:END}").replace("};let LB=null,BLK=0;","};")
W.append(u);W.append("window.BED={turn:END};shadowBox(14);\n")
open('world.js','w').write("".join(W))
