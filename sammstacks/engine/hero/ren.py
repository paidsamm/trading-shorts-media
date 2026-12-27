import sys,base64,subprocess,threading,http.server,os,json
from playwright.sync_api import sync_playwright
M=sys.argv[1];port=int(sys.argv[2]);par=int(sys.argv[3]);F=int(os.environ.get('F','24'));C=48;NT=round(json.load(open(f't16_{M}.json'))['dur']*F);only=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else None
os.makedirs('rn_'+M,exist_ok=True);n=(NT+C-1)//C
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('E',e,flush=True));g.goto(f'http://127.0.0.1:{port}/vw_{M}.html?s={M}');g.wait_for_function('window.ready',timeout=120000)
    for c in only or range(par,n,2):
        o=f'rn_{M}/{c:02d}.mp4'
        if os.path.exists(o) and not only:continue
        q=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',str(F),'-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-r',str(F),o[:-4]+'.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(c*C,min(NT,(c+1)*C)):q.stdin.write(base64.b64decode(g.evaluate(f'renderAt({i/F},1)').split(',')[1]))
        q.stdin.close();assert q.wait()==0;os.rename(o[:-4]+'.tmp.mp4',o);print(c,flush=True)
