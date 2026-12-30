import sys
M=sys.argv[1];s=open(f'vw_{M}.html').read()
def R(a,b,n=None):
    global s
    assert a in s,a;s=s.replace(a,b)
R('{"three":"./node_modules/three/build/three.module.js"}','{"three":"./lib/three.js"}')
R("'./node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'","'./lib/rb.js'")
R("new URLSearchParams(location.search)","new URLSearchParams('s=%s')"%M)
import json;d=json.load(open(f't16_{M}.json'))
R("await (await fetch('t16_'+new URLSearchParams('s=%s').get('s')+'.json')).json()"%M,json.dumps(d))
i=s.index('<script type="importmap">')
head='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Candle Man render room</title>
<meta name="claude:search" content="A private render page for Candle Man cartoon videos. It plays the 3D scene live and turns it into a finished vertical video using this computer's graphics card. Dark studio look with a preview, a timeline slider, a play button and a render button.">
<meta name="viewport" content="width=device-width"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@400;700;800;900&display=block">
<style>:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#0a0c18;color:#eef0fa;font:700 17px/1.4 Montserrat,sans-serif;height:100vh;display:flex;gap:28px;justify-content:center;align-items:center;padding:14px;flex-wrap:wrap}canvas#o{height:min(94vh,960px);aspect-ratio:9/16;background:#000;border-radius:10px}aside{width:330px;display:grid;gap:14px}h1{font:400 44px/1.05 Anton,sans-serif;margin:0;color:#ffb347}button{font:800 18px Montserrat,sans-serif;border:0;border-radius:12px;min-height:56px;cursor:pointer;background:#ffb347;color:#1a1226}button.b{background:#273056;color:#fff}button:disabled{opacity:.45}label{display:flex;justify-content:space-between;gap:10px;align-items:center}input[type=number]{width:110px;font:700 17px Montserrat;padding:9px;border-radius:9px;border:1px solid #46507e;background:#141932;color:#fff}input[type=range]{width:100%;accent-color:#ffb347}#msg{min-height:52px;font-weight:400}button:focus-visible,input:focus-visible{outline:3px solid #fff}</style></head><body>
<canvas id=o width=1080 height=1920></canvas><aside><h1>TITLE</h1><input id=tm type=range min=0 max=DUR step=.0333 value=16.6 aria-label="Time"><button id=play class=b disabled>Play live</button><label>From second <input id=fa type=number step=.1 value=FA></label><label>To second <input id=fb type=number step=.1 value=FB></label><label>Blur steps <input id=fn type=number value=6 min=1 max=16></label><button id=go disabled>Render video</button><div id=msg role=status>Loading the scene…</div><button id=dl class=b hidden>Save to this computer</button></aside>
'''.replace('TITLE',sys.argv[2]).replace('DUR',str(d['dur'])).replace('FA',sys.argv[3]).replace('FB',sys.argv[4])
tail='''
{const FPS=60;window.SHT=.75;const $=i=>document.getElementById(i),msg=t=>$('msg').textContent=t;let playing=0,busy=0;$('play').disabled=$('go').disabled=false;msg('Ready.');
const show=t=>{renderMB(t,30,1,0);};$('tm').oninput=()=>{if(!busy)show(+$('tm').value)};show(+$('tm').value);
$('play').onclick=()=>{if(busy)return;playing=!playing;$('play').textContent=playing?'Stop':'Play live';const a=+$('fa').value,b=+$('fb').value,t0=performance.now();let k=0;const f=()=>{if(!playing)return;const t=a+((performance.now()-t0)/1000)%(b-a);show(t);$('tm').value=t;k++;if(k%30==0)msg('Live at '+Math.round(k/((performance.now()-t0)/1000))+' frames a second');requestAnimationFrame(f)};f()};
let file=null;const mc=new MessageChannel();let wk=null;mc.port1.onmessage=()=>wk&&wk();const yld=()=>new Promise(r=>{wk=r;mc.port2.postMessage(0)});const PARTS=PARTLIST;const go=async()=>{if(busy)return;playing=0;$('play').textContent='Play live';busy=1;$('go').disabled=true;try{const a=Math.round(+$('fa').value*FPS),b=Math.round(+$('fb').value*FPS),n=Math.max(1,+$('fn').value|0),{Muxer,ArrayBufferTarget}=await import('./lib/mux.js'),mx=new Muxer({target:new ArrayBufferTarget(),video:{codec:'avc',width:1080,height:1920,frameRate:FPS},fastStart:'in-memory'});let err=null;const en=new VideoEncoder({output:(c,m)=>mx.addVideoChunk(c,m),error:e=>err=e}),br=Math.min(11.5e6,29e6*8/((b-a)/FPS));en.configure({codec:'avc1.64002a',width:1080,height:1920,bitrate:br,framerate:FPS,latencyMode:'quality'});const t0=performance.now();for(let f=a;f<b;f++){if(err)throw err;renderMB(f/FPS,FPS,n,0);const vf=new VideoFrame(document.getElementById('o'),{timestamp:Math.round((f-a)*1e6/FPS),duration:Math.round(1e6/FPS)});en.encode(vf,{keyFrame:(f-a)%(FPS*2)==0});vf.close();while(en.encodeQueueSize>4)await yld();if((f-a)%5==0){const s=(performance.now()-t0)/1000;msg('Frame '+(f-a+1)+' of '+(b-a)+', '+((f-a+1)/s).toFixed(1)+' a second');await yld()}}await en.flush();mx.finalize();file=new Blob([mx.target.buffer],{type:'video/mp4'});const secs=((performance.now()-t0)/1000).toFixed(0);msg('Drawn in '+secs+' seconds. Sending it to Claude…');$('dl').hidden=false;const as=await claude.use('assets');if(as){const r=await as.upload(file);msg('Done in '+secs+' seconds. Claude has the video ('+(file.size/1e6).toFixed(1)+' MB). '+r.id)}else msg('Done in '+secs+' seconds. Use Save to keep it.')}catch(e){msg('Something went wrong: '+(e.message||e))}busy=0;$('go').disabled=false};
const JOB='JOBID';if(JOB){let done='';try{done=localStorage.getItem('job')}catch(e){}if(done!=JOB){try{localStorage.setItem('job',JOB)}catch(e){}setTimeout(async()=>{for(const[a,b]of PARTS){$('fa').value=a;$('fb').value=b;await go()}},300)}}
$('go').onclick=go;
$('dl').onclick=async()=>{const d=await claude.use('downloads');if(d&&file)try{await d.save({filename:'candle-man.mp4',data:file})}catch(e){msg('Not saved: '+(e.message||e))}};}
</script></body></html>'''
tail=tail.replace('PARTLIST',sys.argv[6] if len(sys.argv)>6 else '[[%s,%s]]'%(sys.argv[3],sys.argv[4])).replace('JOBID',sys.argv[5] if len(sys.argv)>5 else '')
s=head+s[i:]
j=s.rindex('</script>');s=s[:j]+tail
s=s.replace("get('px')||1","get('px')||1.5")
s=s.replace("return o.canvas.toDataURL('image/jpeg',q)}","return q?o.canvas.toDataURL('image/jpeg',q):0}")
s=s.replace("<script type=module>","<script type=module>try{await document.fonts.ready}catch(e){}\n",1) if 0 else s
open('pc/index.html','w').write(s)
