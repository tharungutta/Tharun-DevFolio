/** Reality Portal 2.0 — approved optical discovery + portrait lock. */
import "../styles/sections/reality-portal.css";
import backgroundAssets from "../data/portal-assets.json";

export function startRealityPortal(root, onComplete = () => {}) {
  const layer = document.getElementById("portal-opening");
  if (!layer || layer.hidden) { onComplete(); return; }
  const cv=layer.querySelector('canvas'), c=cv.getContext('2d'),number=document.getElementById('portal-number'),status=document.getElementById('portal-status'),note=document.getElementById('portal-note'),bar=layer.querySelector('.portal-line i');
  const skip=document.getElementById('portal-skip');
  let W=1,H=1,D=1,raf=0,start=performance.now(),release=0,active=true,ready=0,failed=0,shown=0,assetDone=false,timedOut=false,total=0;
  const limit=4500;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const savedInert=root.inert;
  let watchdog = 0, staticTimer = 0;
  function finish(){
    if(!active)return;
    active=false;cancelAnimationFrame(raf);clearTimeout(watchdog);clearTimeout(staticTimer);
    layer.hidden=true;layer.remove();document.body.classList.remove('portal-running');root.inert=savedInert;
    window.removeEventListener('resize',resize);window.removeEventListener('keydown',onKey);
    onComplete();
  }
  function onKey(e){if(e.key==='Escape')finish()}
  // Image readiness is actual decode completion, not a synthetic time counter.
  function imageReady(img){if(img.complete && !img.naturalWidth)return Promise.reject(new Error('Image unavailable'));return img.decode();}
  const critical=[...root.querySelectorAll('#home img')];
  const jobs=critical.map(imageReady);
  if(document.fonts) jobs.push(document.fonts.ready, ...['Instrument Sans','Instrument Serif','JetBrains Mono'].map(f=>document.fonts.load(`16px "${f}"`).then(fonts=>{if(!fonts.length)throw new Error('Font unavailable')})));
  // The main module and its statically imported CSS are already available here.
  jobs.push(Promise.resolve());total=jobs.length;
  for(const job of jobs)Promise.resolve(job).then(()=>{ready++},()=>{ready++;failed++}).finally(()=>{if(ready===total)assetDone=true});
  // Warm remaining local assets at low priority with bounded concurrency. Never delay the hero for these.
  const criticalUrls=new Set(critical.flatMap(img=>[img.src,img.currentSrc]).filter(Boolean));
  const queue=backgroundAssets.map(path=>new URL(import.meta.env.BASE_URL+path,location.origin).href).filter(url=>!criticalUrls.has(url));
  const saveData=navigator.connection?.saveData;
  if(!saveData){let next=0;const worker=async()=>{while(next<queue.length){const url=queue[next++];try{const res=await fetch(url,{cache:'force-cache',priority:'low',signal:AbortSignal.timeout(15000)});if(res.ok)await res.arrayBuffer()}catch{}}};for(let i=0;i<3;i++)worker();}
  root.inert=true;
  layer.classList.add('portal-live');
  skip.onclick=finish;
  window.addEventListener('resize',resize);
  window.addEventListener('keydown',onKey);
  // A failed frame must never trap the visitor behind the overlay.
  watchdog=setTimeout(finish, 7000);
  if(!c||reduce||!root.querySelector('.hero-name')||!root.querySelector('.portrait-frame')){
    layer.classList.add('portal-static');
    const started=performance.now();
    function updateStatic(){
      if(!active)return;
      const progress=total?ready/total:1;
      number.textContent=String(Math.round(progress*100)).padStart(2,'0');
      bar.style.transform=`scaleX(${progress})`;
      status.textContent=assetDone?'Assets ready':'Preparing essential assets';
      note.textContent='PREPARING THE PORTFOLIO';
      const elapsed=performance.now()-started;
      if(elapsed>=limit||(assetDone&&elapsed>=900))finish();
      else staticTimer=setTimeout(updateStatic,80);
    }
    updateStatic();return finish;
  }
  // Paint immediately after the DOM exists. Existing hero animation continues behind the portal.
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>{x=clamp(x);return x*x*(3-2*x)},out=x=>1-(1-clamp(x))**3;
function resize(){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
function rect(el){const a=el.getBoundingClientRect();return {x:a.x+a.width/2,y:a.y+a.height/2,w:a.width,h:a.height}}
function box(x,y,w,h,r){c.beginPath();c.roundRect(x-w/2,y-h/2,Math.max(.1,w),Math.max(.1,h),Math.min(r,w/2,h/2))}
function hole(x,y,w,h,r){c.save();c.globalCompositeOperation='destination-out';box(x,y,w,h,r);c.fillStyle='#000';c.fill();c.restore()}
function line(x,y,x2,y2,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()}
function text(s,x,y,color,size=10,align='center'){c.fillStyle=color;c.font=`${size}px monospace`;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function target(){let p=rect(document.querySelector('.portrait-frame'));if(p.y-p.h/2>H*.65||p.y+p.h/2>H+5)p=rect(document.querySelector('.hero-name'));return p}
function state(t){const a=rect(document.querySelector('.hero-name')),b=target(),small=W<650;
const A={x:W*.5,y:H*.47,w:Math.min(96,W*.24),h:Math.min(96,H*.16)},B={x:Math.min(W-a.w*.36,Math.max(a.w*.36,a.x)),y:Math.max(H*.23,Math.min(H*.62,a.y)),w:Math.min(W*.78,a.w+14),h:Math.min(H*.30,a.h+40)},C={x:b.x,y:b.y,w:Math.min(W-16,b.w),h:Math.min(H-40,b.h)};
const q=smooth((t-.20)/.78),k=smooth((t-1.18)/1.32),birth=out(t/.50),float=Math.sin(t*3.7)*5*(1-k);let x=mix(mix(A.x,B.x,q),C.x,k),y=mix(mix(A.y,B.y,q),C.y,k)+float,w=mix(mix(A.w*birth,B.w,q),C.w,k),h=mix(mix(A.h*birth,B.h,q),C.h,k);return {x,y,w,h,r:mix(22,12,k),lock:k};}
function draw(now){if(!active)return;const t=(now-start)/1000;if(!release&&t>=2.75&&(assetDone||t*1000>=limit)){timedOut=!assetDone;release=now}const r=release?clamp((now-release)/1250):0,expand=out((r-.20)/.80);const P=state(t);let {x,y,w,h}=P,rad=P.r;const tx=x,ty=y,tw=w,th=h;if(r){x=mix(x,W/2,expand);y=mix(y,H/2,expand);w=mix(w,W+120,expand);h=mix(h,H+120,expand);rad=mix(rad,4,expand)}
c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);const shade=c.createRadialGradient(tx,ty,30,W/2,H/2,Math.hypot(W,H)*.72);shade.addColorStop(0,'#28231e');shade.addColorStop(.65,'#131210');shade.addColorStop(1,'#0e0d0c');c.fillStyle=shade;c.fillRect(0,0,W,H);
// Quiet drafting grid, not a progress spinner.
c.save();c.globalAlpha=1-expand;for(let gx=0;gx<W;gx+=32)for(let gy=0;gy<H;gy+=32){c.fillStyle='#e5d2b815';c.fillRect(gx,gy,1,1)}line(0,ty,W,ty,'#c7b9a114',.7);line(tx,0,tx,H,'#c7b9a114',.7);c.restore();
if(w>1&&h>1){
// Lens shadow and inner reflection are outside the actual transparent opening.
c.save();c.globalAlpha=1-expand;c.shadowColor='#d26c4733';c.shadowBlur=36;box(x,y,w+7,h+7,rad+4);c.fillStyle='#bdb3a226';c.fill();c.restore();hole(x,y,w,h,rad);
c.save();c.globalAlpha=1-expand;const metal=c.createLinearGradient(x-w/2,y-h/2,x+w/2,y+h/2);metal.addColorStop(0,'#eee0c5');metal.addColorStop(.28,'#786b5a');metal.addColorStop(.55,'#e78c71');metal.addColorStop(.8,'#726458');metal.addColorStop(1,'#d7c5a8');box(x,y,w,h,rad);c.strokeStyle=metal;c.lineWidth=1.2;c.stroke();box(x,y,w+12,h+12,rad+6);c.strokeStyle='#d7c5a84a';c.lineWidth=.6;c.stroke();
// Reflected travelling highlight, clipped to the live viewport window.
c.save();box(x,y,w,h,rad);c.clip();const g=c.createLinearGradient(x-w/2,y-h/2,x+w/2,y+h/2);const glint=(Math.sin(t*2.5)+1)/2;g.addColorStop(0,'#fff0');g.addColorStop(Math.max(.001,glint*.8),'#fff0');g.addColorStop(Math.min(.98,glint*.8+.045),'#fff2');g.addColorStop(Math.min(.999,glint*.8+.11),'#fff0');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(x-w/2,y-h/2,w,h);c.restore();
for(const i of [-1,1])for(const j of [-1,1]){let X=x+i*(w/2+13),Y=y+j*(h/2+13),L=13+P.lock*5;line(X,Y,X-i*L,Y,'#e77a5c',1.5);line(X,Y,X,Y-j*L,'#e77a5c',1.5)}
if(w>70&&h>55){for(let i=-3;i<=3;i++){const X=x+i*13;line(X,y-h/2-19,X,y-h/2-19-(i===0?7:3),'#b3a08c80',.7)}text(P.lock>.98?'FRAME LOCKED':'OPTICAL SCAN',x,Math.max(72,y-h/2-37),'#d2bda5',9);if(P.lock>.96){const pulse=Math.sin(Math.min(1,Math.max(0,(t-2.45)/.6))*Math.PI);c.globalAlpha=pulse*(1-expand)*.45;box(x,y,w+18+pulse*16,h+18+pulse*16,rad+8);c.strokeStyle='#e68160';c.lineWidth=1;c.stroke()}}
c.restore();}
const loaded=total?ready/total:1,goal=loaded;shown=mix(shown,goal,.15);number.textContent=String(Math.min(100,Math.round(shown*100))).padStart(2,'0');bar.style.transform=`scaleX(${shown})`;const msg=release?(failed||timedOut?'Opening with fallback':'Ready to reveal'):assetDone?(failed?'Fallback ready':'Assets ready'):'Preparing essential assets';if(status.textContent!==msg)status.textContent=msg;note.textContent=release?'ENTERING THE PORTFOLIO':t>2.45?'FRAME ALIGNED':t>1.2?'LOCATING THE HERO FRAME':'DISCOVERING THE INTERFACE';layer.querySelector('.portal-top').style.opacity=layer.querySelector('.portal-bottom').style.opacity=note.style.opacity=String(1-smooth(r));if(r<1)raf=requestAnimationFrame(safeDraw);else finish();}

  function safeDraw(now){try{draw(now)}catch(error){console.error('[Reality Portal] frame failed',error);finish()}}
  resize();start=performance.now();safeDraw(start);
  return finish;
}
