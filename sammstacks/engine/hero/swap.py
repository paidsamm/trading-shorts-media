s=open('ice4.js').read();a=s.index("const cap3=");b=s.index("lg=glow('#ff9d3a'")
s=s[:a]+r'''const LK={A:{top:'parka',hood:1,fur:1,beard:1,coat:'#b5352b',pants:'#38456e',shoe:'boots',shoec:'#4a2f22',glove:'#3a3340',pack:'#5e7048',lantern:1},B:{top:'hoodie',beard:1,coat:'#2c2f3a',pants:'#3a4a70',shoe:'sneak',shoec:'#c9c9d0',lantern:1},C:{top:'parka',hood:1,faceless:1,coat:'#343946',pants:'#262a35',shoe:'boots',shoec:'#2f2723',glove:'#1c1b22',lantern:1}},man=hero(LK[new URLSearchParams(location.search).get('k')||'A']);man.g.scale.setScalar(1.12);man.pl.distance=15;man.pl.decay=1.6;const '''+s[b:]
a=s.index("const pose=(x,");b=s.index("// --- flag at the limit")
s=s[:a]+r'''const pose=(x,ph,am,ry,t,o={})=>{const G=man;G.g.position.set(x,(o.y||0)+.0,0);G.g.rotation.y=ry;G.pose({t,ph,am:am*.95,lift:.42,bend:.55,bal:(o.bal||0)*.35,crouch:o.cr||0,turn:(o.look||0)*.75,nod:(o.down||0)*.6,ex:(o.look||0)*.25,ey:.05+(o.down||0)*.25});G.pl.getWorldPosition(wv);lg.position.copy(wv);lg2.position.copy(wv);lg.material.depthTest=lg2.material.depthTest=false;lg2.material.opacity=.75;G.pl.intensity=15+2*Math.sin(t*13)*Math.sin(t*7.1);lg.material.opacity=.62+.06*Math.sin(t*11)};
'''+s[b:]
s=s.replace("lg.scale.setScalar(t<36?2.8:2.0)","lg.scale.setScalar(t<36?2.1:1.6)").replace("+1.98+e*.35","+1.90+e*.35")
open('ice5.js','w').write(s)
