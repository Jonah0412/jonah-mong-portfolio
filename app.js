import {boot} from './motion.js'
import {openDesk} from './profile.js'
import {coverDesign,mountPresentation} from './presentation.js'
import {gsap} from 'gsap'
import Lenis from 'lenis'
import {exhibit,activateExhibit} from './exhibits.js'
const $=selector=>document.querySelector(selector)
const assignments=[
 {id:'reel',name:'Showreel',kind:'Motion design',role:'Design, animation & editing',url:'254520419/Showreel-MONG-FOO-YUEN',headline:'Thirty seconds in motion.',intro:'I cut together advertising, product studies and web interfaces. Each cut gives the eye a new place to land, from a headline to a product to a small movement on a screen.',video:'showreel',sections:[['From frame to frame','A fast edit can hide small details. Here are two stills to pause on.',['@showreel-a','@showreel-b']]]},
 {id:'photo',name:'Portrait Photography',kind:'Photography',role:'Art direction, photography & retouching',url:'248386559/Portrait-Photography',headline:'Off the air.',intro:'A television and a radio became my studio props. I used the hard edges of the old electronics to frame the softer lines of the pose, then let the cables run out of shot.',sections:[['The studio series','Changing the camera height and the direction of the gaze shifts the relationship between the person and the props.',['@photo-b','@photo-c']]]},
 {id:'ps',name:'The Evolution of Play',kind:'Motion graphics',role:'Student concept · Research & animation',url:'255918003/PlayStation-The-Evolution-of-Play',headline:'A timeline you can play.',intro:'For this PlayStation motion study, I traced the changes in console design from one generation to the next. The familiar controller symbols tie the sequence together.',sections:[['A colour for each era','I pulled colour cues from each console generation and arranged the reveals chronologically in After Effects.',['artf4030','art395bf']]]},
 {id:'mulut',name:'Mulut Tempayan',kind:'Illustration',role:'Storybook illustration & layout',url:'235189315/Illustration-Storybook-MULUT-TEMPAYAN',headline:'A story told in layers.',intro:'In Malay, mulut tempayan describes someone who can’t keep a secret. I turned that idea into a children’s story, using the shapes of leaves and branches to frame two very expressive birds.',sections:[['Beyond the page','The layered forest carries from the illustrated spreads into a set of wallpapers and a phone theme.',['art3b6a9','art64a5b','arta40b5']]]},
 {id:'type',name:'Type Play',kind:'Typography',role:'Graphic design & copywriting',url:'226138573/Type-Play-and-Copywriting',headline:'Read it. Hear it.',intro:'What does a line about sound look like? For a series of social posts about phones, audio and connectivity, I paired short lines of copy with lettering that acts out the message.',sections:[['A different voice for each line','Pixels, reflective chrome and dot patterns change the tone before the viewer reads a word.',['@typeplay-a','@typeplay-b','@typeplay-c']]]},
 {id:'style',name:'Shell Style Frames',kind:'Art direction',role:'Student concept · Motion graphics',url:'252580393/STYLE-FRAME-Motion-Graphic',headline:'Before the first keyframe.',intro:'I explored a visual direction for a Shell motion graphics brief. The blue and violet fields give the red and yellow mark a place to stand out, even in a busy frame.',sections:[['From references to frames','The boards bring the visual references, colour transitions and proposed scenes together.',['art0aa6d','art3184f']]]},
 {id:'surreal',name:'Surreal Dreamscape',kind:'Digital imaging',role:'Concept, sketching & compositing',url:'230475915/SURREAL-DREAMSCAPE',headline:'Gravity takes a day off.',intro:'I started with the idea of floating islands, then collected fragments of landscapes that could share one sky. The challenge was making impossible distances feel believable.',sections:[['Making the landscape','A rough sketch placed the islands. Matching the direction of the light and the scale of the waterfalls helped the individual photographs sit together.',['art9c0e5','art9dfb8']]]},
 {id:'mwc',name:'Mobile World Congress',kind:'Kinetic type',role:'Student concept · After Effects',url:'219263647/Mobile-World-Congress-%28MWC%29',headline:'Type in motion.',intro:'A 30-second vertical typography piece about technology and connection. I used the tall proportions of a phone screen to make words stack, spin and slide into place.',video:'mwc',sections:[['Setting the pace','The soft gradients hold still long enough for each change in the lettering to register.',['@mwc-a','@mwc-b']]]}
]
const kke={id:'kke',name:'KKE Cleaning Services',kind:'Client website',role:'Research, UI/UX, development & launch',url:'259867877/KKE-Cleaning-Services-Website-UIUX-Design',headline:'A first website for a local business.',intro:'KKE has cleaned homes, factories and offices around Seremban since 2007. A referral could give someone a phone number, but where could they see the work? For my final-year project I took the company’s first official site from Figma to launch.',sections:[
 ['Who is visiting?','An office manager needs to check scope and scheduling. A homeowner might just want to know what a post-renovation clean includes. I grouped the work into five services so both can start with the space they recognise.',['caseba5','case616']],
 ['Show the difference.','I kept the original logo and paired deep blue with lime green. Visitors can filter the work by site type and drag a comparison slider to explore a before-and-after example.',['case276','case9f9']],
 ['Ask for a quote.','The form asks about the site first, then the schedule and contact details. PHP records the enquiry for follow-up. A WhatsApp link gives people a quicker way to ask a question. I built the responsive pages in HTML, CSS and JavaScript and deployed them on KKE’s own domain.',['case478']]]}
