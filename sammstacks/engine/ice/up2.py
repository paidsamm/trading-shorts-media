s=open('ice2.js').read()
def rp(a,b):
    global s
    assert a in s,a[:80];s=s.replace(a,b)
# speed: lighter branches, no forest shadow pass
rp("new T.ConeGeometry(.42,1,7,3)","new T.ConeGeometry(.42,1,5,2,true)")
rp("{color:'#2f5a66',ns:1.6}),br,shore)","{color:'#2f5a66',ns:1.6}),br,shore,false)");rp("pbr('snow',.6,.6,{ns:1.2}),sn,shore)","pbr('snow',.6,.6,{ns:1.2}),sn,shore,false)")
# cracks: fine, jagged, tapering, with a dark lip, and hairline web
i=s.index("const CR=[];");j=s.index("const ci=new")
s=s[:i]+r'''const CR=[];SX.forEach((x,k)=>{const r=rnd(k*3+11),P=5+Math.floor(k*.6),L=.30+.05*k;for(let b=0;b<P;b++){let a=b/P*PI2+r()*.8,px=x,pz=(k%2?.24:-.24),d=0;const n=7+k;for(let i=0;i<n;i++){const l=L*(.45+r()*.8);a+=(r()-.5)*1.25;const qx=px+Math.cos(a)*l,qz=pz+Math.sin(a)*l,w=(.017+.0022*k)*Math.pow(1-i/n,.8)+.004;CR.push([px,pz,qx,qz,SK[k]+d*.05,w]);if(r()>.45){let a2=a+(r()>.5?1:-1)*(.6+r()*.6),hx=qx,hz=qz;for(let h=0;h<2+r()*2;h++){const l2=l*(.5+r()*.5);a2+=(r()-.5)*1.1;const ux=hx+Math.cos(a2)*l2,uz=hz+Math.sin(a2)*l2;CR.push([hx,hz,ux,uz,SK[k]+d*.05+.04*h+.04,w*.42/(1+h*.5)]);hx=ux;hz=uz}}px=qx;pz=qz;d+=l}}});
'''+s[j:]
rp("new T.MeshBasicMaterial({color:'#f4f7ff'}),CR.length)","new T.MeshStandardMaterial({color:'#eef4ff',emissive:'#7ea6f2',emissiveIntensity:.5,roughness:.35}),CR.length)")
rp("const crk=t=>{CR.forEach((c,i)=>{const e=cl((t-c[4])/.07)","const crk=(t,u)=>{CR.forEach((c,i)=>{const e=u&&Math.max(c[1],c[3])>.94?0:cl((t-c[4])/.07)");rp("crk(home?99:t)","crk(home?99:t,uw)")
# man: cleaner cloth scale, coat hem
rp("pbr('cloth',k,k,{color:c,ns})","pbr('cloth',k*2,k*2,{color:c,ns:ns*.6})")
rp("cap3(.31,.08,co2,tor_,0,.06,0).scale.set(1,1,.88);","{const h=cyl(.305,.345,.3,co,0,.0,0,tor_,30);h.scale.z=.87;const h2=tor(.338,.03,fu,0,-.14,0,tor_);h2.rotation.x=PIx/2;h2.scale.y=.87;cap3(.24,.06,pa,tor_,0,-.12,0)}")
# lantern: amber glass, visible flame, layered glow
rp("new T.MeshStandardMaterial({color:'#ffe2a8',transparent:true,opacity:.22,roughness:.05,depthWrite:false})","new T.MeshBasicMaterial({color:'#ff9a2e',transparent:true,opacity:.5,depthWrite:false,fog:false})")
rp("new T.ConeGeometry(.045,.15,14)","new T.ConeGeometry(.05,.17,14)")
rp("lg=glow(AM,2.6,.8)","lg=glow('#ff9d3a',2.6,.9),lg2=glow('#ffb95e',.75,1)")
rp("lg.position.copy(wv);","lg.position.copy(wv);lg2.position.copy(wv);lg.material.depthTest=lg2.material.depthTest=false;lg2.material.opacity=.9;")
rp("pl.position.set(0,-.3,.0)","pl.position.set(0,-.32,.0)");rp("new T.PointLight(AM,26,15,1.6)","new T.PointLight('#ff9f42',26,15,1.6)");rp("G.pl.intensity=24+3*","G.pl.intensity=17+2.5*")
rp("lg.scale.setScalar(t<36?2.6:1.9)","lg.scale.setScalar(t<36?2.8:2.0);lg.visible=lg2.visible=true")
# deep water: darker, lit from the lantern through the ice, rays + silt + caustic underside
rp("[[0,'#23428c'],[.25,'#142a64'],[.6,'#081434'],[1,'#02050f']]","[[0,'#1b4a8a'],[.10,'#0f2f66'],[.28,'#081a40'],[.55,'#030a1e'],[1,'#01030a']]")
rp("const bub=pts(130,","const beams=[0,1,2,3,4,5,6,7,8].map(i=>shaft(1+i*3.1,-7.2,-3-i%3*2.5,3.2,13,'#5f9be0',.2,.12)),silt=pts(520,r=>[r()*40-5,-r()*13,-9+r()*13],.075,.55,'#9fc4ff');const bub=pts(130,")
rp("under=[slab,rim,wat,bub,fbub]","under=[slab,rim,wat,bub,fbub,silt,...beams]")
rp("bub.material.opacity=.45;","bub.material.opacity=.35;silt.position.set(.4*Math.sin(t*.3),.3*Math.sin(t*.23),0);beams.forEach((b,i)=>b.material.opacity=.10+.07*Math.sin(t*.7+i*1.9));")
rp("color:'#050a1e',transparent:true,opacity:.75","color:'#01040f',transparent:true,opacity:.8")
# opening framing: he sits under the caption
rp("sh_([x+2.9-.10*t,.42,3.7],[x+.15,.98,0],42)","sh_([x+3.1-.12*t,.36,3.9],[x+.2,1.28,0],46)")
rp("sh_([x+.6,1.5,6.0-.2*e(4.6)],[x+.2,1.15,0],42)","sh_([x+.6,1.3,6.2-.2*e(4.6)],[x+.2,1.42,0],42)")
rp("sh_([x+3.6-.12*e(10.5),1.75,3.5],[x-2.6,1.35,-.9],46)","sh_([x+3.9-.12*e(10.5),1.9,3.6],[x-1.7,1.5,-.6],48)")
open('ice3.js','w').write(s)
