import {gsap} from 'gsap'
import {coverArt,exhibit,activateExhibit} from './exhibits.js'
import {setupCamera} from './camera.js'
const $=selector=>document.querySelector(selector)
const projects=[
 {id:'kke',name:'KKE Cleaning Services',kind:'Client website',role:'Research, UI/UX, development & launch',url:'259867877/KKE-Cleaning-Services-Website-UIUX-Design',headline:'A first website for a local business.',intro:'KKE has cleaned homes, factories and offices around Seremban since 2007. A referral could give someone a phone number, but where could they see the work? For my final-year project I took the company’s first official site from Figma to launch.',sections:[
 ['Who is visiting?','An office manager needs to check scope and scheduling. A homeowner might just want to know what a post-renovation clean includes. I grouped the work into five services so both can start with the space they recognise.',['caseba5','case616']],
 ['Show the difference.','I kept the original logo and paired deep blue with lime green. Visitors can filter the work by site type and drag a comparison slider to explore a before-and-after example.',['case276','case9f9']],
 ['Ask for a quote.','The form asks about the site first, then the schedule and contact details. PHP records the enquiry for follow-up. A WhatsApp link gives people a quicker way to ask a question. I built the responsive pages in HTML, CSS and JavaScript and deployed them on KKE’s own domain.',['case478']]]},
 {id:'reel',name:'Showreel',kind:'Motion design',role:'Design, animation & editing',url:'254520419/Showreel-MONG-FOO-YUEN',headline:'Thirty seconds in motion.',intro:'I cut together advertising, product studies and web interfaces. Each cut gives the eye a new place to land, from a headline to a product to a small movement on a screen.',video:'showreel',sections:[['From frame to frame','A fast edit can hide small details. Here are two stills to pause on.',['@showreel-a','@showreel-b']]]},
 {id:'photo',name:'Portrait Photography',kind:'Photography',role:'Art direction, photography & retouching',url:'248386559/Portrait-Photography',headline:'Off the air.',intro:'A television and a radio became my studio props. I used the hard edges of the old electronics to frame the softer lines of the pose, then let the cables run out of shot.',sections:[['The studio series','Changing the camera height and the direction of the gaze shifts the relationship between the person and the props.',['@photo-b','@photo-c']]]},
 {id:'ps',name:'The Evolution of Play',kind:'Motion graphics',role:'Student concept · Research & animation',url:'255918003/PlayStation-The-Evolution-of-Play',headline:'A timeline you can play.',intro:'For this PlayStation motion study, I traced the changes in console design from one generation to the next. The familiar controller symbols tie the sequence together.',sections:[['A colour for each era','I pulled colour cues from each console generation and arranged the reveals chronologically in After Effects.',['artf4030','art395bf']]]},
 {id:'mulut',name:'Mulut Tempayan',kind:'Illustration',role:'Storybook illustration & layout',url:'235189315/Illustration-Storybook-MULUT-TEMPAYAN',headline:'A story told in layers.',intro:'In Malay, mulut tempayan describes someone who can’t keep a secret. I turned that idea into a children’s story, using the shapes of leaves and branches to frame two very expressive birds.',sections:[['Beyond the page','The layered forest carries from the illustrated spreads into a set of wallpapers and a phone theme.',['art3b6a9','art64a5b','arta40b5']]]},
 {id:'type',name:'Type Play',kind:'Typography',role:'Graphic design & copywriting',url:'226138573/Type-Play-and-Copywriting',headline:'Read it. Hear it.',intro:'What does a line about sound look like? For a series of social posts about phones, audio and connectivity, I paired short lines of copy with lettering that acts out the message.',sections:[['A different voice for each line','Pixels, reflective chrome and dot patterns change the tone before the viewer reads a word.',['@typeplay-a','@typeplay-b','@typeplay-c']]]},
 {id:'style',name:'Shell Style Frames',kind:'Art direction',role:'Student concept · Motion graphics',url:'252580393/STYLE-FRAME-Motion-Graphic',headline:'Before the first keyframe.',intro:'I explored a visual direction for a Shell motion graphics brief. The blue and violet fields give the red and yellow mark a place to stand out, even in a busy frame.',sections:[['From references to frames','The boards bring the visual references, colour transitions and proposed scenes together.',['art0aa6d','art3184f']]]},
 {id:'surreal',name:'Surreal Dreamscape',kind:'Digital imaging',role:'Concept, sketching & compositing',url:'230475915/SURREAL-DREAMSCAPE',headline:'Gravity takes a day off.',intro:'I started with the idea of floating islands, then collected fragments of landscapes that could share one sky. The challenge was making impossible distances feel believable.',sections:[['Making the landscape','A rough sketch placed the islands. Matching the direction of the light and the scale of the waterfalls helped the individual photographs sit together.',['art9c0e5','art9dfb8']]]},
 {id:'mwc',name:'Mobile World Congress',kind:'Kinetic type',role:'Student concept · After Effects',url:'219263647/Mobile-World-Congress-%28MWC%29',headline:'Type in motion.',intro:'A 30-second vertical typography piece about technology and connection. I used the tall proportions of a phone screen to make words stack, spin and slide into place.',video:'mwc',sections:[['Setting the pace','The soft gradients hold still long enough for each change in the lettering to register.',['@mwc-a','@mwc-b']]]}
]
const media=key=>key.startsWith('+')?'./folio/'+key.slice(1)+'.webp':key.startsWith('@')?'./assets/'+key.slice(1)+'.webp':'./media/'+key+'.webp'
const image=(key,desc)=>'<img loading="lazy" src="'+media(key)+'" alt="'+desc+'">'
const path=p=>'#work/'+p.id
const num=i=>String(i+1).padStart(2,'0')
const count=projects.length, wrap=n=>(n+count)%count
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const title=document.title
const tab=$('#tab'),menu=$('#menu'),detail=$('#detail'),project=$('#project'),kern=$('#kern')
let pull,drag
function openMenu(){displayMenu()}
tab.onclick=openMenu
tab.onpointerdown=e=>{pull=e.clientY;tab.setPointerCapture(e.pointerId)}
tab.onpointermove=e=>{if(pull!=null)tab.style.transform='translateY('+Math.max(0,Math.min(82,e.clientY-pull))+'px)'}
tab.onlostpointercapture=()=>{tab.style.transform='';pull=null}
tab.onpointerup=e=>{if(pull!=null&&e.clientY-pull>20)openMenu()}

