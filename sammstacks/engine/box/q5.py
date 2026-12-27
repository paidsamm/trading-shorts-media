import json,sys,shutil,subprocess
R='/home/claude/trading-shorts-media/';E={
'bxten':(81,'2026-12-29 12:00','The Ten Minute Box','81-ten-minute-box-BOOK.mp4',14300,"He wanted his money back right now. The old man made him wait ten minutes.\n\nHe tried a hammer. He tried the grill.\n\nWhat do you do in the ten minutes after a loss?\n\nSave this for your next red trade. Send it to the friend who needs the box."),
'bxmom':(82,'2026-12-30 09:00','Call Your Mom','82-call-your-mom-BOOK.mp4',14300,"Twenty contracts. All in. Then his mom picked up.\n\nIf you can't say the size out loud, it's too big.\n\nWould you tell your mom your size?\n\nSend this to the friend who would hang up."),
'bxlawn':(83,'2026-12-31 09:00','Mow The Lawn','83-mow-the-lawn-BOOK.mp4',9200,"Up $400 at 9:35. Forty seven trades later, it was 3:00.\n\nThe rule in the box: one good trade, then go mow the lawn.\n\nWhat time do you usually give it back?\n\nSend this to the friend who can't close the laptop."),
'bxflat':(84,'2027-01-02 12:00','The Flat Tire','84-flat-tire-BOOK.mp4',5800,"He quit his strategy after two losses. The old man asked him about a flat tire.\n\nThe rule in the box: 100 trades, then complain.\n\nHow many trades did you give your last strategy?\n\nSave this for the next time you want to switch. Send it to the friend on strategy number seven."),'box':(80,'2026-12-28 12:00','The Box','80-the-box-BOOK.mp4',900,"He blew his third account. The old man next door gave him a box with one rule in it.\n\nDown $200? You're done.\n\nWhat's the one rule you'd put in the box?\n\nSend this to the friend who always says \"one more.\""),
'bridge':(75,'2026-12-28 19:00','The Rope Bridge','75-rope-bridge-BOOK.mp4',1300,"He lost one plank. So he sped up.\n\nRunning never put a single one back.\n\nWhat do you do after your first loss of the day?\n\nSave this for the next time you want to win it back. Send it to the friend who starts running."),
'wolf':(76,'2026-12-29 19:00','The Wolf','76-the-wolf-BOOK.mp4',1500,"He changed the path. He bought a brighter light. It kept following him.\n\nNew strategy. New firm. Same shadow.\n\nHow many strategies have you switched this year?\n\nSave this for the next time you blame the strategy. Send it to the friend who's on number five."),
'sled':(77,'2026-12-30 19:00','The Overloaded Sled','77-overloaded-sled-BOOK.mp4',1400,"One box and the hill was easy. Nine boxes and the same bump threw him.\n\nThe hill never changed. His size did.\n\nHow many contracts is too many for you?\n\nSave this before you size up. Send it to the friend who maxes out every trade."),
'gate':(78,'2026-12-31 19:00','The Locked Gate','78-locked-gate-BOOK.mp4',1500,"Two years at the same gate. Three hammers.\n\nThe key was in him the whole time.\n\nWhat was the last strategy you bought?\n\nSave this before you buy another one. Send it to someone still swinging."),
'fire':(79,'2027-01-01 19:00','The Campfire','79-the-campfire-BOOK.mp4',1200,"He burned his gloves. Then his pack. Then his coat.\n\nHe never asked why the fire kept going out.\n\nHow many resets did you buy in 2026?\n\nSave this before you buy another one. Send it to the friend who's on his third this month.")}
M=sys.argv[1];i,t,n,f,th,c=E[M];subprocess.run(['git','pull','-q','--rebase','--autostash'],cwd=R,check=True)
shutil.copy(f'/home/claude/b/{n}.mp4',R+'sammstacks/'+f);shutil.copy(f'/home/claude/b/{n}.mp4',R+'videos/'+f)
p=R+'sammstacks/queue.json';raw=open(p).read();I=json.loads(raw)
if not any(x['id']==i for x in I):
    for x in I:
        if x.get('time_ct')==t and x['status']=='queued':
            used={y.get('time_ct') for y in I if y['status']=='queued'};import datetime as D;d=D.datetime(2027,1,12,19)
            while d.strftime('%Y-%m-%d %H:%M') in used:d+=D.timedelta(hours={9:3,12:3,15:4,19:14}[d.hour])
            x['time_ct']=d.strftime('%Y-%m-%d %H:%M');print('moved',x['id'],x['time_ct'])
    tail="\n\n$150 for another reset, or $29 for the book you take notes in. The Discord is free. Both are at the link in my bio.\n\nTrading psychology for futures traders who keep blowing prop firm evals.\n\n#daytrading #futurestrading #tradingpsychology #nasdaq #propfirm"
    I.append(dict(id=i,file=f,thumb_offset=th,status='queued',kind='reach',time_ct=t,caption=c+tail));json.dump(I,open(p,'w'),indent=1,ensure_ascii='\\u' in raw);print('queued',i,t)
g=lambda *a:subprocess.run(['git',*a],cwd=R,check=True)
g('add','-A');g('-c','user.name=sammstacks-bot','-c','user.email=noreply@example.com','commit','-qm',f'{n} queued {t}');g('-c','push.negotiate=true','push','-q','origin','main')
