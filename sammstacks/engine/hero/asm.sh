# asm.sh prefix "NAME" sha:size x5
cd /home/claude/b; P=$1; N="$2"; shift 2; sleep 1; python3 join2.py ${NP:-15} $P "$@"
for i in 0 1 2 3 4; do echo "file '$P$i.mp4'"; done > pl_$P.txt
ffmpeg -y -v error -f concat -safe 0 -i pl_$P.txt -c copy ${P}f.mp4
ffmpeg -y -v error -i ${P}f.mp4 -i ../r/a.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$N - with your song.mp4"
ffprobe -v error -show_entries stream=codec_name,r_frame_rate,duration -of csv=p=0 "$N - with your song.mp4"
