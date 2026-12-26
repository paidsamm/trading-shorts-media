import subprocess as s,json,sys,glob,os,re
J=json.load(open('rules.json'));K='abc'
for i in map(int,sys.argv[1:]):
    f=glob.glob(f'final/{i}-*.mp4')[0];b=re.sub(r'-[A-Z]{3,}$','',os.path.basename(f)[:-4]);out=f'rules/{b}-BOOK.mp4';o=f'final/offer-{K[i%3]}.mp4'
    d=[float(s.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',x],capture_output=True,text=True).stdout.strip().strip(',')) for x in(f,o)]
    s.run(['ffmpeg','-nostdin','-y','-v','error','-i',f,'-i',o,'-filter_complex',f'[0:v]setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[0:a]aresample=48000,apad=whole_dur={d[0]},atrim=end={d[0]},aformat=channel_layouts=mono[p];[1:a]aresample=48000,aformat=channel_layouts=mono[q];[p][q]concat=n=2:v=0:a=1[w]','-map','[v]','-map','[w]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],check=True)
    J[str(i)]=[os.path.basename(out),0,d[0],round(sum(d),2)];print(i,J[str(i)],flush=True)
json.dump(J,open('rules.json','w'))