// Build both Work views from the same entries as the sector directory.
const freelance = Array.from(document.querySelectorAll('#site-list li'), entry => {
 const art = entry.querySelector('.web-art')
 const link = entry.querySelector('a')
 const sector = {property:'Property', business:'Business & services', lifestyle:'Lifestyle & media'}[entry.dataset.sector]
 return {
  id:art.dataset.project, name:entry.querySelector('.web-caption > span').textContent,
  kind:'Freelance website', sector, cover:art.querySelector('img').src,
  website:link?.href, original:link ? './clients/'+art.dataset.id+'.webp' : null
 }
})
const clients=[kke,...freelance]
const projects=[...assignments,...clients]
let selection=projects
const media=key=>key.startsWith('+')?'./folio/'+key.slice(1)+'.webp':key.startsWith('@')?'./assets/'+key.slice(1)+'.webp':'./media/'+key+'.webp'
const covers={mwc:'@mwc-b',type:'@typeplay-a',ps:'+console',mulut:'arta40b5',surreal:'+dream1',style:'+shell2',photo:'@photo-b'}
const cover=p=>p.cover || media(covers[p.id]||p.id)
const image=(key,desc)=>'<img loading="lazy" src="'+media(key)+'" alt="'+desc+'">'
const path=p=>'#work/'+p.id
const num=i=>String(i+1).padStart(2,'0')
let count=selection.length
const wrap=n=>((n%count)+count)%count
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const title=document.title
const page=document.body.dataset.page
menuNav()
function menuNav(){document.querySelector('[data-nav='+page+']')?.setAttribute('aria-current','page')}
function fit(){}
const tab=$('#tab'),menu=$('#menu'),detail=$('#detail'),project=$('#project'),kern=$('#kern')
let pull,drag
function openMenu(){displayMenu()}
tab.onclick=openMenu
tab.onpointerdown=e=>{pull=e.clientY;tab.setPointerCapture(e.pointerId)}
tab.onpointermove=e=>{if(pull!=null)tab.style.transform='translateY('+Math.max(0,Math.min(82,e.clientY-pull))+'px)'}
tab.onlostpointercapture=()=>{tab.style.transform='';pull=null}
tab.onpointerup=e=>{if(pull!=null&&e.clientY-pull>20)openMenu()}
menu.onclick=e=>{if(e.target.closest('a,button'))menu.close()}
menu.onclose=()=>tab.setAttribute('aria-expanded','false')
$('#home').onpointermove=e=>{
 if(motion.matches||drag||e.pointerType!=='mouse')return
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
 kern.style.transform='rotateY('+x*35+'deg) rotateX('+-y*22+'deg) rotate('+x*10+'deg) translate('+x*7+'%,'+y*6+'%)'
}
$('#home').onpointerleave=()=>{if(!drag)kern.style.transform=''}
kern.onpointerdown=e=>{drag=[e.clientX,e.clientY];kern.setPointerCapture(e.pointerId);kern.style.transition='none'}
kern.onpointermove=e=>{if(!drag)return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 kern.style.transform='translate('+dx+'px,'+dy+'px) rotate('+dx*.13+'deg)'}
kern.onlostpointercapture=()=>{drag=null;kern.style.transition='transform .68s cubic-bezier(.2,1.55,.35,1)';kern.style.transform=''}
kern.onclick=()=>{if(!motion.matches)kern.firstElementChild.animate([{transform:'rotate(0deg)'},{transform:'translateY(-18%) rotate(-15deg)',offset:.32},{transform:'translateY(2%) rotate(7deg)',offset:.72},{transform:'rotate(0deg)'}],{duration:620,easing:'ease-in-out'})}

