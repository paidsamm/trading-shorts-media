cd /home/claude/b; f=$(ls rules/$1-*-BOOK.mp4); cp "$f" "$2.mp4"; ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv=p=0 "$f"; ffmpeg -nostdin -i "$f" -af volumedetect -vn -f null - 2>&1 | grep -E "mean|max_v"
ffmpeg -nostdin -y -v error -i "$f" -vf "fps=1/1.7,scale=216:-1,tile=11x2" -frames:v 1 chk_$1.png
