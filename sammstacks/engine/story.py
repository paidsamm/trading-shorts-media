from PIL import Image,ImageDraw,ImageFont,ImageFilter
import glob
A=[f for f in glob.glob('/root/.fonts/**/Anton*',recursive=True)+glob.glob('/usr/share/fonts/**/Anton*',recursive=True)+glob.glob('/home/claude/**/Anton*.ttf',recursive=True)][0]
MO=[f for f in glob.glob('/root/.fonts/**/Montserrat*',recursive=True)+glob.glob('/usr/share/fonts/**/Montserrat*',recursive=True)+glob.glob('/home/claude/**/Montserrat*.ttf',recursive=True)][0]
L=[(['$150 RESET','OR A $29 FIX?'],'You already know which one you keep buying.'),(['MAYBE IT ISN’T','YOUR STRATEGY'],'Maybe it’s the trade right after the loss.'),(['HOW MANY RESETS','THIS YEAR?'],'One of them cost more than this guide.'),(['YOU KNOW','THE RULES'],'65 pages on why you still break them.'),(['ONE MORE TRADE','COST YOU HOW MUCH?'],'The guide is $29.'),(['STOP BUYING','THE SAME EVAL'],'Fix the part that keeps failing it.'),(['READ THIS BEFORE','YOU RESET'],'65 pages. $29. No signals, no hype.')]
def ft(d,s,p,z,w):
    f=ImageFont.truetype(p,z)
    while d.textlength(s,font=f)>w:z-=4;f=ImageFont.truetype(p,z)
    return f
for i,(h,s) in enumerate(L,1):
    red=i%2;im=Image.new('RGB',(1080,1920),'#c9172e' if red else '#0f1326');g=Image.new('RGB',(1080,1920));gd=ImageDraw.Draw(g);gd.ellipse((-100,300,1180,1500),fill='#ff5a6a' if red else '#3a4aa8');g=g.resize((270,480)).filter(ImageFilter.GaussianBlur(60)).resize((1080,1920));im=Image.blend(im,Image.composite(g,im,g.convert('L')),.6);d=ImageDraw.Draw(im)
    for k,t in enumerate(h):d.text((540,560+k*230),t,font=ft(d,t,A,230,960),fill='#fff' if k==0 else '#ffd21f',anchor='mm',stroke_width=12,stroke_fill='#0b0910')
    f=ImageFont.truetype(MO,46)
    try:f.set_variation_by_axes([800])
    except Exception:pass
    z=46
    while d.textlength(s,font=f)>940:
        z-=2;f=ImageFont.truetype(MO,z)
        try:f.set_variation_by_axes([800])
        except Exception:pass
    d.text((540,980),s,font=f,fill='#fff',anchor='mm');d.rounded_rectangle((210,1170,870,1330),36,outline='#fff',width=5);d.text((540,1250),'PUT LINK STICKER HERE',font=ImageFont.truetype(A,46),fill=(255,255,255),anchor='mm')
    d.rounded_rectangle((210,1170,870,1330),36,fill='#a31024' if red else '#1c2450')
    d.polygon([(500,1100),(580,1100),(540,1145)],fill='#ffd21f');d.text((540,1055),'TAP',font=ImageFont.truetype(A,64),fill='#ffd21f',anchor='mm');im.save(f'stories/day-{i}.png')
S=Image.new('RGB',(7*250,444))
for i in range(7):S.paste(Image.open(f'stories/day-{i+1}.png').resize((250,444)),(i*250,0))
S.save('st.png')
