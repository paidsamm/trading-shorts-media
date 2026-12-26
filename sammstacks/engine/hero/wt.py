import sys,base64,subprocess,threading,http.server
from playwright.sync_api import sync_playwright
port,a,z,o=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport=dict(width=1080,height=1920));g.goto(f'http://127.0.0.1:{port}/v20.html?s=ice&k=A');g.wait_for_function('window.ready',timeout=90000)
    q=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','24','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
    for i in range(a,z):q.stdin.write(base64.b64decode(g.evaluate(f'renderAt({i/24},1)').split(',')[1]))
    q.stdin.close();q.wait()
