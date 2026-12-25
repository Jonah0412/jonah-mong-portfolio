const reduce=matchMedia('(prefers-reduced-motion: reduce)')
// Keep normal link navigation so the browser can snapshot and transition immediately.
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]')
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return
 const url=new URL(a.href)
 if(url.origin!==location.origin||url.pathname===location.pathname||url.hash)return
 try{sessionStorage.setItem('jm-nav',JSON.stringify([url.href,Date.now()]))}catch{}
})
window.addEventListener('pageshow',e=>{if(e.persisted)document.querySelector('#menu[open]')?.close()})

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
