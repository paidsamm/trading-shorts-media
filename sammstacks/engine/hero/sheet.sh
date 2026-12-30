cd /home/claude/b; ffmpeg -y -v error -i $1f.mp4 -vf "fps=1.3,scale=150:-1,tile=14x4" -frames:v 1 $1_sheet.jpg
