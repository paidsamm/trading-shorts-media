import subprocess,sys,os
def cut(src,off,shots):
    for name,a,b in shots:
        fa,fb=round((a-off)*60),round((b-off)*60); d=(fb-fa)/60; br=int(min(11e6,3.45e6*8/d))
        base=['ffmpeg','-y','-v','error','-i',src,'-vf',f'trim=start_frame={fa}:end_frame={fb},setpts=PTS-STARTPTS','-an','-c:v','libx264','-preset','medium','-pix_fmt','yuv420p','-b:v',str(br),'-g','30','-passlogfile','/tmp/oc_'+name[:2]]
        subprocess.run(base+['-pass','1','-f','null','/dev/null'],check=True)
        subprocess.run(base+['-pass','2','-movflags','+faststart','oc/'+name+'.mp4'],check=True)
        print(name,round(d,3),os.path.getsize('oc/'+name+'.mp4')/1e6,flush=True)
S=[('01 intro',0,3.163),('02',3.163,6.934),('03',6.934,8.93),('04',8.93,10.95),('05',10.95,12.95),('06',12.95,14.75),('07',14.75,17.2),('08',17.2,20.02),('09',20.02,22.238),('10',22.238,24.733),('11',24.733,28.30),('12',28.30,32.2)]
if __name__=='__main__':
    if sys.argv[1]=='main': cut('shf.mp4',0,S)
