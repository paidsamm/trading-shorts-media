import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
# name, uncut, clean, speed, gap
D={
'lock':[('a',"Why the fuck is there a lock on his mouse?","Why is there a lock on his mouse?",1.12,.22),('b',"Yesterday, he lost two trades.",0,1.14,.2),('c',"Then he took nineteen fucking more.","Then he took nineteen more.",1.12,.3),('d',"So now, two losses, and the damn thing locks.","So now, two losses, and it locks.",1.12,.25),('e',"And his mom has the key.",0,1.08,.45),('f',"You don't need more discipline. You need a fucking lock.","You don't need more discipline. You need a lock.",1.1,.6)],
'green':[('a',"Seventeen green days in a row.",0,1.1,.18),('b',"He thinks he's fucking unstoppable.","He thinks he's unstoppable.",1.12,.2),('c',"Day eighteen. He doubles his size.",0,1.12,.28),('d',"Gone before fucking breakfast.","Gone before breakfast.",1.1,.35),('e',"Seventeen days to build. One morning to lose.",0,1.12,.28),('f',"The market didn't fuck him. His ego did.","The market didn't do that. His ego did.",1.08,.6)],
'crash':[('a',"Two traders are about to hit the same wall.",0,1.15,.2),('b',"Same trade. Same fucking loss.","Same trade. Same loss.",1.12,.22),('c',"This one had a stop.",0,1.12,.25),('d',"This one said, it'll come back.",0,1.12,.3),('e',"One trades tomorrow. One's a fucking hole in the wall.","One trades tomorrow. One's a hole in the wall.",1.12,.3),('f',"Wear your damn stop.","Wear your stop.",1.05,.6)],
'claw':[('a',"Watch this dumbass feed a machine five hundred dollars.","Watch this guy feed a machine five hundred dollars.",1.14,.2),('b',"First try. So fucking close.","First try. So close.",1.12,.22),('c',"Second try. Dropped it.",0,1.12,.22),('d',"Now he's mad. So he doubles the bet.",0,1.12,.25),('e',"The machine didn't change. He did.",0,1.1,.3),('f',"That's not a strategy. That's a fucking arcade.","That's not a strategy. That's an arcade.",1.08,.6)],
'snow':[('a',"This started as a fifty dollar loss.",0,1.12,.2),('b',"All he had to do was take it.",0,1.13,.18),('c',"He moved his stop instead.",0,1.12,.25),('d',"Now it's five hundred. Now it's two fucking thousand.","Now it's five hundred. Now it's two thousand.",1.12,.35),('e',"Take the small one, or the big one takes you.",0,1.1,.6)],
'jump':[('a',"He just jumped out of a fucking plane.","He just jumped out of a plane.",1.13,.18),('b',"Ask him where his parachute is.",0,1.13,.2),('c',"He'll figure it out on the way down.",0,1.13,.25),('d',"That's you, with no stop.",0,1.08,.25),('e',"This guy packed his before he jumped.",0,1.12,.3),('f',"Stop first. Then fucking jump.","Stop first. Then jump.",1.06,.6)],
'speed':[('a',"How to blow a funded account in ten seconds.",0,1.14,.16),('b',"No plan. Max size.",0,1.12,.18),('c',"Take a loss. Double it.",0,1.12,.18),('d',"Move the stop. Fuck it, delete the stop.","Move the stop. Now delete the stop.",1.13,.25),('e',"And it's fucking gone. New world record.","And it's gone. New world record.",1.12,.35),('f',"Want to keep one? Do none of that shit.","Want to keep one? Do none of that.",1.1,.6)],
'stairs':[('a',"One takes the stairs. One takes a fucking rocket.","One takes the stairs. One takes a rocket.",1.12,.2),('b',"Day one. Rocket's winning.",0,1.12,.2),('c',"Day two. Everybody wants the rocket.",0,1.12,.22),('d',"Day three.",0,1.08,.75),('e',"Guess who's still climbing.",0,1.1,.35),('f',"Slow gets there. Fast gets fucked.","Slow gets there. Fast blows up.",1.08,.6)],
'bear':[('a',"There's a bear behind him, and he's checking his PNL.",0,1.12,.2),('b',"It already hit his stop. So he moved the stop.",0,1.12,.22),('c',"He says it's just a pullback.",0,1.1,.3),('d',"That's not a pullback. That's a fucking bear.","That's not a pullback. That's a bear.",1.1,.4),('e',"Get out when you said you'd get out.",0,1.1,.6)],
'mole':[('a',"Every time he hits one, two more pop up.",0,1.13,.2),('b',"That's revenge trading.",0,1.1,.2),('c',"He's not winning it back. He's fucking feeding it.","He's not winning it back. He's feeding it.",1.12,.25),('d',"Red. Red. Red. Red.",0,1.15,.3),('e',"Want to beat the game?",0,1.12,.25),('f',"Put the fucking hammer down.","Put the hammer down.",1.05,.65)],
}
k=Kokoro('../m/kokoro-v1.0.int8.onnx','../m/voices-v1.0.bin');tk=Tokenizer();sr=24000
def say(s,sp):
    p=tk.phonemize(s.replace('PNL','P and L'),'en-us');a,_=k.create(p,voice='am_adam',speed=sp,is_phonemes=True);w=np.where(np.abs(a)>.012)[0];return a[max(0,w[0]-480):w[-1]+1400]
for N in (sys.argv[1:] or D):
    t=.12;R=[np.zeros(int(t*sr))];C=[np.zeros(int(t*sr))];segs=[]
    for n,u,c,sp,gp in D[N]:
        a=say(u,sp);b=say(c,sp) if c else a;m=max(len(a),len(b));L=m/sr
        segs.append(dict(n=n,s=u,c=c or u,t=t,L=L,lu=len(a)/sr,lc=len(b)/sr));g=np.zeros(int(gp*sr))
        for o,q in((R,a),(C,b)):o+=[np.pad(q,(0,m-len(q))),g]
        t+=L+len(g)/sr
    for o,v in((R,'u'),(C,'c')):x=np.concatenate(o);sf.write(f'v16_{N}_{v}.wav',x/np.abs(x).max()*.9,sr)
    json.dump(dict(segs=segs,dur=len(x)/sr),open(f't16_{N}.json','w'));print(N,round(len(x)/sr,2),[(q['n'],round(q['t'],2),round(q['L'],2)) for q in segs],flush=True)