const faces=[...document.querySelectorAll('.gaze')]
const page=document.body.dataset.page
const desk=$('.peek')
const home=$('#home')
let menuAnim
function displayMenu(){
 if(menu.open)return
 menu.showModal();scheduleLook();tab.setAttribute('aria-expanded','true')
 if(motion.matches)return
 menuAnim?.kill()
 menuAnim=gsap.timeline().fromTo(menu,{clipPath:'ellipse(8% 0% at 92% 0%)'},{clipPath:'ellipse(160% 160% at 92% 0%)',duration:.65,ease:'power3.inOut'})
 .fromTo('nav a',{yPercent:68,opacity:0},{yPercent:0,opacity:1,stagger:.054,duration:.48,ease:'power3.out',clearProps:'opacity,transform'},.22)
 .fromTo('.menu-face',{yPercent:115},{yPercent:0,duration:.73,ease:'back.out(1.25)',clearProps:'transform'},.3)
}
function hideMenu(instant=false){
 menuAnim?.kill()
 const done=()=>{menu.close();menu.style.clipPath=''}
 if(instant||motion.matches){done();return}
 menuAnim=gsap.to(menu,{clipPath:'ellipse(8% 0% at 92% 0%)',duration:.46,ease:'power3.inOut',onComplete:done})
}
menu.oncancel=e=>{e.preventDefault();hideMenu()}

