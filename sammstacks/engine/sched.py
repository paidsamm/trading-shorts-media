import json,shutil,re
R='/home/claude/trading-shorts-media/sammstacks/';J=json.load(open('rules.json'));q=json.load(open(R+'queue.json'));M={x['id']:x for x in q}
MIX={'12-26':(20,36,39),'12-27':(40,4,22),'12-28':(33,35,41),'12-29':(3,34,18),'12-30':(42,27,37),'12-31':(14,9,15),'01-01':(19,17,5),'01-02':(8,28,26),'01-03':(10,23,38),'01-04':(30,32,29),'01-05':(13,25,12),'01-06':(24,31,6),'01-07':(7,16,None)}
NEW={40:("Same $2,000 account. Greed, Revenge and the quiet one, one year later.\n\nWhich one are you?\n\nExample numbers, not a promise.\n\nSend this to the friend who doubles his size.",24000),41:("5 traders. 4 doors. 1 payout.\n\nWhich door gets you: 1, 2, 3 or 4? Comment it.\n\nSend this to your trading group and see who picks what.",1200),42:("Your 2026 trading year. Be honest. 📊\n\nComment your number of evals.\n\nSend this to your trading group before midnight on the 31st.",1500)}
TAG=[x for x in q if x['id']==36][0]['caption'];TAG=TAG[TAG.index('#'):]
OWN={3:'Send this to someone starting over in January.',4:'Send this to the friend who has to win it back.',5:'Send this to someone still on step 2.',7:'Send this to someone who trades alone.'}
N={2:'the bad click',4:'why you hold losers',5:'the revenge loop',7:'why one trade means nothing'}
LINE='Trading psychology for futures traders who keep blowing prop firm evals.'
LINE='Trading psychology for futures traders who keep blowing prop firm evals.'
for d,s in MIX.items():
    for i,h in zip(s,('12:00','15:00','19:00')):
        if not i:continue
        f,c,_,D=J[str(i)]
        if i in NEW:cap,th=NEW[i];x={'id':i};q.append(x)
        else:
            x=M[i];cap=x['caption'];th=x['thumb_offset'];m=re.search(r'Comment ([A-Z]{3,}) for',cap);cap=cap[:m.start() if m else cap.index(LINE)].strip()
            if i in OWN:cap+='\n\n'+OWN[i]
        cta=f'This is chapter {c} of the free guide: {N[c]}. Comment RULES and I\'ll send it 👇' if c else "Comment RULES and I'll send you the free guide 👇"
        if i==6:th=3500
        x.update(file=f,thumb_offset=th,time_ct=('2026-' if d[:2]=='12' else '2027-')+d+' '+h,status='queued',kind='pain' if h=='15:00' else 'reach',caption=f'{cap}\n\n{cta}\n\n{LINE}\n\n{TAG}');shutil.copy('rules/'+f,R+f)
w=[x for x in q if x['status']=='queued'];w=[x for x in w if x.get('time_ct')];t=[x['time_ct'] for x in w];assert len(t)==len(set(t))==38,len(t);assert not [x for x in w if re.search('Comment [A-Z]+ for the',x['caption'])]
for x in q:
    if x['id']==2 and x['status']!='posted':x['status']='posted'
json.dump(q,open(R+'queue.json','w'),indent=1,ensure_ascii=False)
for i in(36,4,41,7,34):print('---',i,M.get(i,{}).get('time_ct'),'\n'+[x for x in q if x['id']==i][0]['caption'])
