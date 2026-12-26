# shot16.py sheet MODE PORT t1,t2 | go MODE PORT a z tag
import sys,base64,subprocess,threading,http.server,json,time,io,os
from playwright.sync_api import sync_playwright
act,mode,port=sys.argv[1],sys.argv[2],int(sys.argv[3])
class Hd(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),Hd);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport=dict(width=1080,height=1920))
    pg.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' and 'favicon' not in m.text and '404' not in m.text else None);pg.on('pageerror',lambda e:print('E',mode,e))
    pg.goto(f'http://127.0.0.1:{port}/'+(os.environ.get('PG') or 'v11.html')+f'?s={mode}')
    try:pg.wait_for_function('window.ready',timeout=60000)
    except Exception:print('NOT READY',mode);sys.exit(1)
    json.dump(dict(ev=pg.evaluate('window.EV'),bed=pg.evaluate('window.BED')),open(f'e16_{mode}.json','w'))
    D=lambda s:base64.b64decode(s.split(',')[1])
    if act=='sheet':
        from PIL import Image
        ts=[float(x) for x in sys.argv[4].split(',')];t0=time.time();n=len(ts);S=Image.new('RGB',(n*300,533))
        for i,t in enumerate(ts):S.paste(Image.open(io.BytesIO(D(pg.evaluate(f'renderAt({t},1)')))).resize((300,533)),(i*300,0))
        print(mode,round((time.time()-t0)/n,2),'s/frame');S.save(f's16_{mode}.png')
    else:
        a,z,tag=int(sys.argv[4]),int(sys.argv[5]),sys.argv[6]
        P=[subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',f'tmp16_{mode}_{v}{tag}.mp4'],stdin=subprocess.PIPE) for v in 'uc']
        for i in range(a,z):
            u,c=pg.evaluate(f'renderAt({i/30})').split('|');P[0].stdin.write(D(u));P[1].stdin.write(D(c))
        for q in P:q.stdin.close();assert q.wait()==0
        for v in 'uc':os.rename(f'tmp16_{mode}_{v}{tag}.mp4',f'r16_{mode}_{v}{tag}.mp4')