const deck=$('#deck'),seek=$('#seek-work'),index=$('#index'),gallery=$('#gallery')
// Native touch scrolling, eased wheel motion, and regular hash links.
let smooth=null
function smoothMode(){
 smooth?.destroy();smooth=null
 if(!motion.matches){
  smooth=new Lenis({autoRaf:true,lerp:.115,smoothWheel:true,syncTouch:false,
   prevent:node=>node.tagName==='DIALOG',virtualScroll:({event})=>!event.defaultPrevented&&!document.querySelector('dialog[open]')})
 }
}
smoothMode();motion.addEventListener('change',smoothMode)
function still(){
 if(smooth?.isScrolling)smooth.scrollTo(scrollY,{immediate:true,force:true})
}
function navigate(el){
 if(smooth){
  smooth.resize()
  smooth.scrollTo(el,{offset:el.id==='workTitle'?-112:0,duration:Math.min(1.3,.65+Math.abs(el.getBoundingClientRect().top)/5200),
   easing:t=>1-(1-t)**4})
 }else el.scrollIntoView({behavior:'instant'})
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||link.hash.includes('/'))return
 const goal=document.getElementById(link.hash.slice(1))
 if(!goal)return
 if(link.closest('.jump'))filterWork('all')
 if(link.hash==='#top'){
  e.preventDefault()
  history.replaceState(null,'',location.pathname+location.search)
  if(smooth)smooth.scrollTo(0,{force:true})
  else window.scrollTo(0,0)
  return
 }
 e.preventDefault()
 if(location.hash!==link.hash)history.pushState(null,'',link.hash)
 navigate(goal)
 if(link.matches('.skip'))goal.setAttribute('tabindex','-1'),goal.focus({preventScroll:true})
})
let menuAnim
function displayMenu(){
 if(menu.open)return
 still();menu.showModal();scheduleLook();tab.setAttribute('aria-expanded','true')
 if(motion.matches)return
 menuAnim?.kill()
 const checks=document.createElement('div')
 checks.className='checks39'
 checks.setAttribute('aria-hidden','true')
 for(let i=0;i<40;i++)checks.appendChild(document.createElement('i'))
 menu.appendChild(checks)
 menu.addEventListener('close',()=>{checks.remove();gsap.set('#menu nav a',{clearProps:'opacity'})},{once:true})
 menuAnim=gsap.timeline()
 .to(checks.children,{scale:0,rotation:8,stagger:{grid:[5,8],from:7,amount:.29},duration:.27,onComplete:()=>checks.remove()},.14)
 .fromTo('#menu nav a',{opacity:0},{opacity:1,stagger:.038,duration:.32,ease:'power3.out',clearProps:'opacity'},.21)
 .fromTo('.menu-face',{yPercent:115},{yPercent:0,duration:.73,ease:'back.out(1.25)',clearProps:'transform'},.3)
}
function hideMenu(instant=false){
 menuAnim?.kill()
 const done=()=>{menu.close();menu.style.clipPath=''}
 if(instant||motion.matches){done();return}
 menuAnim=gsap.to(menu,{clipPath:'ellipse(8% 0% at 92% 0%)',duration:.46,ease:'power3.inOut',onComplete:done})
}
menu.oncancel=e=>{e.preventDefault();hideMenu()}
menu.onclick=e=>{
 const link=e.target.closest('a')
 if(link){
  if(e.defaultPrevented)return
  if(!link.getAttribute('href').startsWith('#')){hideMenu(true);return}
  if(link.hash.includes('/')){hideMenu(true);return}
  e.preventDefault()
  if(location.hash!==link.hash)history.pushState(null,'',link.hash)
  navigate(document.getElementById(link.hash.slice(1)))
  hideMenu()
 }else if(e.target.closest('button'))hideMenu()
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 for(const el of document.querySelectorAll('.baseline a b,#mode,#copy,.reel-tools button')){
  const zone=el.closest('a')||el
  zone.addEventListener('pointermove',e=>{
   if(motion.matches)return
   const rect=zone.getBoundingClientRect()
   gsap.to(el,{x:(e.clientX-rect.left-rect.width/2)*.14,y:(e.clientY-rect.top-rect.height/2)*.2,duration:.24,overwrite:'auto'})
  })
  zone.addEventListener('pointerleave',()=>gsap.to(el,{x:0,y:0,duration:motion.matches?0:.64,ease:'elastic.out(1,.48)',overwrite:'auto'}))
 }
}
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
function coverNode(){
 return origin?.querySelector('.folio-cover,img')||null
}
function moveCover(reverse){
 const source=coverNode()
 const target=detail.querySelector('.folio-opening .folio-cover,.client-lead img,.lead img')
 if(!source||!target||!aperture(source)||!aperture(target)||origin.hash!==location.hash&&!reverse)return
 if(reverse&&origin.hash!=='#work/'+project.dataset.id)return
 const start=source.getBoundingClientRect(),end=target.getBoundingClientRect()
 const ghost=source.cloneNode(true)
 ghost.removeAttribute('id')
 ghost.classList.add('flight39')
 ghost.setAttribute('aria-hidden','true')
 project.append(ghost)
 const box=r=>({left:r.left,top:r.top,width:r.width,height:r.height})
 gsap.set(ghost,{position:'fixed',pointerEvents:'none',zIndex:12,objectFit:'cover',margin:0})
 caseAnim.fromTo(ghost,box(reverse?end:start),{...box(reverse?start:end),duration:reverse?.46:.63,ease:'power3.inOut',onComplete:()=>ghost.remove()},0)
}
function openTransition(switching){
 project.querySelector('.flight39')?.remove()
 caseTimeline++
 caseAnim?.kill()
 if(motion.matches){project.style.clipPath='';return}
 caseAnim=gsap.timeline()
 if(!switching){
  const from=aperture(coverNode()||origin)||fold
  caseAnim.fromTo(project,{clipPath:from},{clipPath:full,duration:.62,ease:'power3.inOut',clearProps:'clipPath'})
  moveCover(false)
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
 project.querySelector('.flight39')?.remove()
 caseAnim=gsap.timeline().fromTo(project,{clipPath:full},{clipPath:aperture(coverNode()||origin)||fold,duration:.48,ease:'power3.inOut',onComplete:finish})
 moveCover(true)
}
const progress=document.createElement('div')
progress.className='reading';progress.setAttribute('aria-hidden','true')
project.prepend(progress)
project.addEventListener('scroll',()=>{
 progress.style.transform='scaleX('+Math.max(0,Math.min(1,project.scrollTop/Math.max(1,project.scrollHeight-project.clientHeight)))+')'
},{passive:true})

let current=0,block=false,swipe=null,wheelTimer=0
const rail={position:0,spread:0}
let cardList=[]
const loopDistance=d=>d-Math.round(d/count)*count
projects.forEach((p,i)=>{
 const slide=document.createElement('a')
 slide.className='slide';slide.href=path(p);slide.dataset.id=p.id;slide.draggable=false
 slide.innerHTML='<img loading="lazy" draggable="false" src="'+cover(p)+'" alt="'+p.name+'">'
 slide.onclick=e=>{
  const position=selection.indexOf(p)
  if(block||position!==current){e.preventDefault();if(!block)select(position)}
 }
 deck.append(slide)
 index.insertAdjacentHTML('beforeend','<a href="'+path(p)+'"><img loading="lazy" src="'+cover(p)+'" alt=""><small>'+num(i)+' / '+p.kind+'</small><span>'+p.name+'<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></span></a>')
 const designed=coverDesign(p,media)
 if(designed)index.lastElementChild.querySelector('img').outerHTML=designed
})
const groupButtons=[...document.querySelectorAll('.work-switch button')]
function filterWork(group){
 clearTimeout(wheelTimer)
 gsap.killTweensOf(rail,'position')
 block=false;swipe=null;rail.position=0
 deck.classList.remove('grabbing')
 selection=group==='assignment'?assignments:group==='client'?clients:projects
 count=selection.length
 seek.max=count
 $('#work-total').textContent='('+num(count-1)+')'
 for(const button of groupButtons)button.setAttribute('aria-pressed',button.dataset.work===group)
 cardList=[]
 projects.forEach((p,i)=>{
  const slide=deck.children[i],item=index.children[i]
  const position=selection.indexOf(p)
  slide.hidden=item.hidden=position<0
  if(position<0)return
  cardList.push(slide)
  item.querySelector('small').textContent=num(position)+' / '+p.kind
 })
 label(0,false);paintDeck()
}
for(const button of groupButtons)button.onclick=()=>filterWork(button.dataset.work)
seek.oninput=()=>{
 gsap.killTweensOf(rail,'position')
 rail.position=Number(seek.value)-1
 label(rail.position,false);paintDeck()
}
function paintDeck(){
 for(let j=0;j<count;j++){
  const d=loopDistance(j-rail.position),dist=Math.abs(d),s=cardList[j]
  const visible=dist<2.2
  s.style.visibility=visible?'visible':'hidden'
  if(!visible)continue
  const bend=Math.min(1.7,dist),depth=Math.min(1,bend)
  const offset=d*(99+rail.spread*22)
  const scale=1-depth*.128-rail.spread*.075
  s.style.zIndex=String(100-Math.round(dist*25))
  s.style.transform='translate3d('+ (offset-50)+'%,'+(bend*bend*6+rail.spread*14)+'%,0) rotateY('+(-d*26)+'deg) rotateZ('+(d*(5.5+rail.spread*7))+'deg) scale('+scale+')'
  s.style.opacity=String(Math.min(1,(2.2-dist)*1.8))
 }
}
function label(i,animate=true){
 const previous=current
 current=wrap(i)
 const p=selection[current]
 cardList.forEach((s,j)=>{
  const active=current===j
  s.classList.toggle('active',active);s.tabIndex=active?0:-1;s.setAttribute('aria-hidden',!active)

 })
 seek.value=current+1
 seek.setAttribute('aria-valuetext',p.name+', '+(current+1)+' of '+count)
 seek.style.setProperty('--progress',100*current/(count-1)+'%')
 $('#category').textContent=num(current)+' / '+num(count-1)+'    —    '+p.kind
 $('#selected').href=path(p);$('#selected').textContent=p.name
 if(animate&&previous!==current&&!motion.matches){
  gsap.fromTo('.controls h3,#category',{y:12,opacity:.3},{y:0,opacity:1,duration:.36,ease:'power3.out',overwrite:true,stagger:.035})
 }
}
function select(i){
 clearTimeout(wheelTimer)
 label(i)
 const to=rail.position+loopDistance(current-rail.position)
 gsap.killTweensOf(rail,'position')
 if(motion.matches){rail.position=to;paintDeck();return}
 gsap.to(rail,{position:to,duration:.76,ease:'power3.out',onUpdate:paintDeck})
}
filterWork('all')
$('#prev').onclick=()=>select(current-1)
$('#next').onclick=()=>select(current+1)
document.addEventListener('keydown',e=>{
 if(e.target===seek||menu.open||project.open||gallery.hidden||!['ArrowLeft','ArrowRight'].includes(e.key))return
 const box=gallery.getBoundingClientRect()
 if(box.top<innerHeight*.65&&box.bottom>innerHeight*.35){
  e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1))
  if(deck.contains(document.activeElement))cardList[current].focus({preventScroll:true})
 }
})
deck.onpointerdown=e=>{
 if(e.button!==0||swipe)return
 block=false;clearTimeout(wheelTimer)
 gsap.killTweensOf(rail,'position')
 swipe={id:e.pointerId,x:e.clientX,last:e.clientX,y:e.clientY,t:e.timeStamp,base:rail.position,v:0,width:cardList[0].offsetWidth}
}
function trackRail(n){
 rail.position=n;paintDeck()
 const closest=wrap(Math.round(n)%count)
 if(closest!==current)label(closest,false)
}
deck.onpointermove=e=>{
 if(!swipe||e.pointerId!==swipe.id)return
 const dx=e.clientX-swipe.x
 if(!block){
  const dy=Math.abs(e.clientY-swipe.y)
  if(dy>8&&dy>Math.abs(dx)){swipe=null;select(current);return}
  if(Math.abs(dx)<8)return
 }
 if(!block){block=true;deck.setPointerCapture(e.pointerId);deck.classList.add('grabbing')}
 const v=(swipe.last-e.clientX)/Math.max(8,e.timeStamp-swipe.t)
 swipe.v=.57*v+.43*swipe.v
 swipe.last=e.clientX;swipe.t=e.timeStamp
 if(!motion.matches)trackRail(swipe.base-dx/swipe.width)
}
function settle(e){
 if(!swipe||e.pointerId!==swipe.id)return
 if(!block||e.type==='pointercancel'){
  swipe=null;block=false;deck.classList.remove('grabbing');select(current);return
 }
 const step=swipe.x-swipe.last
 const fling=e.timeStamp-swipe.t<100?Math.max(-1.35,Math.min(1.35,swipe.v*180/swipe.width)):0
 let target=Math.round(rail.position+fling)
 if(block&&Math.abs(step)>swipe.width*.18&&Math.round(swipe.base)===target)target+=Math.sign(step)
 if(motion.matches&&block)target=Math.round(swipe.base)+Math.sign(step)
 swipe=null;deck.classList.remove('grabbing');select(target%count)
 if(block)setTimeout(()=>{if(!swipe)block=false},90)
}
deck.onpointerup=deck.onpointercancel=settle
// A touch swipe transfers capture from the child link to its parent.
deck.onlostpointercapture=e=>{if(e.target===deck)settle(e)}
window.addEventListener('pointerup',settle)
deck.addEventListener('wheel',e=>{
 if(e.ctrlKey||swipe||Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.45)return
 e.preventDefault();clearTimeout(wheelTimer)
 gsap.killTweensOf(rail,'position')
 trackRail(rail.position+e.deltaX/cardList[0].offsetWidth)
 wheelTimer=setTimeout(()=>select(current),125)
},{passive:false})
$('#mode').onclick=()=>{
 gallery.hidden=!gallery.hidden;index.hidden=!gallery.hidden
 $('#mode').innerHTML=gallery.hidden?'<span class="gridicon">◫</span> View gallery':'<span class="gridicon">⊞</span> View index'
 if(!motion.matches)gsap.fromTo(gallery.hidden?'#index a:not([hidden])':'#gallery',{y:40,opacity:0,rotationX:12},{y:0,opacity:1,rotationX:0,duration:.68,stagger:.045,ease:'power3.out',clearProps:'transform,opacity',overwrite:true})
}

