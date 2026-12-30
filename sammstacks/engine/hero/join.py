# join the newest N parts whatever order they were saved in: join.py N SHA out.mp4
import sys,glob,os,hashlib,itertools
N=int(sys.argv[1]);f=sorted(glob.glob('/tmp/claude-tool-results/*/mcp-claude-artifacts-blob-*.bin'),key=os.path.getmtime)[-N:]
B=[open(x,'rb').read() for x in f];big=max(map(len,B));last=[b for b in B if len(b)<big];first=[b for b in B if b[4:8]==b'ftyp'];mid=[b for b in B if b not in last and b not in first]
h0=hashlib.sha256(first[0])
def go(h,rest,seq):
    if not rest:
        h=h.copy();[h.update(b) for b in last]
        if h.hexdigest().startswith(sys.argv[2]):open(sys.argv[3],'wb').write(b''.join([first[0]]+seq+last));print('joined');sys.exit()
        return
    for i,b in enumerate(rest):k=h.copy();k.update(b);go(k,rest[:i]+rest[i+1:],seq+[b])
go(h0,mid,[]);print('no match')
