import sys,base64,subprocess,threading,http.server,functools,json,time,io
from playwright.sync_api import sync_playwright
PG=sys.argv.pop(1);mode=sys.argv[1];port=int(sys.argv[2])
class Hd(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),Hd);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport=dict(width=1080,height=1920))
    pg.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('E',e))
    pg.goto(f'http://127.0.0.1:{port}/{PG}');pg.wait_for_function('window.ready',timeout=60000)
    im=lambda t:base64.b64decode(pg.evaluate(f'renderAt({t})').split(',')[1])
    if mode=='sheet':
        from PIL import Image
        ts=[float(x) for x in sys.argv[3].split(',')];t0=time.time();n=len(ts);c=(n+1)//2;S=Image.new('RGB',(c*270,960))
        for i,t in enumerate(ts):S.paste(Image.open(io.BytesIO(im(t))).resize((270,480)),((i%c)*270,i//c*480))
        print((time.time()-t0)/n);S.save('sheet_'+PG.split('=')[-1]+'.png')
    else:
        a,z=int(sys.argv[3]),int(sys.argv[4]);out=sys.argv[5];q=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-r','30','tmp_'+out],stdin=subprocess.PIPE)
        for i in range(a,z):q.stdin.write(im(i/30))
        q.stdin.close();assert q.wait()==0;import os;os.rename('tmp_'+out,out)
