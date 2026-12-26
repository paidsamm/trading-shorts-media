import json,shutil,sys
R='/home/claude/trading-shorts-media/sammstacks/';J=json.load(open('rules.json'));q=json.load(open(R+'queue.json'));M={x['id']:x for x in q}
T='Trading psychology for futures traders who keep blowing prop firm evals.\n\n#daytrading #futurestrading #tradingpsychology #nasdaq #propfirm';G="Comment RULES and I'll send you the free guide 👇"
NEW={43:("Same loss. One guy kept moving his stop.\n\nWhat did “a little more room” cost you?\n\nSend this to the friend who moves his stop.","This is chapter 4 of the free guide: why you hold losers. Comment RULES and I'll send it 👇",7600),
44:("He was up $500. He had one job.\n\nHow many times did you press it this week?\n\nSend this to the friend who can't walk away green.",G,800),
45:("5 traders take the same $100 loss. Only one of them stays at $100.\n\nWhich one are you? Tag the other four.",G,6800),
46:("Your trade size decides how many losses you get before it's over.\n\nHow many lives do you give yourself?\n\nExample: $50K eval, $2,000 max drawdown, full stop hit each time.\n\nSave this before your next eval. Send it to whoever risks $500 a trade.",G,5800),
47:("Only say BUY on yellow. Out loud. No cheating.\n\nHow many times did you say it early? Comment your number.\n\nSend this to the most impatient person in your trading group.",G,2200),
48:("The group chat at market open.\n\nWhich one are you? Send it to the group chat, they already know.",G,12200)}
for i,(c,g,th) in NEW.items():
    x=M.get(i)
    if not x:x={'id':i};q.append(x);M[i]=x
    f=J[str(i)][0];shutil.copy('rules/'+f,R+f);shutil.copy(__import__('glob').glob(f'final/{i}-*.mp4')[0],'/home/claude/trading-shorts-media/videos/')
    x.update(file=f,thumb_offset=th,status='queued',caption=f'{c}\n\n{g}\n\n{T}')
M[14]['caption']=M[14]['caption'].replace('have you quit this year?','did you quit last year?')
MIX={'2026-12-26':(48,36,39),'2026-12-27':(44,4,40),'2026-12-28':(47,35,45),'2026-12-29':(46,43,41),'2026-12-30':(42,34,3),'2026-12-31':(20,27,15),'2027-01-01':(19,17,33),'2027-01-02':(8,9,26),'2027-01-03':(10,28,38),'2027-01-04':(30,23,22),'2027-01-05':(13,32,29),'2027-01-06':(37,25,18),'2027-01-07':(5,31,12),'2027-01-08':(24,16,14),'2027-01-09':(6,None,7)}
seen=[]
for d,s in MIX.items():
    for i,h in zip(s,('12:00','15:00','19:00')):
        if i:assert M[i]['status']=='queued',i;M[i].update(time_ct=f'{d} {h}',kind='pain' if h=='15:00' else 'reach');seen.append(i)
Q=[x['id'] for x in q if x['status']=='queued'];assert sorted(Q)==sorted(seen),set(Q)^set(seen);assert len({x['time_ct'] for x in q if x['status']=='queued'})==len(Q);json.dump(q,open(R+'queue.json','w'),indent=1,ensure_ascii=False);print(len(Q),'queued')