function show(p){
 const switching=project.open
 still()
 project.dataset.id=p.id
 const sequence=selection.includes(p)?selection:projects
 const i=sequence.indexOf(p),nextIndex=(i+1)%sequence.length,next=sequence[nextIndex]
 document.title=p.name+' — Jonah Mong'
 project.setAttribute('aria-label',p.name)
 if(p.cover){
  const action=p.website
   ? '<a class="link" target="_blank" rel="noopener noreferrer" href="'+p.website+'">Visit website<svg aria-hidden="true" class="mark-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4 4h16v16"/></svg></a>'
   : '<small>Website currently unavailable</small>'
  const caption='Concept artwork · '+p.sector
  detail.innerHTML=`<div class="feature client-view">
   <div class="client-lead">
    <div><small>${num(i)} / ${num(sequence.length-1)} &nbsp; · &nbsp; ${p.kind}</small>
    <h2>${p.name}</h2><p>${p.sector}</p>${action}</div>
    <figure><button class="enlarge" aria-label="Enlarge ${p.name} image"><img src="${p.cover}" alt="${p.name} — ${caption}"></button>
    <figcaption>${caption}</figcaption></figure>
   </div>
   <div class="endnote"><a href="${path(next)}"><small>Next project</small>${next.name} →</a></div>
  </div>`
 }else if(p.id!=='kke'){
  detail.innerHTML=exhibit(p,next,media)
  activateExhibit(detail,project,motion)
 }else detail.innerHTML='<div class="meta">'+num(i)+' / '+num(sequence.length-1)+' &nbsp; · &nbsp; '+p.kind+'</div><h2>'+p.name+'</h2><div class="lead">'+image(p.id==='kke'?'case1b8':p.id,p.name+' cover')+'<div><small>'+p.role+'</small><h3 style="margin-top:.45em">'+p.headline+'</h3><p>'+p.intro+'</p>'+
 (p.id==='kke'?'<a class="link" href="https://kkecleaningservice.com/" target="_blank" rel="noopener">Visit website<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a>':'')+
 '<a class="link external" href="https://www.behance.net/gallery/'+p.url+'" target="_blank" rel="noopener">Behance<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a></div></div>'+
 p.sections.map(([name,copy,keys])=>'<div class="note"><h3>'+name+'</h3><p>'+copy+'</p></div><div class="frames">'+keys.map((key,j)=>'<button class="enlarge" aria-label="Enlarge '+name+' image '+(j+1)+'">'+image(key,p.name+' · '+name+' — '+(j+1))+'</button>').join('')+'</div>').join('')+
 '<a class="nextcase" href="'+path(next)+'"><small>Next project / '+num(nextIndex)+'</small>'+next.name+'<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a>'
 if(p.id==='kke')attachComparison()
 if(!p.cover && p.id!=='kke'){const tools={reel:'After Effects',photo:'Photoshop',ps:'After Effects',mulut:'Procreate · Illustrator',type:'Photoshop · Illustrator',style:'Illustrator · After Effects',surreal:'Photoshop',mwc:'After Effects'};const notes={reel:['Editing direction','The reel moves from a branded title into advertising, product imagery and screen-based work. Watching the sequence as a whole demonstrates how visual hierarchy carries between cuts.'],photo:['Visual direction','The neutral backdrop lets the television, radio and dark clothing create a compact visual palette. The three finished photographs explore angle, framing and eye contact rather than retelling a single pose.'],ps:['Motion structure','The chapter markers let viewers compare console generations without scrubbing the entire film. Repeated circular disc forms and controller symbols give the sequence continuity as each era changes.'],mulut:['Reading experience','The cover establishes the forest setting, while paired spreads preserve the rhythm of a bound book. The illustrated phone theme extends that world beyond the printed story.'],type:['Layout system','Ten posters explore distinct visual responses to sound, networks and hardware. Repeated square formats keep the collection cohesive while different type treatments give each message its own character.'],style:['Storyboard structure','The nine stills establish a nighttime drive, introduce a battery problem, and resolve it at a charging station. The frame selector shows how colour and composition guide the viewer from scene to scene.'],surreal:['Image construction','The triptych establishes a visual language of impossible landscapes. The pencil sketch and source materials show the difference between the initial composition and the finished photographic composite.'],mwc:['Format and rhythm','The portrait format places words in a tall visual field, so scale changes and stacked type can generate motion without requiring a complex background. The still strip makes the changing layouts easier to compare.']};mountPresentation(detail,p,media,tools[p.id],notes[p.id]);const block=document.createElement('section');block.className='case-notes';block.innerHTML='<small>'+p.kind+' · Assignment</small><h3>'+p.headline+'</h3><div class="case-process">'+[...p.sections,notes[p.id]].map(([name,copy])=>'<div><h4>'+name+'</h4><p>'+copy+'</p></div>').join('')+'</div>'+(tools[p.id]?'<p class="software-label"><strong>Software</strong> '+tools[p.id]+'</p>':'');detail.querySelector('.endnote')?.before(block)}
 if(!project.open)project.showModal()
 progress.style.transform='scaleX(0)'
 project.scrollTop=0
 openTransition(switching)
 $('#project .close').focus({preventScroll:true})
}
function route(){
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
 if(!a||!a.getAttribute('href')?.startsWith('#')||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!projects.some(p=>path(p)===a.hash))return
 e.preventDefault()
 if(!project.open)origin=a.id==='selected'?$('.slide.active'):a
 if(project.open)history.replaceState(history.state,'',a.hash)
 else history.pushState({case:true},'',a.hash)
 route()
 if(a.classList.contains('watch')){
  const player=$('#detail video')
  project.scrollTop=player.getBoundingClientRect().top-project.getBoundingClientRect().top+project.scrollTop-(project.clientHeight-player.offsetHeight)/2
  player.focus({preventScroll:true})
  player.play().catch(()=>{})
 }
})
project.oncancel=e=>{e.preventDefault();closeCase()}
$('#project .close').onclick=closeCase
addEventListener('hashchange',route)
$('#copy').onclick=async e=>{
 const el=e.currentTarget,email=$('.email a')
 try{await navigator.clipboard.writeText(email.textContent);el.textContent='Copied!'}
 catch{const range=document.createRange();range.selectNodeContents(email);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);el.textContent='Select & copy'}
 setTimeout(()=>el.textContent='Copy',2300)
}

