import json,re,sys,shutil,os
ST=json.load(open('studio/stories.json'))
for m in ST:
    M=m['id'];s=open(f'vw_{M}.html').read()
    def R(a,b):
        global s
        assert a in s,(M,a);s=s.replace(a,b)
    R("'./node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'","'./lib/rb.js'")
    R("new URLSearchParams(location.search)","new URLSearchParams('s=%s')"%M)
    d=json.load(open(f't16_{M}.json'));R("await (await fetch('t16_'+new URLSearchParams('s=%s').get('s')+'.json')).json()"%M,json.dumps(d))
    R("get('px')||1","get('px')||window.PX||1.5");s=s.replace("return o.canvas.toDataURL('image/jpeg',q)}","return q?o.canvas.toDataURL('image/jpeg',q):0}")
    a=s.index('<script type=module>')+20 if '<script type=module>' in s else s.index('<script type="module">')+22
    js=s[a:s.rindex('</script>')];assert '</script>' not in js
    open(f'studio/story-{M}.js','w').write(js+"\nwindow.STORY_READY=1;\n")
h=open('studio/shell.html').read().replace('/*STORIES*/[]',json.dumps(ST))
open('studio/index.html','w').write(h)
for d in('lib','tex','char'):
    shutil.copytree('pc/'+d,'studio/'+d,dirs_exist_ok=True)
shutil.copy('pc/book.png','studio/book.png')
