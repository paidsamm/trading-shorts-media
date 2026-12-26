import base64,io,threading,http.server
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',9713),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
ft=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf',40);ft.set_variation_by_axes([800])
S=Image.new('RGB',(1080,1920),'#0b0e1f');D=ImageDraw.Draw(S)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for i,(k,n) in enumerate((('C','1  Candle Man'),('K','2  Night Monk'),('G','3  Cracked Stone'),('S','4  Shadow'),('I','5  Ice Man'),('P','6  Paper Man'))):
        g=b.new_page(viewport=dict(width=1080,height=1920));g.goto(f'http://127.0.0.1:9713/v21.html?s=ice&k={k}');g.wait_for_function('window.ready',timeout=90000)
        fr=lambda t:Image.open(io.BytesIO(base64.b64decode(g.evaluate(f'renderAt({t},1)').split(',')[1])))
        X=6+(i%2)*540;Y=8+(i//2)*638
        S.paste(fr(5.75).crop((190,660,720,1620)).resize((304,551),1),(X,Y+66));S.paste(fr(14.6).crop((290,800,690,1920)).resize((218,611),1).crop((0,0,218,551)),(X+308,Y+66));D.text((X+6,Y+8),n,font=ft,fill='#ffb347');g.close()
S.save('Character Looks.png')