$('#device').onclick=e=>{
 const phone=$('.mini').classList.toggle('phone')
 e.currentTarget.textContent=phone?'Try desktop view':'Try mobile view'
 e.currentTarget.setAttribute('aria-pressed',phone)
}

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


// One animation pass for the visible sections. Follow scroll position in both directions.
const home=$('#home'), word=$('h1'),board=$('.board'),photo=$('#about figure')
const pieces=[...word.children]
const clamp01=v=>Math.max(0,Math.min(1,v))
let lastScroll=scrollY
function story(){
 const h=innerHeight
 const exit=page==='home'?clamp01(scrollY/Math.max(1,home.offsetHeight)):1
 const range=gallery.getBoundingClientRect()
 const workBox=$('#work').getBoundingClientRect()
 const offset=el=>clamp01((h-el.getBoundingClientRect().top)/(h+el.offsetHeight))
 const projectBoard=offset(board),portrait=offset(photo)
 const remaining=$('footer').getBoundingClientRect().bottom-h
 if(motion.matches){
  for(const el of [...pieces,board,photo,$('.character'),$('.peek')])el.style.removeProperty('translate')
  home.style.removeProperty('--exit');$('#work').style.borderRadius=''
  rail.spread=0;paintDeck();return
 }
 if(exit<1||lastScroll<home.offsetHeight){
  pieces[0].style.translate=(-exit*41)+'% '+(exit*73)+'%'
  pieces[1].style.translate=(exit*41)+'% '+(exit*73)+'%'
  $('.character').style.translate='0 '+(exit*63)+'%'
  home.style.setProperty('--exit',exit)
 }
 const curve=clamp01(workBox.top/h)*11
 $('#work').style.borderRadius=curve+'vw '+curve+'vw 0 0'
 if(!gallery.hidden&&range.bottom>=0&&range.top<h){
  rail.spread=clamp01((range.top/h-.27)*1.38)
  paintDeck()
 }
 board.style.translate='0 '+((.5-projectBoard)*25)+'%'
 photo.style.translate='0 '+((.5-portrait)*6)+'%'
 
 lastScroll=scrollY
}
motion.addEventListener('change',story);window.addEventListener('resize',story)
function enterHome(){
 if(motion.matches||page!=='home')return
 const letters=[]
 for(const span of pieces){
  for(const node of [...span.childNodes]){
   if(node.nodeType===3){
    const block=[...node.textContent].map(ch=>{const l=document.createElement('b');l.textContent=ch;letters.push(l);return l})
    node.replaceWith(...block)
   }else letters.push(node)
  }
 }
 fit()
 gsap.fromTo(letters,{opacity:0,yPercent:80,rotateX:-74},{opacity:1,yPercent:0,rotateX:0,duration:1,stagger:.045,ease:'expo.out',clearProps:'opacity,transform'})
 gsap.from('header > *,.intro,.baseline a',{opacity:0,y:18,duration:.85,stagger:.048,ease:'power3.out',clearProps:'transform,opacity'})
 gsap.from('.annotation',{opacity:0,delay:.88,duration:.48,clearProps:'opacity'})
 const arrow=$('.annotation > svg path')
 const length=arrow.getTotalLength()
 gsap.fromTo(arrow,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,delay:1,duration:.98,ease:'power2.inOut'})
}
if('IntersectionObserver' in window){
 const arrival=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   arrival.unobserve(entry.target)
   if(!motion.matches)gsap.fromTo(entry.target,{opacity:.12,y:38,rotationX:14},{opacity:1,y:0,rotationX:0,duration:.83,ease:'power3.out',clearProps:'transform,opacity'})
  }
 },{threshold:.06})
 document.querySelectorAll('.workhead h2,.highlight h2,.maintenance h2,#about h2,footer h2,.highlight p,.maintenance p,#about details').forEach(el=>arrival.observe(el))
}
// Small pointer responses use individual transforms to keep focus and tap geometry intact.
for(const el of document.querySelectorAll('#prev,#next,.baseline b,.brand img,.link,.social a,.close')){
 const parent=el.matches('.baseline b,.brand img')?el.parentElement:el
 const state={x:0,y:0}
 const update=()=>el.style.translate=state.x+'px '+state.y+'px'
 parent.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||motion.matches)return
  const r=parent.getBoundingClientRect()
  gsap.to(state,{x:(e.clientX-r.left-r.width/2)*.23,y:(e.clientY-r.top-r.height/2)*.3,duration:.32,overwrite:true,onUpdate:update})
 })
 parent.addEventListener('pointerleave',()=>gsap.to(state,{x:0,y:0,ease:'elastic.out(1,.5)',duration:.65,overwrite:true,onUpdate:update}))
}
for(const target of [board,photo,$('.screen'),...index.children]){
 const el=target.querySelector('img')||target
 target.addEventListener('pointermove',event=>{
  if(motion.matches||event.pointerType!=='mouse')return
  const r=target.getBoundingClientRect()
  const x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5
  gsap.to(el,{transformPerspective:900,rotateX:-y*17,rotateY:x*21,scale:1.025,duration:.42,ease:'power3.out',overwrite:true})
 })
 target.addEventListener('pointerleave',()=>gsap.to(el,{rotateX:0,rotateY:0,scale:1,duration:.8,ease:'elastic.out(1,.68)',overwrite:true,clearProps:'transform'}))
}
for(const summary of document.querySelectorAll('#about summary')){
 summary.onclick=e=>{
  if(motion.matches)return
  e.preventDefault()
  const el=summary.parentNode
  const open=el.dataset.open!=='true'
  el.dataset.open=String(open)
  const start=el.getBoundingClientRect().height
  gsap.killTweensOf(el,'height')
  el.style.height='';el.open=open
  const end=el.getBoundingClientRect().height
  el.open=true
  gsap.fromTo(el,{height:start},{height:end,duration:.42,ease:'power3.inOut',onComplete:()=>{
   el.open=open;el.style.height=''
  }})
 }
}
if(page==='work'){gallery.hidden=true;index.hidden=false;$('#mode').innerHTML='<span class="gridicon">◫</span> View gallery'}
const loop38=$('.scene38 video')
if(loop38){
 let visible=false
 function playScene(){
  if(!visible||motion.matches||document.hidden||document.querySelector('dialog[open]')){
   loop38.pause()
   if(motion.matches)loop38.classList.remove('playing')
   return
  }
  if(!loop38.src)loop38.src=loop38.dataset.loop
  loop38.muted=true
  loop38.play().catch(()=>loop38.classList.remove('playing'))
 }
 loop38.onplaying=()=>loop38.classList.add('playing')
 loop38.onerror=()=>loop38.classList.remove('playing')
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playScene()},{rootMargin:'80px'}).observe(loop38)
 document.addEventListener('visibilitychange',playScene)
 motion.addEventListener('change',playScene)
 const observer=new MutationObserver(playScene)
 document.querySelectorAll('dialog').forEach(d=>observer.observe(d,{attributeFilter:['open']}))
}
const modelReady=import('./kern.js').then(({mountKern})=>{
  if(page==='home')mountKern($('#runner'),$('.course'),motion,'run')
  if(page==='work')mountKern($('#artist'),$('.folio-art'),motion,'artist')
  if(page==='about')mountKern($('#player'),$('.console38'),motion,'play')
  if(motion.matches||page!=='home')return
  if(!mountKern(kern,home,motion))return
  kern.style.transform=''
  home.onpointermove=home.onpointerleave=null
  $('.annotation em').innerHTML='Spin Kern <svg aria-hidden="true" class="mark-spin" width="24" height="14" viewBox="0 0 32 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 8h28M8 2 2 8l6 6m16-12 6 6-6 6"/></svg>'
  $('.character').classList.add('interactive')
 }).catch(()=>{kern.classList.remove('rendered')})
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

