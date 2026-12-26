import sys,base64,subprocess,threading,http.server,os
from playwright.sync_api import sync_playwright
port=int(sys.argv[1]);chunks=[int(x) for x in sys.argv[2].split(',')];F=24;C=48;NT=52*F
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('E',e,flush=True));g.goto(f'http://127.0.0.1:{port}/v22c.html?s=ice&k=C');g.wait_for_function('window.ready',timeout=90000)
    for c in chunks:
        o=f'icecandle/{c:02d}.mp4'
        if os.path.exists(o):continue
        q=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',str(F),'-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-r',str(F),o[:-4]+'.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(c*C,min(NT,(c+1)*C)):q.stdin.write(base64.b64decode(g.evaluate(f'renderAt({i/F},1)').split(',')[1]))
        q.stdin.close();assert q.wait()==0;os.rename(o[:-4]+'.tmp.mp4',o);print(c,flush=True)