menu.onclick=e=>{if(e.target.closest('a,button'))hideMenu(!!e.target.closest('a'))}
menu.onclose=()=>tab.setAttribute('aria-expanded','false')
let pointer=null,gazeFrame=0
function look(){
 gazeFrame=0
 if(!menu.open&&desk?.classList.contains('rendered'))return
 const active=menu.open ? faces[0] : faces[1]
 if(!active)return
 const r=active.getBoundingClientRect()
 if(!r.width||r.top>innerHeight||r.bottom<0)return
 for(const eye of active.children){
  const box=eye.getBoundingClientRect()
  const dx=pointer ? pointer.x-box.left-box.width*.5 : 0
  const dy=pointer ? pointer.y-box.top-box.height*.51 : 0
  const distance=Math.hypot(dx,dy,box.width*.95)
  const x=dx/distance*69
  const y=pointer ? dy/distance*59 : -30
  eye.firstElementChild.style.transform='translate('+x+'%,'+y+'%)'
 }
}
function scheduleLook(){if(!gazeFrame&&!motion.matches)gazeFrame=requestAnimationFrame(look)}
function aim(e){pointer={x:e.clientX,y:e.clientY};scheduleLook()}
function relax(){pointer=null;scheduleLook()}
window.addEventListener('pointermove',aim,{passive:true})
window.addEventListener('pointerdown',aim,{passive:true})
document.documentElement.addEventListener('pointerleave',relax)
window.addEventListener('blur',relax)
window.addEventListener('resize',scheduleLook)
window.addEventListener('scroll',scheduleLook,{passive:true})
menu.addEventListener('close',scheduleLook)

