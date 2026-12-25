// A short handoff between independent HTML documents. No router or history interception.
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const pages={'index.html':'home','work.html':'work','about.html':'about','contact.html':'contact'}
const page=document.body.dataset.page
const portrait='<div class="mini-k"><i></i><i></i><b></b><b></b><em></em><em></em></div>'
const sheets=['type-02','shell2','dream1'].map(file=>'./folio/'+file+'.webp')
function warm(){
 for(const src of sheets){const image=new Image();image.src=src;image.decode().catch(()=>{})}
}
if(!reduce.matches){
 if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:1500})
 else setTimeout(warm,700)
}
const motifs={
 home:portrait,
 work:'<div class="proofs">'+sheets.map(src=>'<i><img alt="" src="'+src+'"></i>').join('')+'</div>',
 about:'<div class="stamp39"><img alt="" src="./prints/face.jpg">JONAH MONG ✳</div>',
 contact:'<div class="env39"><i>✳</i></div>'
}
const names={home:'Home',work:'Work',about:'About',contact:'Contact'}
const transition=document.createElement('dialog')
transition.id='cross39'
transition.setAttribute('aria-label','Changing pages')
document.body.append(transition)
function paint(key,stage){
 transition.dataset.to=key
 transition.className=stage
 transition.innerHTML='<div class="transition-art">'+motifs[key]+'</div><strong>'+names[key]+'</strong>'
 transition.showModal()
}
function release(){
 transition.close()
 transition.replaceChildren()
}
if(window.arrival39&&!reduce.matches){
 paint(page,'incoming')
 setTimeout(release,485)
}
document.documentElement.classList.remove('pending39')
window.addEventListener('pageshow',e=>{if(e.persisted){release();document.querySelector('#menu[open]')?.close()}})
window.addEventListener('pageswap',e=>{if(transition.open)e.viewTransition?.skipTransition()})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]')
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||reduce.matches||a.hasAttribute('download')||a.target&&a.target!=='_self')return
 const url=new URL(a.href),key=pages[url.pathname.split('/').pop()]
 if(!key||key===page||url.origin!==location.origin||new URL('.',url).href!==new URL('.',location.href).href||url.hash||url.searchParams.has('ar'))return
 e.preventDefault()
 if(transition.open)return
 paint(key,'outgoing')
 const go=setTimeout(()=>{
  try{sessionStorage.setItem('jm-nav',JSON.stringify([url.href,Date.now()]))}catch{}
  location.assign(url.href)
  setTimeout(release,2200)
 },370)
 transition.oncancel=()=>clearTimeout(go)
},true)

export function boot(splash,ready,enter){
 const bar=splash.querySelector('progress'),percent=splash.querySelector('output'),status=splash.querySelector('.boot-line')
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
 let returning=false
 try{ returning=!!sessionStorage.getItem('jm-awake');sessionStorage.setItem('jm-awake','1') }catch{}
 const start=performance.now()
 let done=false,frame
 function draw(now){
  const elapsed=now-start
  const n=done?100:Math.floor(96*(1-Math.exp(-elapsed/650)))
  bar.value=n
  percent.textContent=n+'%'
  status.textContent=done?'Ready lah!':elapsed>1120?'Almost there lah…':elapsed>560?(returning?'One more round…':'Finding the missing pixels…'):(returning?'Welcome back!':'Waking up Kern…')
  if(!done)frame=requestAnimationFrame(draw)
 }
 const watch=e=>{
  const rect=splash.querySelector('.mini-k').getBoundingClientRect()
  splash.style.setProperty('--gx',Math.max(-1,Math.min(1,(e.clientX-rect.left-rect.width/2)/150))*20+'%')
  splash.style.setProperty('--gy',Math.max(-1,Math.min(1,(e.clientY-rect.top-rect.height/2)/150))*18+'%')
 }
 window.addEventListener('pointermove',watch)
 draw(start)
 Promise.race([Promise.allSettled([...ready,wait(1590)]),wait(2600)]).then(async()=>{
  done=true;cancelAnimationFrame(frame);draw(performance.now())
  window.removeEventListener('pointermove',watch)
  if(!splash.isConnected||reduce.matches){splash.remove();enter();return}
  splash.classList.add('ready39')
  await wait(410)
  enter()
  await wait(490)
  splash.remove()
 })
}
