import {mountPresentation} from './presentation.js'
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
const kke={id:'kke',name:'KKE Cleaning Services',kind:'Client website',role:'Final-year project · UI/UX and development',url:'259867877/KKE-Cleaning-Services-Website-UIUX-Design',headline:'From referrals to online enquiries',intro:'KKE has cleaned homes, factories and offices around Seremban since 2007. People heard about the team through referrals. I wanted them to see examples of the work before asking for a quote. I planned the site in Figma, then built and deployed the pages and enquiry backend.',sections:[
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
const projects=[kke,...assignments,...freelance]
const selection=projects
const media=key=>key.startsWith("~")?"./process/"+key.slice(1):key.startsWith('+')?'./folio/'+key.slice(1)+'.webp':key.startsWith('@')?'./assets/'+key.slice(1)+'.webp':'./media/'+key+'.webp'
const covers={mwc:'@mwc-b',type:'@typeplay-a',ps:'+console',mulut:'arta40b5',surreal:'+dream1',style:'+shell2',photo:'@photo-b'}
const cover=p=>p.cover || media(covers[p.id]||p.id)
const image=(key,desc)=>'<img loading="lazy" src="'+media(key)+'" alt="'+desc+'">'
const path=p=>'#work/'+p.id
const num=i=>String(i+1).padStart(2,'0')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const title=document.title
const page=document.body.dataset.page
if(page==='work'&&location.hash==='#kke-site')history.replaceState(null,'','#work/kke')
if($('.sign42')) $('.sign42').firstChild.nodeValue='© Jonah Mong '+new Date().getFullYear()+' '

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

const tab=$('#browse'),menu=$('#directory'),kern=$('#kern')
$('[data-nav='+page+']').setAttribute('aria-current','page')
tab.onclick=()=>{still();menu.showModal();tab.setAttribute('aria-expanded','true')}
$('#exit42').onclick=()=>menu.close()
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()})
menu.onclose=()=>{tab.setAttribute('aria-expanded','false');tab.focus({preventScroll:true})}
const sound=$('.sound42')
let enabled=false,audio
try{enabled=localStorage.getItem('jm-sound')==='yes'}catch{}
function soundState(){
 sound.setAttribute('aria-pressed',String(enabled))
 sound.textContent=enabled?'Sound on':'Sound off'
}
soundState()
sound.onclick=()=>{
 enabled=!enabled
 try{localStorage.setItem('jm-sound',enabled?'yes':'no')}catch{}
 soundState()
}
document.addEventListener('click',e=>{
 if(!enabled||motion.matches||!window.AudioContext||!e.target.closest('a,button,summary'))return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume().catch(()=>{})
 const tone=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime
 tone.frequency.setValueAtTime(e.target.closest('#kern')?960:430,t)
 tone.frequency.exponentialRampToValueAtTime(130,t+.065)
 gain.gain.setValueAtTime(.045,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.095)
 tone.connect(gain).connect(audio.destination);tone.start();tone.stop(t+.1)
})
const loop=$('video[data-loop]')
if(loop){
 let visible=false
 function playback(){
  if(!visible||document.hidden||motion.matches||document.querySelector('dialog[open]')){
   loop.pause()
   if(motion.matches&&loop.hasAttribute('src')){loop.removeAttribute('src');loop.load()}
   return
  }
  if(!loop.src)loop.src=loop.dataset.loop
  loop.muted=true;loop.play().catch(()=>{})
 }
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;playback()}).observe(loop)
 document.addEventListener('visibilitychange',playback)
 motion.addEventListener('change',playback)
 for(const d of document.querySelectorAll('dialog'))new MutationObserver(playback).observe(d,{attributes:true,attributeFilter:['open']})
}
const mail='mongjonah1229@gmail.com'
for(const b of document.querySelectorAll('.copy42'))b.onclick=async()=>{
 try{await navigator.clipboard.writeText(mail);b.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents(b.previousElementSibling);getSelection().removeAllRanges();getSelection().addRange(range);b.textContent='Copy selected address'}
 setTimeout(()=>b.textContent='Copy email',3000)
}
const form=$('#mail42')
if(form){
 const message=form.elements.message
 message.oninput=()=>message.setCustomValidity(message.value.trim()?'':'Please include your message.')
 const status=form.querySelector('[role=status]')
 const draft=()=>{
  const {sender,reply,topic}=form.elements
  return {subject:topic.value+' — '+sender.value.trim(),body:message.value.trim()+'\n\n'+sender.value.trim()+'\n'+reply.value.trim()}
 }
 form.oninput=()=>{status.textContent='Review and send the draft in your email app.'}
 form.onsubmit=e=>{
  e.preventDefault()
  const {subject,body}=draft()
  status.textContent='Send the draft in your email app. If it didn’t open, choose Copy enquiry.'
  location.href='mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 }
 $('#copyDraft').onclick=async()=>{
  if(!form.reportValidity())return
  const {subject,body}=draft()
  const text=mail+'\n'+subject+'\n\n'+body
  try{
   await navigator.clipboard.writeText(text)
   status.textContent='Enquiry copied. Paste it into your email app to send.'
  }catch{
   status.textContent='Select and copy your draft below.'
   const field=document.createElement('textarea')
   field.readOnly=true;field.setAttribute('aria-label','Email draft')
   field.value=text;status.append(field);field.select()
  }
 }
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const hint=document.createElement('span')
 hint.className='hint42';hint.setAttribute('aria-hidden','true');document.body.append(hint)
 document.addEventListener('pointermove',e=>{
  const el=e.target.closest('.hang a,.edition a,.prints42 button,.pieces42 button,#kern,.films a')
  hint.hidden=!el||motion.matches||e.pointerType!=='mouse'
  if(!hint.hidden){
   hint.textContent=el===kern?'Drag':el.matches('.films a,[href$="/reel"]')?'Play':'View'
   hint.style.transform='translate('+Math.min(e.clientX+16,innerWidth-70)+'px,'+Math.min(e.clientY+18,innerHeight-40)+'px)'
  }
 })
 document.addEventListener('scroll',()=>hint.hidden=true,{passive:true})
 document.documentElement.onpointerleave=()=>hint.hidden=true
}
if($('.edition')){
 $('.edition').innerHTML=[kke,assignments[2],assignments[3]].map(p=>
  `<a href="./work.html${path(p)}"><figure><img loading="lazy" src="${cover(p)}" alt=""></figure>
  <div><h3>${p.name}&nbsp;<span aria-hidden="true">↗</span></h3>${p===kke?'<p>From a Figma plan to a live enquiry form. I built KKE’s first website so customers could compare cleaning services and request a quote.</p>':''}</div></a>`
 ).join('')
}
if($('.hang')){
 const list=[kke,assignments[2],assignments[3],assignments[0],assignments[1],...assignments.slice(4)]
 $('.hang').innerHTML=list.map(p=>`<a href="${path(p)}"><figure><img loading="lazy" src="${p===kke?media('case9f9'):cover(p)}" alt=""></figure><span>${p.name} ↗</span><small>${p.kind}</small></a>`).join('')
}
if(page==='work'){
 const detail=$('#detail'),project=$('#project')
 $('.all42 div').innerHTML=projects.map(p=>`<a href="${path(p)}">${p.name}</a>`).join('')+'<a href="#abyss">The Abyss Beyond Time</a><a href="#kartun">Kaki Kartun</a>'
 let origin
 function dismiss(){project.close();detail.replaceChildren();origin?.focus({preventScroll:true})}
 function openTransition(){
  if(!motion.matches)detail.animate([{opacity:.25,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
 }
 function stages(){
  const groups=[...detail.querySelectorAll('.note')]
  const buttons=document.createElement('div');buttons.className='stages42'
  groups[0].before(buttons)
  groups.forEach((g,i)=>{
   const b=document.createElement('button')
   b.textContent=['Services','Visual design','Enquiry'][i];buttons.append(b)
   b.onclick=()=>groups.forEach((item,j)=>{
    item.hidden=item.nextElementSibling.hidden=i!==j
    buttons.children[j].setAttribute('aria-pressed',i===j)
   })
  })
  buttons.firstChild.onclick()
 }
const progress=document.createElement('div')
progress.className='reading';progress.setAttribute('aria-hidden','true')
project.prepend(progress)
project.addEventListener('scroll',()=>{
 progress.style.transform='scaleX('+Math.max(0,Math.min(1,project.scrollTop/Math.max(1,project.scrollHeight-project.clientHeight)))+')'
},{passive:true})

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
    <div>
    <h2>${p.name}</h2><p>${caption}</p>${action}</div>
    <figure><button class="enlarge" aria-label="Enlarge ${p.name} image"><img src="${p.cover}" alt="${p.name} — ${caption}"></button>
    </figure>
   </div>
   <div class="endnote"><a href="${path(next)}"><small>Next project</small>${next.name} →</a></div>
  </div>`
 }else if(p.id!=='kke'){
  const tools={reel:'After Effects',photo:'Photoshop',ps:'After Effects',mulut:'Procreate · Illustrator',type:'Photoshop · Illustrator',style:'Illustrator · After Effects',surreal:'Photoshop',mwc:'After Effects'}
  detail.innerHTML=exhibit(p,next,media,tools[p.id])
  const firstNote=detail.querySelector('.feature p')
  const source=detail.querySelector('.endnote a')
  if(source&&firstNote){
   const link=source.cloneNode(true)
   link.className='case-link'
   if(['ps','mwc','style'].includes(p.id))firstNote.prepend('Student concept. ')
   const sections={
    reel:['.rush','See the cuts'],photo:['.darkroom','More portraits'],ps:['.timelines','After Effects breakdown'],
    mulut:['.theme','Cover sketches'],type:['.variants','Illustrator drafts'],style:['.storyboard','Full storyboard'],
    surreal:['.sources','Pencil sketches'],mwc:['.stillstrip','Frame studies']
   }
   const [selector,label]=sections[p.id]
   const target=detail.querySelector(selector)
   const jump=document.createElement('button')
   jump.textContent=label+' ↓'
   jump.onclick=()=>{
    target.tabIndex=-1
    target.focus({preventScroll:true})
    target.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'})
   }
   const actions=document.createElement('span')
   actions.className='studyLinks'
   actions.append(jump,link)
   firstNote.append(actions)
   source.remove()
  }
  activateExhibit(detail,project,motion)
  mountPresentation(detail,p,media,tools[p.id],p.sections[0])
 }else detail.innerHTML='<div class="meta">'+p.kind+'</div><h2>'+p.name+'</h2><div class="lead">'+image(p.id==='kke'?'case1b8':p.id,p.name+' cover')+'<div><small>'+p.role+'</small><h3 style="margin-top:.45em">'+p.headline+'</h3><p>'+p.intro+'</p>'+
 (p.id==='kke'?'<a class="link" href="https://kkecleaningservice.com/" target="_blank" rel="noopener">Visit website<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a>':'')+
 '<a class="link external" href="https://www.behance.net/gallery/'+p.url+'" target="_blank" rel="noopener">Behance<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a></div></div>'+
 p.sections.map(([name,copy,keys])=>'<div class="note"><h3>'+name+'</h3><p>'+copy+'</p></div><div class="frames">'+keys.map((key,j)=>'<button class="enlarge" aria-label="Enlarge '+name+' image '+(j+1)+'">'+image(key,p.name+' · '+name+' — '+(j+1))+'</button>').join('')+'</div>').join('')+
 '<a class="nextcase" href="'+path(next)+'"><small>Next project</small>'+next.name+'<svg aria-hidden="true" class="mark-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 21 20 4M4.5 4H20v15.5"/></svg></a>'
 if(p.id==='kke')stages()
 if(!project.open)project.showModal()
 progress.style.transform='scaleX(0)'
 project.scrollTop=0
 openTransition(switching)
 detail.setAttribute('tabindex','-1');detail.focus({preventScroll:true})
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
 history.replaceState(null,'','#work');route();$('#work').scrollIntoView()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||!a.getAttribute('href')?.startsWith('#')||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!projects.some(p=>path(p)===a.hash))return
 e.preventDefault()
 if(!project.open)origin=a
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
 frames=[...detail.querySelectorAll('.enlarge:not([hidden]) img')].filter(img=>!img.closest('[hidden]'))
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

}
if(page==='home'){
 let drag
 const home=$('#home'),word=home.querySelector('h1'),pieces=[...word.children]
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

 gsap.fromTo(letters,{opacity:0,yPercent:80,rotateX:-74},{opacity:1,yPercent:0,rotateX:0,duration:1,stagger:.045,ease:'expo.out',clearProps:'opacity,transform'})
 gsap.from('.intro,.baseline a',{opacity:0,y:18,duration:.85,stagger:.048,ease:'power3.out',clearProps:'transform,opacity'})
 gsap.from('.annotation',{opacity:0,delay:.88,duration:.48,clearProps:'opacity'})
 const arrow=$('.annotation > svg path')
 const length=arrow.getTotalLength()
 gsap.fromTo(arrow,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,delay:1,duration:.98,ease:'power2.inOut'})
}
const modelReady=import('./kern.js').then(({mountKern})=>{
  if(page==='home')mountKern($('#walker'),$('.crossing'),motion,'run')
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


 if($('#overture').hidden)enterHome()
 else window.addEventListener('introend',enterHome,{once:true})
 const crossing=$('.crossing')
 function walk(){
  const r=crossing.getBoundingClientRect()
  const t=motion.matches?.5:Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.82+r.height*.5)))
  crossing.style.setProperty('--journey',t)
 }
 let queued=false
 window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>{walk();queued=false})}},{passive:true})
 window.addEventListener('resize',walk);motion.addEventListener('change',walk);walk()
 let camera
 function enable(){camera??=import('./camera.js').then(m=>m.setupCamera())}
 const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){enable();observer.disconnect()}},{rootMargin:'1200px'})
 observer.observe($('#camera'))
 if(location.hash==='#scan')enable()
 window.addEventListener('hashchange',()=>{if(location.hash==='#scan')enable()})
}

const poseObserver = new IntersectionObserver(entries => {
 for (const entry of entries) entry.target.classList.toggle('inFrame',entry.isIntersecting)
})
document.querySelectorAll('.pose46,.horizon').forEach(node=>poseObserver.observe(node))
