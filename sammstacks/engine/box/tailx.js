const RED=/^(shit|fuck|bullshit|ass|dumbass|blown|fucking|damn|gone|lose|loss|losses|dollars|nineteen|thousand|bear|rocket|wall|hole|ego|arcade|red|revenge|delete|double|mad|drop|dropped|late|fucked|plane|bet|hits)$/i,GOLD=/^(lock|key|stop|green|seventeen|mom|stairs|climbing|rule|tomorrow|parachute|unstoppable|hammer|record|small|packed|slow|first|keep|game|out)$/i;
const mkc=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')},o=document.getElementById('o').getContext('2d'),oC=mkc();
const vg=o.createRadialGradient(W/2,H/2,750,W/2,H/2,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.34)');
const cap=(o,txt,L,t)=>{const raw=txt.split(' '),ex=w=>w.length+1.6+(/[.,?]$/.test(w)?2.2:0),tot=raw.reduce((a,w)=>a+ex(w),0);let acc=0,cur=null,ct=0;raw.forEach(w=>{const a=acc/tot*L;if(t-.03>=a){cur=w.replace(/[.,?!]/g,'').replace('PNL','P&L');ct=t-.03-a}acc+=ex(w)});
if(cur&&t<L+.4){const c=RED.test(cur)?'#ff2f4d':GOLD.test(cur)?'#ffd21f':'#fff',sz=c=='#fff'?118:150,z=.7+.3*bk(ct/.1);o.save();o.translate(W/2,1512);o.scale(z,z);o.textAlign='center';o.textBaseline='alphabetic';o.lineJoin='round';o.font=`900 ${sz}px Montserrat`;const mw=o.measureText(cur).width;if(mw>940)o.scale(940/mw,940/mw);o.lineWidth=sz*.2;o.strokeStyle='#0b0910';o.strokeText(cur,0,0);o.fillStyle=c;o.fillText(cur,0,0);o.restore()}};
window.renderAt=(T0,one)=>{let i=0;SG.forEach((s,k)=>{if(T0>=s.t-.05)i=k});const s=SG[i],t=Math.max(0,T0-s.t+.05);shake=0;flash=0;cam.rotation.set(0,0,0);scene(T0);
cam.position.x+=shake*.5*Math.sin(T0*97);cam.position.y+=shake*.5*Math.cos(T0*113);cam.rotation.z+=shake*.06*Math.sin(T0*89);R.render(S,cam);o.drawImage(R.domElement,0,0);
if(flash>.02){o.fillStyle=`rgba(255,255,255,${flash})`;o.fillRect(0,0,W,H)}o.fillStyle=vg;o.fillRect(0,0,W,H);if(HUD2)HUD2(o,T0);drawToasts(o,T0);
if(!one)oC.drawImage(o.canvas,0,0);cap(o,s.s,s.lu,t);const A=o.canvas.toDataURL('image/jpeg',.93);if(one)return A;cap(oC,s.c,s.lc,t);return A+'|'+oC.canvas.toDataURL('image/jpeg',.93)};
scene(0);window.ready=1;
</script>
