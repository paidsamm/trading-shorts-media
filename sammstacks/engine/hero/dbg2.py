import sys,threading,http.server,io,base64,time
from PIL import Image
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
P=int(sys.argv[4]) if len(sys.argv)>4 else 9977
srv=http.server.ThreadingHTTPServer(('127.0.0.1',P),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
M=sys.argv[1];ts=[float(x) for x in sys.argv[2].split(',')];out=sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('E',str(e)[:300],flush=True));g.on('console',lambda m:print('C',m.text[:500],flush=True) if m.type=='error' else 0);g.goto(f'http://127.0.0.1:{P}/vw_{M}.html?s={M}&px=.5');t0=time.time();g.wait_for_function('window.ready',timeout=200000);print('ready',round(time.time()-t0),flush=True)
    n=len(ts);S=Image.new('RGB',(n*300,533))
    for i,t in enumerate(ts):
        t0=time.time()
        try:d=g.evaluate(f'renderAt({t})');S.paste(Image.open(io.BytesIO(base64.b64decode(d.split(",")[1]))).resize((300,533)),(i*300,0));print(t,round(time.time()-t0,1),flush=True)
        except Exception as x:print('X',t,str(x)[:400],flush=True)
    S.save(out)
