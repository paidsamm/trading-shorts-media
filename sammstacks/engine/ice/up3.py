s=open('ice3.js').read()
def rp(a,b):
    global s
    assert a in s,a[:80];s=s.replace(a,b)
rp("br.forEach((b,i)=>{const e=","moon.visible=mg.visible=!(uw&&(t<25.4||t>33.7));au.forEach(a=>a.visible=false);br.forEach((b,i)=>{const e=")
# cracks finer
rp("(.017+.0022*k)*Math.pow(1-i/n,.8)+.004","(.011+.0011*k)*Math.pow(1-i/n,.8)+.003");rp("n=7+k;","n=7+Math.floor(k*.7);");rp("r()>.45){let a2","r()>.55){let a2");rp("emissiveIntensity:.5,roughness:.35}),CR","emissiveIntensity:.35,roughness:.3}),CR")
# trees
rp("tr.push([[x,y+H*.46,z],[0,a0,(r()-.5)*.05],[s,H,s]])","tr.push([[x,y+H*.44,z],[0,a0,0],[s,H*.9,s]])")
rp("sn.push([[x,y+H*1.0,z],[0,0,0],[.28*s,1.1*s,.28*s]])","[0,2.1,4.2].forEach(a=>br.push([[x,y+H*.95,z],[0,a,PIx/2-.1],[.75*s,.3*s,.3*s]]));sn.push([[x+.02,y+H*.97,z],[0,0,PIx/2-.1],[.5*s,.2*s,.2*s]])")
rp("[2.7+(r()-.5)*.5,a,0],.7+r()*.5]","[2.75+(r()-.5)*.25,a,0],.55+r()*.3]")
# water
rp("shaft(1+i*3.1,-7.2,-3-i%3*2.5,3.2,13,","shaft(1+i*3.1,-7.2,-3-i%3*2.5,3.2,14.4,")
rp("[[0,'#1b4a8a'],[.10,'#0f2f66'],[.28,'#081a40'],[.55,'#030a1e'],[1,'#01030a']]","[[0,'#14407e'],[.08,'#0f3168'],[.28,'#081a40'],[.55,'#030a1e'],[1,'#01030a']]")
rp("color:'#5f7fc8',emissive:'#20387c',emissiveIntensity:.5","color:'#4f74bd',emissive:'#1d4a92',emissiveIntensity:.62")
rp("ray.position.set(x+.25,-4.75,.6)","ray.position.set(x+.25,-4.72,1.25)")
i=s.index("const wh=grp();");j=s.index("const ray=shaft")
s=s[:i]+r'''const wh=grp(),wp=[];{const m=new T.MeshBasicMaterial({color:'#02081c',transparent:true,opacity:.88,fog:false}),g=new T.SphereGeometry(1,48,28);g.rotateZ(PIx/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const u=(x+1)/2,w=x<0?Math.pow(Math.max(0,1+x),.42)*.95+.02:Math.pow(1-x*x,.0)*1.0*(1-.72*Math.pow(x,1.3));const q=Math.hypot(y,z)||1e-6,k=q>1e-4?w/q*Math.min(1,q*6):0;p.setXYZ(i,x*5.2,y*k*1.05-(y<0?.18*(1-u):-.05),z*k*.9)}g.computeVertexNormals();const b=new T.Mesh(g,m);wh.add(b);const F=(P,x,y,z)=>{const q=new T.Shape();q.moveTo(0,0);P.forEach(a=>q.bezierCurveTo(...a));const f=new T.Mesh(new T.ExtrudeGeometry(q,{depth:.08,bevelEnabled:false}),m),h=grp(wh);f.position.z=z;h.add(f);h.position.set(x,y,0);wp.push(h);return h};F([[.6,.1,1.6,1.0,2.3,1.55],[1.9,.6,1.8,.1,1.9,-.15],[1.4,-.35,.7,-.3,0,-.18]],4.9,0,0);F([[.5,-.5,1.3,-1.5,2.1,-1.9],[1.9,-1.1,1.5,-.4,.95,.05]],-2.4,-.55,.9);F([[.25,.35,.7,.55,1.0,.5],[.85,.25,.8,.1,.85,0]],2.1,.55,0)}
'''+s[j:]
rp("wh.position.set(34-((t-16)*1.7),-9.6+.5*Math.sin(t*.6),-6);","wh.position.set(29.5-(t-24)*1.9,-7.0+.35*Math.sin(t*.7),-6);wh.rotation.z=.04*Math.sin(t*.8);wp[0].rotation.z=.22*Math.sin(t*1.7);wp[1].rotation.z=.12*Math.sin(t*1.1);")
# framing under captions
rp("sh_([x+1.7,.28,2.9],[x,.72,0],44)","sh_([x+1.9,.26,3.7],[x+.1,1.42,0],50)")
rp("sh_([x+3.3,1.35,2.5-.12*e(13.4)],[x,1.35,0],40)","sh_([x+3.3,1.35,2.6-.12*e(13.4)],[x+.05,1.62,0],46)")
rp("sh_([k,-2.2+.8*sm(e(22)/1),13-3.6*sm(e(22)/1.2)],[k,-1.0+.6*sm(e(22)/1),0],46)","sh_([k,-2.2+.9*sm(e(22)/1),13-3.0*sm(e(22)/1.2)],[k,-1.0+1.0*sm(e(22)/1),0],46)")
rp("sh_([x+.3,-.55,6.6-.15*e(33.75)],[x,.35,0],44)","sh_([x+.3,-.5,7.2-.15*e(33.75)],[x,.85,0],46)")
# text backing
rp("TX.forEach(([a,b,s])=>{if(t<a||t>b)return;","{const A=TX.find(q=>t>=q[0]&&t<=q[1]);if(A){const k=eo((t-A[0])/.4)*(1-cl((t-A[1]+.25)/.25)),q=g.createLinearGradient(0,180,0,760),c=.5*k;q.addColorStop(0,'rgba(5,7,24,0)');q.addColorStop(.35,`rgba(5,7,24,${c})`);q.addColorStop(.6,`rgba(5,7,24,${c})`);q.addColorStop(1,'rgba(5,7,24,0)');g.fillStyle=q;g.fillRect(0,180,W,580)}}\nTX.forEach(([a,b,s])=>{if(t<a||t>b)return;")
open('ice4.js','w').write(s)
