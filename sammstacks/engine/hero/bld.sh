cd /home/claude/b; (cat eng_head.js kit.js sc3h.js hero3.js world.js smooth.js suits.js ep_$1.js tailmb.js) > vw_$1.html; python3 -c "
s=open('vw_$1.html').read();i=s.index('<script type=module>')+20;open('/tmp/c_m.mjs','w').write(s[i:s.rindex('</script>')])"; node --check /tmp/c_m.mjs 2>&1 | head -6
