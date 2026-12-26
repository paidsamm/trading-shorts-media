import base64,io,threading,http.server,subprocess
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',9711),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
fp=[l for l in subprocess.run(['fc-list',':family=Montserrat','file'],capture_output=True,text=True).stdout.split('\n') if '.ttf' in l or '.otf' in l]
fp=(fp or [subprocess.run(['fc-match','-f','%{file}','sans:bold'],capture_output=True,text=True).stdout])[0].rstrip(': ');print(fp)
S=Image.new('RGB',(1080,1920),'#0b0e1f');D=ImageDraw.Draw(S);ft=ImageFont.truetype(fp,42)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(u):g=b.new_page(viewport=dict(width=1080,height=1920));g.goto('http://127.0.0.1:9711/'+u);g.wait_for_function('window.ready',timeout=90000);return g
    fr=lambda g,t:Image.open(io.BytesIO(base64.b64decode(g.evaluate(f'renderAt({t},1)').split(',')[1])))
    c=page('v19.html?s=cast');C=[fr(c,t) for t in(1,11,21)];c.close()
    for i,(k,n) in enumerate((('A','1  The Explorer'),('B','2  The Trader'),('C','3  The Faceless One'))):
        g=page(f'v20.html?s=ice&k={k}');y=14+i*636
        for x,im,box in((6,fr(g,14.6),(270,600,890,1551)),(364,C[i],(0,0,1080,1657)),(722,fr(g,5.75),(200,590,820,1541))):S.paste(im.crop(box).resize((352,540),1),(x,y+72))
        g.close();D.text((14,y+10),n,font=ft,fill='#ffb347')
S.save('Character Looks.png')