if(page==='Contact'){
$('#copy').onclick=async e=>{
 const el=e.currentTarget,email=$('.email a')
 try{await navigator.clipboard.writeText(email.textContent);el.textContent='Copied!'}
 catch{const range=document.createRange();range.selectNodeContents(email);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);el.textContent='Select & copy'}
 setTimeout(()=>el.textContent='Copy',2300)
}


 const local=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',hour:'2-digit',minute:'2-digit'})
 const tick=()=>$('#localTime').textContent=local.format(new Date())
 tick();setInterval(tick,15000)
 const fallback=()=>{
   desk.insertAdjacentHTML('beforeend','<img class="still-kern" src="./media/kern.webp" alt="">')
   desk.onclick=()=>{
     const show=desk.getAttribute('aria-pressed')!=='true'
     desk.setAttribute('aria-pressed',String(show))
     desk.setAttribute('aria-label',show?'Return Kern to his peeking pose':'Show Kern')
     desk.querySelector('.prompt').textContent=show?'Tap to hide':'Tap Kern'
   }
 }
 import('./kern.js').then(({mountKern})=>{if(!mountKern(desk,$('footer'),motion,true))fallback()}).catch(fallback)
}
if(page==='About'){
 const pad=$('.stampTable')
 const marks=[]
 function stamp(x,y){
  const ink=new Image(); ink.src='./prints/face.jpg'; ink.alt=''
  ink.style.cssText='left:'+x+'%;top:'+y+'%;rotate:'+(Math.random()*70-35)+'deg'
  pad.append(ink);marks.push(ink)
  if(marks.length>18)marks.shift().remove()
  if(!motion.matches)ink.animate([{scale:1.8,opacity:0},{scale:.85,opacity:1},{scale:1}],{duration:310})
  $('#undo').hidden=false
 }
 pad.onclick=e=>{
  if(e.target.closest('#undo')){marks.splice(0).forEach(m=>m.remove());$('#undo').hidden=true;return}
  const rect=pad.getBoundingClientRect()
  if(e.target.closest('#stamp'))stamp(Math.random()<.5?10+Math.random()*21:69+Math.random()*21,20+Math.random()*60)
  else stamp((e.clientX-rect.left)/rect.width*100,(e.clientY-rect.top)/rect.height*100)
 }
}
if(page==='Work')setupWork()
function setupWork(){
 const word=$('#home h1')
 const listing=$('#collection')
 const draw=$('#draw'),pick=$('#pick')
 const mode=$('#mode')
 listing.innerHTML=projects.map((p,i)=>'<a class="entry" data-id="'+p.id+'" href="'+path(p)+'"><div class="cover">'+coverArt(p,media)+'</div><div class="entryTitle"><span>'+p.name+'</span><span class="diagonal" aria-hidden="true"></span></div><div class="discipline">'+p.kind+'</div></a>').join('')
 mode.onclick=()=>{
  const list=listing.classList.toggle('list')
  mode.setAttribute('aria-pressed',list)
  mode.lastElementChild.textContent=list?'Gallery view':'Index view'
  if(!motion.matches)gsap.fromTo('.entry',{opacity:0,y:15},{opacity:1,y:0,duration:.35,stagger:.025,overwrite:true,clearProps:'opacity,transform'})
 }
 draw.onclick=()=>{
  const group=projects.filter(p=>path(p)!==pick.hash)
  const p=group[Math.floor(Math.random()*group.length)]
  pick.hidden=false;pick.href=path(p);pick.textContent=p.name+' ↗'
  if(!motion.matches)pick.animate([{opacity:0,transform:'translateY(14px) rotate(-5deg)'},{opacity:1,transform:'none'}],{duration:390})
 }
 const modelReady=import('./kern.js').then(({mountKern})=>!motion.matches&&mountKern(kern,home,motion)).catch(()=>false)
 modelReady.then(on=>{if(!on)kern.onclick=()=>{if(!motion.matches)kern.animate([{rotate:'0deg'},{rotate:'360deg'}],{duration:680})}})
 for(const [i,letter] of [...word.querySelectorAll('b')].entries()){
 const glyph=letter.querySelector('svg')
 function play(){
  if(motion.matches)return
  gsap.killTweensOf(glyph)
  const poses=[{rotation:-13,yPercent:-17},{rotateY:180,yPercent:-9},{scaleY:1.24,yPercent:-6},{rotation:15,scale:1.14},{scaleX:1.15,scaleY:.78},{rotation:-9,scale:1.16},{rotation:140,yPercent:-11},{rotationX:48,yPercent:-12},{rotation:18,yPercent:-14}]
  gsap.timeline().to(glyph,{...poses[i],duration:.3,ease:'power2.out'}).to(glyph,{scaleX:1,scaleY:1,rotationX:0,rotationY:0,rotation:0,yPercent:0,duration:1.05,ease:'elastic.out(1,.4)',clearProps:'transform'})
 }
 letter.onpointerenter=e=>{if(e.pointerType==='mouse')play()}
 letter.onpointerdown=play
}


 function reveal(){
  const splash=$('#loading')
  if(!splash||splash.hidden)return
  gsap.to(splash,{yPercent:-101,duration:.48,ease:'power3.inOut',onComplete:()=>splash.remove()})
  gsap.from('#home h1 b',{yPercent:45,rotateX:-45,opacity:0,duration:.68,stagger:.03,delay:.15,ease:'power3.out',clearProps:'transform,opacity'})
 }
 if(!$('#loading').hidden)setTimeout(reveal,660)
 const preview=listing.querySelector('video')
 if(preview){
  const play=()=>{if(!motion.matches&&!project.open&&!menu.open&&!$('#scanner').open&&!listing.classList.contains('list')&&!document.hidden&&preview.getBoundingClientRect().bottom>0&&preview.getBoundingClientRect().top<innerHeight)preview.play().catch(()=>{});else preview.pause()}
  new IntersectionObserver(play).observe(preview)
  document.addEventListener('visibilitychange',play)
  motion.addEventListener('change',play)
  for(const el of [project,menu,$('#scanner'),listing])new MutationObserver(play).observe(el,{attributes:true,attributeFilter:['open','class']})
 }
 setupCamera()
let caseAnim,origin=null,caseTimeline=0
function aperture(anchor){
 if(!anchor||!anchor.isConnected||anchor.closest('#menu'))return null
 const r=anchor.getBoundingClientRect()
 if(!r.width||r.bottom<0||r.top>innerHeight)return null
 const left=Math.max(0,r.left),right=Math.max(0,innerWidth-r.right)
 const top=Math.max(0,r.top),bottom=Math.max(0,innerHeight-r.bottom)
 return 'inset('+[top,right,bottom,left].join('px ')+'px round 18px)'
}
const full='inset(0px 0px 0px 0px round 0px)'
const fold='inset(100% 0px 0px 0px round 0px)'
function openTransition(switching){
 caseTimeline++
 caseAnim?.kill()
 if(motion.matches){project.style.clipPath='';return}
 caseAnim=gsap.timeline()
 if(!switching){
  const from=aperture(origin)||fold
  caseAnim.fromTo(project,{clipPath:from},{clipPath:full,duration:.62,ease:'power3.inOut',clearProps:'clipPath'})
 }else project.style.clipPath=''
 caseAnim.fromTo(project.dataset.id==='kke'?'#detail .meta,#detail h2,#detail .lead img,#detail .lead>div':'.feature > :first-child',
 {y:switching?45:65,opacity:.02,rotateX:-9},{opacity:1,y:0,rotateX:0,duration:.68,stagger:.065,ease:'power3.out',clearProps:'transform,opacity'},switching?0:.15)
}
function dismiss(){
 const id=++caseTimeline
 caseAnim?.kill()
 const finish=()=>{
  if(caseTimeline!==id)return
  project.close()
  project.style.clipPath=''
  detail.replaceChildren()
  origin=null
 }
 $('#project video')?.pause()
 if(motion.matches){finish();return}
 caseAnim=gsap.fromTo(project,{clipPath:full},{clipPath:aperture(origin)||fold,duration:.48,ease:'power3.inOut',onComplete:finish})
}
const progress=document.createElement('div')
progress.className='reading';progress.setAttribute('aria-hidden','true')
project.prepend(progress)
project.addEventListener('scroll',()=>{
 progress.style.transform='scaleX('+Math.max(0,Math.min(1,project.scrollTop/Math.max(1,project.scrollHeight-project.clientHeight)))+')'
},{passive:true})


const navigate=el=>el.scrollIntoView()
function show(p){
 const switching=project.open
 project.dataset.id=p.id
 const i=projects.indexOf(p),next=projects[wrap(i+1)]
 document.title=p.name+' — Jonah Mong'
 project.setAttribute('aria-label',p.name)
 if(p.id!=='kke'){
  detail.innerHTML=exhibit(p,next,media)
  activateExhibit(detail,project,motion)
 }else detail.innerHTML='<div class="meta">'+num(i)+' / '+num(count-1)+' &nbsp; · &nbsp; '+p.kind+'</div><h2>'+p.name+'</h2><div class="lead">'+image(p.id==='kke'?'case1b8':p.id,p.name+' cover')+'<div><small>'+p.role+'</small><h3 style="margin-top:.45em">'+p.headline+'</h3><p>'+p.intro+'</p>'+
 (p.id==='kke'?'<a class="link" href="https://kkecleaningservice.com/" target="_blank" rel="noopener">Visit website<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a>':'')+
 '<a class="link external" href="https://www.behance.net/gallery/'+p.url+'" target="_blank" rel="noopener">Behance<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a></div></div>'+
 p.sections.map(([name,copy,keys])=>'<div class="note"><h3>'+name+'</h3><p>'+copy+'</p></div><div class="frames">'+keys.map((key,j)=>'<button class="enlarge" aria-label="Enlarge '+name+' image '+(j+1)+'">'+image(key,p.name+' · '+name+' — '+(j+1))+'</button>').join('')+'</div>').join('')+
 '<a class="nextcase" href="'+path(next)+'"><small>Next project / '+num(wrap(i+1))+'</small>'+next.name+'<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a>'
 if(p.id==='kke')attachComparison()
 if(!project.open)project.showModal()
 progress.style.transform='scaleX(0)'
 openTransition(switching)
 project.scrollTop=0;$('#project .close').focus({preventScroll:true})
}
function route(){
 if(['#about','#contact'].includes(location.hash)){location.replace('./'+location.hash.slice(1)+'.html');return}
 if(viewer.open)viewer.close()
 const p=projects.find(p=>path(p)===location.hash)
 if(menu.open)menu.close()
 if(p){show(p);return}
 if(project.open)dismiss()
 document.title=title
}
function closeCase(){
 if(history.state?.case){history.back();return}
 history.replaceState(null,'','#work');route();navigate($('#work'))
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!projects.some(p=>path(p)===a.hash))return
 e.preventDefault()
 if(!project.open)origin=a
 if(project.open)history.replaceState(history.state,'',a.hash)
 else history.pushState({case:true},'',a.hash)
 route()
 if(a.classList.contains('watch')&&$('#detail video')){
  const player=$('#detail video')
  project.scrollTop=player.offsetTop-(project.clientHeight-player.offsetHeight)/2
  player.focus({preventScroll:true})
  player.play().catch(()=>{})
 }
})
project.oncancel=e=>{e.preventDefault();closeCase()}
$('#project .close').onclick=closeCase
addEventListener('hashchange',route)
// Keep the original comparison available at the booth without submitting a real enquiry.
function attachComparison(){
 $('.lead').insertAdjacentHTML('afterend',
 '<section class="demo"><small>01 / Try the interaction</small><h3>Slide to compare.</h3><div class="wipe">'+
 image('after','Illustration of a clean reception area')+image('before','Illustration of the same room after renovation')+
 '<span>Before</span><span>After</span><b aria-hidden="true"><svg aria-hidden="true" class="mark-spin" width="24" height="14" viewBox="0 0 32 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 8h28M8 2 2 8l6 6m16-12 6 6-6 6"/></svg></b><input type="range" value="50" min="0" max="100" aria-label="Compare the before and after illustrations"></div>'+
 '<div class="caption">Post-renovation cleaning visualisation · Drag the divider or use the arrow keys.</div></section>')
 const slider=$('.wipe input')
 slider.oninput=()=>slider.parentElement.style.setProperty('--pos',slider.value+'%')
 detail.querySelector('.nextcase').insertAdjacentHTML('beforebegin','<div class="bot"><img src="'+media('kbot')+'" alt="K-Bot"><p>Meet K-Bot. On the live site, this little face marks the WhatsApp shortcut for visitors who prefer to chat.</p></div>')
}
const viewer=$('#viewer')
let frame=0,frames=[]
function viewFrame(i){
 frame=(i+frames.length)%frames.length
 const source=frames[frame]
 const img=new Image()
 img.alt=source.alt;img.src=source.src
 $('#large').replaceChildren(img)
 $('#large').scrollTop=0
 if(!motion.matches)gsap.from(img,{scale:.94,opacity:0,duration:.36,ease:'power2.out'})
 $('#paging small').textContent=num(frame)+' / '+String(frames.length).padStart(2,'0')
}
detail.onclick=e=>{
 const target=e.target.closest('.enlarge')
 if(!target)return
 frames=[...detail.querySelectorAll('.enlarge img')]
 viewer.showModal();viewFrame(frames.indexOf(target.firstElementChild))
}
$('#viewer .close').onclick=()=>viewer.close()
$('#paging button:first-child').onclick=()=>viewFrame(frame-1)
$('#paging button:last-child').onclick=()=>viewFrame(frame+1)
$('#large').onclick=e=>{
 if(e.target.tagName==='IMG')e.target.classList.toggle('zoom')
 else viewer.close()
}
viewer.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();viewFrame(frame+(e.key==='ArrowLeft'?-1:1))
 }
}
viewer.onclose=()=>{frames=[];$('#large').replaceChildren()}
route()



 if(location.hash==='#camera')requestAnimationFrame(()=>$('#camera').scrollIntoView({behavior:'instant'}))
}
