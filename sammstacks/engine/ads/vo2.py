import sys,re,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
P='am_puck'
D={
'line':[('a',"You had a good week. So why is the account gone?",1.06,.45),
('b',"You went up fifteen hundred. So your loss limit came up fifteen hundred, right behind you.",1.10,.30),
('c',"Then you gave back two thousand.",1.04,.50),
('d',"You're only down five hundred. And it's over.",1.04,.55),
('e',"It says fifty K on the account. You never had fifty K. You had two thousand dollars of room.",1.08,.45),
('f',"Risk one percent of the name, and four losses end it.",1.06,.50),
('g',"Master Yourself shows you how to size from the room, and when to stop for the day.",1.08,.30),
('h',"Twenty nine dollars. Link in bio.",1.06,1.3)],
'freeze':[('a',"You see your setup. Everything lines up. And you can't click.",1.06,.45),
('b',"Then it runs without you.",1.02,.50),
('c',"So you chase the next one. And that one wasn't even yours.",1.08,.45),
('d',"That's not a bad strategy. That's your last three losses, still sitting in the chair.",1.06,.50),
('e',"Skipping a good trade breaks your rules too. It just doesn't feel like it.",1.06,.45),
('f',"So make it smaller. Cut your size until clicking is easy again.",1.05,.45),
('g',"The Operator's Mind is a thirty day course for the person holding the mouse.",1.08,.30),
('h',"Twenty nine dollars. Link in bio.",1.06,1.3)],
'win':[('a',"Nobody warns you about the big win.",1.02,.45),
('b',"You feel sharp. The rules start to feel like they're for beginners.",1.08,.35),
('c',"You call it house money. So you go bigger.",1.08,.40),
('d',"And by Friday, you've handed it all back.",1.02,.55),
('e',"There is no house money. It was yours the second you closed the trade.",1.06,.50),
('f',"Losing gets in your head. Winning does too. You only got ready for one of them.",1.06,.45),
('g',"Two books. What to do after the win, and why your head does that.",1.08,.35),
('h',"Twenty nine each, or both for forty nine. Link in bio.",1.06,1.3)],
'excuse':[('a',"You've said at least one of these this month.",1.06,.40),
('b',"It's only a small one.",1.10,.18,P),('c',"Small ones are how the habit stays alive.",1.06,.38),
('d',"I can feel this one.",1.10,.18,P),('e',"Write the feeling down. Then run your checklist.",1.06,.38),
('f',"I'll start fresh tomorrow.",1.10,.18,P),('g',"Good. Then stop today.",1.02,.38),
('h',"I'm already past my limit, so it doesn't matter.",1.12,.18,P),('i',"It matters more now than it did an hour ago.",1.06,.50),
('j',"They all say the same thing. The rule doesn't count this time.",1.05,.45),
('k',"Master Yourself has ten of these, and what to say back.",1.08,.30),
('l',"Twenty nine dollars. Link in bio.",1.06,1.3)],
'minute':[('a',"This is a normal loss, turning into a bad day. Watch the clock.",1.08,.45),
('b',"Zero. Your stop gets hit. That's a normal day at work.",1.08,.35),
('c',"Two seconds. Hot face. Tight jaw. You're already leaning in.",1.08,.35),
('d',"Five seconds. That was a fake move. I was right.",1.08,.35),
('e',"Fifteen seconds. You're back in. No checklist. Bigger size.",1.08,.45),
('f',"Seventy seconds. Stopped again. Now you're down three times as much.",1.06,.55),
('g',"The first loss was fine. The damage was done before you had time to think.",1.06,.45),
('h',"The Operator's Mind gives you a sixty second reset, for that exact moment.",1.08,.30),
('i',"Twenty nine dollars. Link in bio.",1.06,1.3)],
'quiz':[('a',"Two traders. Which one makes money?",1.06,.40),
('b',"This one wins seventy five percent of the time.",1.08,.30),
('c',"This one wins forty.",1.04,.40),
('d',"Pick one.",1.0,1.30),
('e',"It's the forty. When he wins, he makes double what he risked.",1.06,.40),
('f',"The other one grabs every win early. So one loss wipes out three of them.",1.07,.45),
('g',"You know you should hold. You just can't watch it come back.",1.05,.50),
('h',"That part isn't on your chart. It's in The Operator's Mind.",1.05,.30),
('i',"Twenty nine dollars. Link in bio.",1.06,1.3)]}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000
for N,L_ in D.items():
    if len(sys.argv)>1 and N not in sys.argv[1:]:continue
    t=.10;R=[np.zeros(int(t*sr))];segs=[]
    for n,s,sp,gp,*vc in L_:
        p=tk.phonemize(s,'en-us');q=p;p=re.sub(r'\S*v\S*lz',' ˈiːvˌælz',p) if 'evals' in s else p
        if q!=p:print(q,'|',p)
        a,_=k.create(p,voice=vc[0] if vc else 'am_michael',speed=sp,is_phonemes=True)
        w=np.where(np.abs(a)>.012)[0];a=a[max(0,w[0]-480):w[-1]+1400];L=len(a)/sr
        W=s.split();c=[len(x.strip('.,?'))+1.5+(3.5 if x[-1] in '.,?' else 0) for x in W];cs=np.cumsum([0]+c)/sum(c)
        segs.append(dict(n=n,s=s,t=round(t,3),L=round(L,3),w=[[x,round(t+cs[i]*L*.97,3)] for i,x in enumerate(W)]))
        g=np.zeros(int(gp*sr));R+=[a,g];t+=L+len(g)/sr
    x=np.concatenate(R);sf.write(f'{N}_v.wav',x/np.abs(x).max()*.9,sr);json.dump(dict(segs=segs,dur=len(x)/sr),open(f'{N}.json','w'))
    print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2)) for q in segs],flush=True)
