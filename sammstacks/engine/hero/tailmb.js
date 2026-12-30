const mkc=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')},o=document.getElementById('o').getContext('2d'),oC=mkc();
const vg=o.createRadialGradient(W/2,H/2,750,W/2,H/2,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.34)');
// frame = average of several moments across the shutter, then glow
const bC=document.createElement('canvas');bC.width=270;bC.height=480;const bg_=bC.getContext('2d');const acc=mkc();
const one_=T0=>{shake=0;flash=0;cam.rotation.set(0,0,0);scene(T0);cam.position.x+=shake*.5*Math.sin(T0*61);cam.position.y+=shake*.5*Math.cos(T0*73);cam.rotation.z+=shake*.05*Math.sin(T0*57);R.render(S,cam)};
const noX=(a,b)=>(window.CUTS||[]).some(c=>c>a&&c<=b)?a:b;window.renderMB=(T0,F=30,n=4,q=.94)=>{for(let i=0;i<n;i++){R.shadowMap.autoUpdate=i==0;one_(noX(T0,T0+(n>1?i/n*(window.SHT||.5)/F:0)));acc.globalAlpha=1/(i+1);acc.drawImage(R.domElement,0,0,W,H)}acc.globalAlpha=1;o.globalCompositeOperation='source-over';o.globalAlpha=1;o.drawImage(acc.canvas,0,0);
bg_.filter='contrast(2.1) brightness(.74) blur(7px)';bg_.drawImage(acc.canvas,0,0,270,480);bg_.filter='none';o.save();o.globalCompositeOperation='screen';o.globalAlpha=.42;o.imageSmoothingQuality='high';o.drawImage(bC,0,0,W,H);o.restore();
if(flash>.02){o.fillStyle=`rgba(255,240,215,${flash})`;o.fillRect(0,0,W,H)}o.fillStyle=vg;o.fillRect(0,0,W,H);if(HUD2)HUD2(o,T0);return o.canvas.toDataURL('image/jpeg',q)};
window.renderAt=(t)=>renderMB(t,30,1,.9);
{const z=+(new URLSearchParams(location.search).get('px')||1);if(z!=1)R.setSize(W*z,H*z,false)}
scene(0);window.ready=1;
</script>
