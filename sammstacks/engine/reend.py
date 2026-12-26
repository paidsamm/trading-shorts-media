import subprocess as sp,json,os,re,sys
from PIL import Image,ImageDraw,ImageFont,ImageChops,ImageStat
import io,glob
R='/home/claude/trading-shorts-media/sammstacks/'
Q={q['id']:q for q in json.load(open(R+'queue.json'))}
CH={36:4,4:5,35:5,34:7,27:4,9:5,17:2,28:4,23:5,32:5,25:4,31:4,16:4,43:4}
SRC={i:R+Q[i]['file'] for i in Q if i not in(1,2,11,21)};SRC[20]=glob.glob(R+'20-*clean-v3.mp4')+glob.glob('final/20-*clean-v3.mp4');SRC[20]=SRC[20][0]
SRC.update({40:'final/40-one-year-DAYS.mp4',41:'final/41-wrong-door-DOOR.mp4',42:'final/42-your-trading-year-YEAR.mp4',43:'final/43-moved-his-stop-TANK.mp4',44:'final/44-dont-press-it-BUTTON.mp4',45:'final/45-same-loss-FIVE.mp4',46:'final/46-your-size-is-your-lives-LIVES.mp4',47:'final/47-patience-test-TEST.mp4',48:'final/48-group-chat-CHAT.mp4'})
dur=lambda f:float(sp.run(['ffprobe','-v','error','-show_entries','stream=duration','-select_streams','v','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(','))
def fr(f,a,n):
    o=sp.run(['ffmpeg','-v','error','-ss',f'{a:.4f}','-i',f,'-frames:v',str(n),'-vf','scale=54:96','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout;return [Image.frombytes('RGB',(54,96),o[i*15552:(i+1)*15552]) for i in range(len(o)//15552)]
A=glob.glob('**/Anton*.ttf',recursive=True)+glob.glob('/usr/share/fonts/**/Anton*.ttf',recursive=True)+glob.glob('/root/.fonts/**/Anton*',recursive=True)
im=Image.new('RGBA',(1080,420),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((90,127,990,303),52,fill='#ffd21f');F=ImageFont.truetype(A[0],84);d.text((540,195),'COMMENT "RULES"',font=F,fill='#14121c',anchor='mm');d.text((540,266),"and I'll send you the free guide",font=ImageFont.truetype(A[0],38),fill='#14121c',anchor='mm');im.save('chipG.png')
os.makedirs('rules',exist_ok=True);log={}
for i in [int(x) for x in sys.argv[1:]] or sorted(SRC):
    f=SRC[i];D=dur(f);w=[x for x in re.findall('[A-Z]{3,}',os.path.basename(f))][-1];card=f'card_{w}.mp4';ov=''
    if i in(33,34,35,36,37,38):cut=D;ov=f"overlay=0:0:shortest=1:enable='gte(t,{D-1.79:.3f})'"
    elif i>=39:cut=D
    else:
        g=D-dur(card);a=g-.4;L=fr(f,a,24);df=[sum(ImageStat.Stat(ImageChops.difference(L[k],L[k-1])).mean) for k in range(1,len(L))];k=max(range(len(df)),key=lambda k:df[k])+1;cut=round((a+k/30)*30)/30;print(i,w,'expected',round(g,3),'found',round(cut,3),'diff',round(max(df)))
    n=round(cut*30);c=CH.get(i,0);b=re.sub(r'-(uncut|clean)?(-v\d)?$','',os.path.basename(f)[:-4]);b=re.sub(r'-[A-Z]{3,}(-clean|-uncut)?(-v3)?$','',b);out=f'rules/{b}-RULES'+(f'-ch{c}' if c else '')+'.mp4'
    v0=f'[0:v]trim=end_frame={n},setpts=PTS-STARTPTS,setsar=1'+(f'[x];[x][3:v]{ov}[a]' if ov else '[a]')
    fc=v0+f';[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[0:a]aresample=48000,atrim=end={n/30:.4f},apad=whole_dur={n/30:.4f},afade=t=out:st={n/30-.05:.4f}:d=0.05,aformat=channel_layouts=mono[p];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,aformat=channel_layouts=mono[q];[p][q]concat=n=2:v=0:a=1[s]'
    sp.run(['ffmpeg','-nostdin','-y','-v','error','-i',f,'-i',f'cg_{c}.mp4','-i',f'c_G{c}.wav','-loop','1','-t','60','-i','chipG.png','-filter_complex',fc,'-map','[v]','-map','[s]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],check=True)
    log[i]=[os.path.basename(out),c,n/30,round(dur(out),2)];print(i,log[i],flush=True)
    J=json.load(open('rules.json')) if os.path.exists('rules.json') else {};J.update({str(k):v for k,v in log.items()});json.dump(J,open('rules.json','w'))
