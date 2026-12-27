// Plain DOM footer. All assets are local and resolve relative to the portfolio.
const footer=document.querySelector('footer')
const root=footer.attachShadow({mode:'open'})
for(const [family,url] of [['Instrument','serif'],['Inter','inter']]){
 const face=new FontFace(family,'url("./offline/'+url+'.woff2")')
 document.fonts.add(face);face.load().catch(()=>{})
}
root.innerHTML=`
<style>
:host{display:block;color:white}
*{box-sizing:border-box}
.scene{height:100svh;min-height:420px;isolation:isolate;position:relative;overflow:hidden;background:#315588;color:white;text-align:left;font:400 clamp(15px,1.025vw,24px)/1.5 Inter,Arial,sans-serif;letter-spacing:normal}
canvas,.scene:after,.sky,video,.still,.hillscape{position:absolute;width:100%;height:100%;inset:0;pointer-events:none}
video,.still,.hillscape{inset:auto auto 0 50%;transform:translateX(-50%);object-fit:cover;object-position:center bottom;z-index:-3}
.sky{display:none;z-index:-4}
.scene:after{content:"";background:linear-gradient(#051431a6,transparent 39%);z-index:-1}
canvas{z-index:-2}
.grid{display:grid;grid-template-columns:31% 24% 24% 21%;padding:clamp(60px,4.1vw,104px) 5.5vw 0}
button,a{color:inherit;font:inherit;cursor:pointer;line-height:inherit;text-decoration:none}
button{border:none;padding:0;background:none}
h3,.power{font:400 clamp(26px,1.84vw,52px)/1 Instrument,Georgia,serif;margin:0 0 min(2.1vw,4vh)}
.power{font-size:clamp(42px,3.05vw,92px);display:flex;align-items:center;gap:.21em;margin:0 0 .28em}
svg{width:.83em;height:1.05em;transition:filter .28s,transform .2s;overflow:visible}
.power:hover svg{filter:drop-shadow(0 0 9px white)}
.power:active svg{transform:scale(.94)}
circle{opacity:var(--lit,0);filter:blur(4px)}
p{margin:0;max-width:19ch}
small{display:block;margin-top:min(2vw,4vh);font-size:.86em}
a,.copy{display:block;position:relative;width:fit-content;max-width:100%;margin:.75em 0;overflow-wrap:anywhere}
a:after,.copy:after{content:'';position:absolute;inset:auto 0 0;height:max(1px,.084vw);background:white;transform-origin:right;transform:scaleX(0);transition:transform .32s}
a:hover:after,.copy:hover:after{transform-origin:left;transform:scaleX(1)}
.grid>div{min-width:0}
@media(min-width:761px) and (max-aspect-ratio:11/8){
 .grid{grid-template-columns:29% 19% 19% 33%;padding-top:90px}
}
@media(min-width:761px) and (min-aspect-ratio:11/8){
 .grid{grid-template-columns:31% 21% 21% 27%}
}
@media(min-width:761px) and (min-aspect-ratio:19/10){
 .scene{min-height:51vw}.grid{padding-top:3.7vw}
}
@media(max-width:760px){
 .scene{height:auto;min-height:100svh;display:flex;flex-direction:column;justify-content:space-between;padding-bottom:78vw}
 .grid{grid-template-columns:1fr 1fr;gap:24px 8px;padding:72px 6vw 12px}
 .grid>div:first-child,.grid>div:last-child{grid-column:span 2}
 p{max-width:32ch}small{margin-top:10px}
 .grid>div:last-child{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}
 .grid>div:last-child h3{display:none}
 .grid>div:last-child>*{margin:0}
 a,.copy{min-height:32px;display:flex;align-items:center}
 h3{margin-bottom:12px}a{margin:.42em 0}
 video,.still,.hillscape{width:170%;height:auto;aspect-ratio:16/9;mask-image:linear-gradient(transparent,#000 18%)}
 .sky{display:block;filter:blur(18px);inset:-25px;width:calc(100% + 50px);height:calc(100% + 50px)}
 .scene:after{background:linear-gradient(#05143199,#05143144 54%,transparent 75%)}
}
@media(prefers-reduced-motion:reduce){video,.effects,.sky{display:none!important}*{transition:none!important}}

video,.still{opacity:0}
.hillscape{position:absolute;display:block}
.mascot{position:absolute;pointer-events:none;z-index:-2;aspect-ratio:1;transform:translate(-50%,-50%)}
.mascot img{position:absolute;inset:24% 22% auto;width:56%;height:54%;object-fit:contain}
.mascot.rendered img{display:none}
.mascot canvas{z-index:1}
.shadow{position:absolute;pointer-events:none;z-index:-2;transform:translate(-50%,-50%);background:radial-gradient(ellipse,#091523bf 0%,#15182570 39%,transparent 70%)}
.effects{z-index:0}
.grid{position:relative;z-index:1}
@media(max-width:760px){.hillscape{height:95.625vw}}
@media(min-width:761px) and (max-height:650px){
 .grid{padding-top:62px}h3,.power{margin-bottom:10px}a,.copy,small{margin:.45em 0}
}
@media(max-width:760px) and (max-height:680px){.grid{gap:12px;padding-top:64px}.scene{padding-bottom:62vw}.grid a{margin:0}}
</style>
<div class="scene">
<canvas class="sky" width="100" height="6"></canvas>
<img class="still" src="./offline/hill.jpg" alt="" loading="eager">
<video muted playsinline preload="none" aria-hidden="true" disablepictureinpicture></video>
<canvas width="1920" height="1080" class="hillscape"></canvas>
<div class="shadow"></div><div class="mascot" aria-hidden="true"><img src="./media/kern.webp" alt=""></div>
<canvas class="effects"></canvas>
<div class="grid">
<div><button class="power" aria-label="Switch Kern offline" aria-pressed="false">Kern
<svg viewBox="0 0 50 62" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" aria-hidden="true">
<circle cx="25" cy="38" r="19"/><path d="M14.2 22.6 A19 19 0 1 0 35.8 22.6 M25 6.5 V33"/></svg></button>
<p>One last move before I log off.</p><small>© 2026 Jonah Mong</small></div>
<div><h3>Explore</h3><a href="./index.html">Home</a><a href="./work.html">Work</a><a href="./about.html">About</a><a href="./index.html#camera">Kern in AR</a></div>
<div><h3>Elsewhere</h3><a href="https://www.behance.net/mongjonah">Behance</a><a href="https://www.linkedin.com/in/jonah-mong-329883391">LinkedIn</a><a href="https://github.com/Jonah0412">GitHub</a></div>
<div><h3>Get in touch</h3><a href="mailto:mongjonah1229@gmail.com">mongjonah1229@gmail.com</a><button class="copy">Copy email</button><a href="#top">Back to top ↑</a></div>
</div></div>`
const q=s=>root.querySelector(s),v=q('video'),sky=q('.sky').getContext('2d'),fx=q('.effects'),ctx=fx.getContext('2d'),power=q('.power')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const mascot=q('.mascot'),hill=q('.hillscape').getContext('2d'),poster=q('.still')
let lastTime=-1
// Reframe the two unobstructed sides of the locked shot. Feather their join behind Kern.
const side=document.createElement('canvas')
side.width=1020;side.height=1080
const mix=side.getContext('2d'),fade=mix.createLinearGradient(0,0,120,0)
fade.addColorStop(0,'transparent');fade.addColorStop(1,'black')
function landscape(){
 const playing=v.readyState>=2&&!reduced.matches
 const source=playing?v:poster
 const width=playing?v.videoWidth:poster.naturalWidth
 if(!width)return
 const scale=width/1920
 hill.drawImage(source,0,0,720*scale,1080*scale,0,0,1020,1080)
 mix.globalCompositeOperation='copy'
 mix.drawImage(source,1200*scale,0,720*scale,1080*scale,0,0,1020,1080)
 mix.globalCompositeOperation='destination-in'
 mix.fillStyle=fade;mix.fillRect(0,0,1020,1080)
 hill.drawImage(side,900,0)
 if(innerWidth<=760)sky.drawImage(source,0,0,width,12,0,0,100,6)
}
poster.onload=landscape
v.onseeked=landscape
import('./kern.js').then(({mountKern})=>mountKern(mascot,footer,reduced,'hill')).catch(()=>{})
let state='ready',visible=false,frame,flight=0,lit=0,w,h,x,y,k,started=false
q('.copy').onclick=async e=>{
 const button=e.currentTarget
 try{await navigator.clipboard.writeText('mongjonah1229@gmail.com');button.textContent='Copied'}
 catch{button.textContent='Select the email above'}
 setTimeout(()=>button.textContent='Copy email',2000)
}
q('a[href="#top"]').onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})}
function measure(){
 const r=fx.getBoundingClientRect(),box=q(".hillscape").getBoundingClientRect(),d=Math.min(devicePixelRatio,2)
 w=r.width;h=r.height;fx.width=w*d;fx.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 k=Math.max(box.width/1920,box.height/1080);x=(w-1920*k)/2;y=h-1080*k
 Object.assign(mascot.style,{width:930*k+'px',left:w/2+'px',top:y+651*k+'px'})
 Object.assign(q('.shadow').style,{width:580*k+'px',height:112*k+'px',left:w/2+35*k+'px',top:y+904*k+'px'})
 landscape()
}
new ResizeObserver(measure).observe(footer)
function play(){
 v.muted=true
 v.play().catch(err=>{if(err.name!=='AbortError'){state='ready';power.setAttribute('aria-label','Play Kern’s scene')}})
}
let videoURL
async function switchOn(){
 if(!v.src){
  state='loading'
  const file='./offline/'+(innerWidth<=900?'hill-small':'hill')+'.mp4'
  try{
   const response=await fetch(file)
   if(!response.ok)throw new Error('Scene unavailable')
   videoURL=URL.createObjectURL(await response.blob())
   v.src=videoURL
  }catch{v.src=file}
  if(reduced.matches||!visible){state='ready';started=false;return}
 }
 state='starting';flight=lit=0;power.style.setProperty('--lit',0)
 power.setAttribute('aria-pressed','false');power.setAttribute('aria-label','Switch Kern offline')
 v.currentTime=.6;play()
}
power.onclick=()=>{
 if(reduced.matches||state==='loading'||state==='closing'||state==='flying')return
 if(state==='online'||state==='starting'){
  state='closing';power.setAttribute('aria-pressed','true');power.setAttribute('aria-label','Switch Kern online')
  v.currentTime=2.3;play()
 }else switchOn()
}
const stars=Array.from({length:22},(_,i)=>[(.03+i*.618)%1,.04+((i*23)%41)/100,i*.73])
function draw(now){
 frame=0
 if(!visible||document.hidden||reduced.matches)return
 const t=v.currentTime
 if(state==='starting'&&t>=2.3&&!v.seeking){v.pause();state='online';v.currentTime=2.3}
 if(state==='closing'&&t>=4.72&&!v.seeking){flight=now;state='flying'}
 if(lastTime!==t){landscape();lastTime=t}
 const clamp=n=>Math.max(0,Math.min(1,n))
 const awake=clamp((t-1.14)/.54)*clamp((4.69-t)/.7)
 mascot.dataset.awake=awake
 const night=clamp((t-2.7)/1.8)
 mascot.style.filter='brightness('+(1.01-.51*night)+') drop-shadow(0 0 '+(3+night*8)+'px #afbfff38)'
 ctx.clearRect(0,0,w,h)
 ctx.fillStyle='#fff'
 for(const [i,[a,b,p]] of stars.entries()){
  const opacity=Math.min(1,Math.max(0,10+(t-2.7)*7-i))
  const intensity=(.5+.5*Math.cos(now*.002+p))**3
  ctx.save();ctx.globalAlpha=(i<10?1:opacity)*intensity*.85;ctx.translate(a*w,b*h)
  const r=2+intensity*4;ctx.beginPath()
  for(let n=0;n<8;n++){const z=n%2?r*.19:r;ctx.lineTo(Math.cos(n*Math.PI/4)*z,Math.sin(n*Math.PI/4)*z)}
  ctx.fill();ctx.restore()
 }
 if(flight){
  const u=Math.min(1,(now-flight)/780),f=u<.5?4*u**3:1-4*(1-u)**3
  const b=q('svg').getBoundingClientRect(),r=fx.getBoundingClientRect(),ex=b.left+b.width/2-r.left,ey=b.top+b.height*.61-r.top
  const sx=w/2-14*k,sy=y+694*k,m=1-f
  const px=m*m*sx+2*m*f*(sx-w*.08)+f*f*ex,py=m*m*sy+2*m*f*(ey-32)+f*f*ey
  const size=3+5*Math.sin(u*Math.PI),halo=ctx.createRadialGradient(px,py,0,px,py,size*6)
  halo.addColorStop(0,'white');halo.addColorStop(.16,'white');halo.addColorStop(.35,'#deecff77');halo.addColorStop(1,'#ffffff00')
  ctx.fillStyle=halo;ctx.fillRect(px-size*6,py-size*6,size*12,size*12)
  if(u===1){flight=0;state='night';lit=now}
 }
 if(lit)power.style.setProperty('--lit',Math.max(0,.9-(now-lit)/1000))
 frame=requestAnimationFrame(draw)
}
function update(){
 power.disabled=reduced.matches
 if(reduced.matches){
  mascot.style.filter='none'
  landscape()
 }
 if(reduced.matches||!visible||document.hidden){v.pause();return}
 if(state==='loading')return
 if(!started){
  started=true
  root.querySelectorAll('.grid>div>*').forEach((el,i)=>el.animate([{opacity:0,translate:'0 .53vw'},{opacity:1,translate:'0 0'}],{duration:900,delay:i*60,fill:'backwards'}))
  switchOn()
 }else if(['closing','starting','flying'].includes(state))play()
 if(!frame)frame=requestAnimationFrame(draw)
}
new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.35;update()},{threshold:[0,.35]}).observe(footer)
document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update)
