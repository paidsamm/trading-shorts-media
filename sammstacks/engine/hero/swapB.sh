# new sound on a finished video: swapB.sh mode "Title"
cd /home/claude/b; NEW=1 python3 epsnd.py $1; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$2.mp4"); FO=$(python3 -c "print(round($D-0.75,2))")
ffmpeg -y -v error -i "$2.mp4" -i snd_$1_B.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-15:TP=-1.5:LRA=14,aresample=48000,afade=t=out:st=$FO:d=0.7" -c:a aac -b:a 192k -shortest -movflags +faststart "$2 (new sound).mp4"; ffmpeg -i "$2 (new sound).mp4" -af volumedetect -f null - 2>&1 | grep -o "m[ea][ax]*n*_volume.*"
