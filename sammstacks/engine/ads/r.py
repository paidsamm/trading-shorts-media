import sys,json,base64,subprocess,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
mode,N=sys.argv[1:3];d=json.load(open(N+'.json'))
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/ads')
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='/home/claude/ads',**k)
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(f'http://127.0.0.1:{sv.server_port}/ad.html');g.evaluate('([n,d])=>init(n,d)',[N,d])
    J="t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.95).slice(23)}"
    if mode=='still':
        ts=[float(x) for x in sys.argv[3].split(',')]
        from PIL import Image;import io
        C=8;R=-(-len(ts)//C);S=Image.new('RGB',(C*270,R*480))
        for i,t in enumerate(ts):S.paste(Image.open(io.BytesIO(base64.b64decode(g.evaluate(J,t)))).resize((270,480)),((i%C)*270,i//C*480))
        S.save(f'{N}_s.png')
    else:
        a,z,o=int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
        f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','60','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o+'.tmp.mp4'],stdin=subprocess.PIPE)
        for k in range(a,z):f.stdin.write(base64.b64decode(g.evaluate(J,k/60)))
        f.stdin.close();f.wait();os.rename(o+'.tmp.mp4',o)
    print(N,'errors:',er[:3], g.evaluate('window.SIMS'))