const splash=$('#loading')
if(splash&&!splash.hidden){
 boot(splash,[modelReady,kern.querySelector('img').decode(),document.fonts.ready],enterHome)
}else enterHome()

// The menu uses pupil motion within the original eye silhouettes.
const faces=[...document.querySelectorAll('.gaze')]
let pointer=null,gazeFrame=0
function look(){
 gazeFrame=0
 if(!menu.open)return
 const active=faces[0]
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
story()
let previousY=scrollY,pending=false
const ribbon=$('.tape textPath')
function syncScroll(){
 pending=false
 if(!project.open&&!menu.open){
  story()
  if(Math.abs(previousY-scrollY)>5||scrollY<120){
   tab.classList.remove('away')
   previousY=scrollY
  }
  if(!motion.matches){
   const distance=ribbon.closest('.tape').getBoundingClientRect()
   if(distance.bottom>0&&distance.top<innerHeight){
    ribbon.setAttribute('startOffset',-24+24*distance.bottom/(innerHeight+distance.height)+'%')
   }
  }
 }
}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(syncScroll)}},{passive:true})
syncScroll()


import {setupCamera} from './camera.js'
setupCamera()

if(page==='home'){
 const track=$('#trail'),line=$('.painted'),runner=$('#runner'),course=$('.course')
 const len=track.getTotalLength()
 line.style.strokeDasharray=len
 let last=0
 function trace(){
  const r=course.getBoundingClientRect()
  const progress=motion.matches?1:Math.max(0,Math.min(1,(innerHeight*.64-r.top)/(r.height+innerHeight*.12)))
  const at=len*progress,p=track.getPointAtLength(at),next=track.getPointAtLength(at+2)
  line.style.strokeDashoffset=len-at
  runner.style.left=p.x/10+'%'
  runner.style.top=p.y/11+'%'
  if(last!==at)runner.style.transform='translate(-50%,-78%) scaleX('+((next.x-p.x)*(at-last)>0?1:-1)+')'
  runner.dataset.distance=String(at)
  last=at
 }
 addEventListener('scroll',trace,{passive:true});addEventListener('resize',trace);trace()
}
if(page==='about'){
 openDesk(motion)
 const player=$('#player')
 let taps=0,reset,quip
 function mood(state,msg){
  player.dataset.mood=state
  player.querySelector('span').textContent=msg
 }
 function play(){taps=0;mood('play','')}
 player.onclick=()=>{
  if(player.dataset.mood==='throw')return
  clearTimeout(reset);clearTimeout(quip)
  if(taps===3)return play()
  taps++
  if(taps===1)mood('focus','Oi! Ranked match!')
  if(taps===2)mood('mad','@#!%!!')
  if(taps===3){
   mood('throw','Aiyooo!')
   quip=setTimeout(()=>mood('sulk','Hmph. Rematch?'),motion.matches?0:850)
  }
  reset=setTimeout(play,taps===3?10000:5500)
 }
}
