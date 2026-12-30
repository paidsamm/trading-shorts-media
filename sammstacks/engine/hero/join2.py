# join2.py N out sha:size ... : rebuild several assets from the newest N saved parts, whatever order they landed in
import sys,glob,os,hashlib,itertools
F=4194304;f=sorted(glob.glob('/tmp/claude-tool-results/*/mcp-claude-artifacts-blob-*.bin'),key=os.path.getmtime)[-int(sys.argv[1]):]
B=[open(x,'rb').read() for x in f];fr=[b for b in B if b[4:8]==b'ftyp'];md=[b for b in B if len(b)==F and b not in fr]
for n,a in enumerate(sys.argv[3:]):
    sh,sz=a.split(':');sz=int(sz);la=[b for b in B if len(b)==sz%F and len(b)<F];k=-(-sz//F)-2;ok=0
    for x in fr:
        for m in itertools.permutations(md,k):
            for l in la:
                y=b''.join((x,*m,l))
                if hashlib.sha256(y).hexdigest().startswith(sh):open(f'{sys.argv[2]}{n}.mp4','wb').write(y);ok=1;break
            if ok:break
        if ok:break
    print(n,'ok' if ok else 'MISSING')
