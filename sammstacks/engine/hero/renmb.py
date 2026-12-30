# renmb.py MODE PORT PAR/N a b PX SUB OUTDIR : 30 fps with motion blur
import sys,base64,subprocess,threading,http.server,os,time
from playwright.sync_api import sync_playwright
M,port,par,a,b,px,n,out=sys.argv[1],int(sys.argv[2]),sys.argv[3],int(sys.argv[4]),int(sys.argv[5]),sys.argv[6],int(sys.argv[7]),sys.argv[8]
i,N=map(int,par.split('/'));os.makedirs(out,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    q=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=q.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('E',e,flush=True));g.goto(f'http://127.0.0.1:{port}/vw_{M}.html?s={M}&px={px}');g.wait_for_function('window.ready',timeout=120000);t0=time.time();k=0
    for f in range(a+i,b,N):
        o=f'{out}/{f:05d}.jpg'
        if os.path.exists(o):continue
        d=base64.b64decode(g.evaluate(f'renderMB({f/30},30,{n})').split(',')[1]);open(o+'.t','wb').write(d);os.rename(o+'.t',o);k+=1
        if k%10==0:print(f,round((time.time()-t0)/k,2),flush=True)
