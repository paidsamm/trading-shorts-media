cd /home/claude/b; M=$1; O="$2.mp4"; python3 -c "
import json;n=-(-round(json.load(open('t16_$M.json'))['dur']*24)//48);open('rn_$M/l.txt','w').write(''.join(f\"file '{i:02d}.mp4'\n\" for i in range(n)))"
FO=$(python3 -c "import json;print(round(json.load(open('t16_$M.json'))['dur']-0.7,2))")
ffmpeg -y -loglevel error -f concat -safe 0 -i rn_$M/l.txt -i snd_$M.wav -map 0:v -map 1:a -af "loudnorm=I=-15:TP=-1.5:LRA=14,aresample=48000,afade=t=out:st=$FO:d=0.7" -c:v libx264 -preset medium -crf 21 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
ffprobe -v error -show_entries format=duration,size -of csv "$O"; ffmpeg -i "$O" -af volumedetect -f null - 2>&1 | grep -o "mean.*"
ffmpeg -y -loglevel error -i "$O" -vf "fps=1/2,scale=200:-1,tile=8x3" -frames:v 1 fin_$M.png
