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
const media=key=>key.startsWith('@')?'./assets/'+key.slice(1)+'.webp':'./media/'+key+'.webp'
const covers={mwc:'@mwc-b',type:'@typeplay-a',ps:'art1f431',mulut:'arta40b5',surreal:'art9dfb8'}
const cover=p=>media(covers[p.id]||p.id)
const image=(key,desc)=>'<img loading="lazy" src="'+media(key)+'" alt="'+desc+'">'
const path=p=>'#work/'+p.id
const num=i=>String(i+1).padStart(2,'0')
const count=projects.length, wrap=n=>(n+count)%count
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const title=document.title
const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'})
function tick(){$('time').textContent=clock.format(new Date())}
tick();setInterval(tick,15000)
function fit(){
 const h=$('h1')
 h.style.setProperty('--fit',document.documentElement.clientWidth*.933/h.offsetWidth)
}
fit();addEventListener('resize',fit);document.fonts.ready.then(fit)

const tab=$('#tab'),menu=$('#menu'),detail=$('#detail'),project=$('#project'),kern=$('#kern')
let pull,drag
function openMenu(){if(!menu.open){menu.showModal();tab.setAttribute('aria-expanded','true')}}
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

const deck=$('#deck'),dots=$('#dots'),index=$('#index'),gallery=$('#gallery')
let current=0,startX=null,block=false
projects.forEach((p,i)=>{
 const slide=document.createElement('a')
 slide.className='slide';slide.href=path(p);slide.dataset.id=p.id;slide.draggable=false
 slide.innerHTML='<img draggable="false" src="'+cover(p)+'" alt="'+p.name+'">'
 slide.onclick=e=>{if(block||i!==current){e.preventDefault();if(!block)select(i)}}
 deck.append(slide)
 const dot=document.createElement('button')
 dot.setAttribute('aria-label','Show '+p.name);dot.onclick=()=>select(i);dots.append(dot)
 index.insertAdjacentHTML('beforeend','<a href="'+path(p)+'">'+image(covers[p.id]||p.id,'')+'<small>'+num(i)+' / '+p.kind+'</small><span>'+p.name+' ↗</span></a>')
})
function select(i){
 current=wrap(i)
 const p=projects[current]
 ;[...deck.children].forEach((s,j)=>{
  const d=wrap(j-current+4)-4
  s.style.setProperty('--d',d);s.style.setProperty('--s',d?'.86':'1')
  s.style.opacity=Math.abs(d)>1?'0':'1';s.style.zIndex=5-Math.abs(d);s.style.pointerEvents=Math.abs(d)>1?'none':'auto'
  s.classList.toggle('active',!d);s.tabIndex=d?-1:0;s.setAttribute('aria-hidden',Boolean(d))
  dots.children[j].setAttribute('aria-current',j===current)
 })
 $('#category').textContent=num(current)+' / 09    —    '+p.kind
 $('#selected').href=path(p);$('#selected').textContent=p.name+' ↗'
}
select(0)
$('#prev').onclick=()=>select(current-1)
$('#next').onclick=()=>select(current+1)
document.addEventListener('keydown',e=>{
 if(menu.open||project.open||gallery.hidden||!['ArrowLeft','ArrowRight'].includes(e.key))return
 const box=gallery.getBoundingClientRect()
 if(box.top<innerHeight*.65&&box.bottom>innerHeight*.35){e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1))}
})
deck.onpointerdown=e=>{startX=e.clientX;block=false}
deck.onpointermove=e=>{if(startX!==null&&Math.abs(e.clientX-startX)>12)deck.setPointerCapture(e.pointerId)}
deck.onpointerup=e=>{if(startX!==null&&Math.abs(e.clientX-startX)>32){block=true;select(current+(e.clientX<startX?1:-1));setTimeout(()=>block=false,300)}startX=null}
deck.onpointercancel=()=>startX=null
$('#mode').onclick=()=>{
 gallery.hidden=!gallery.hidden;index.hidden=!gallery.hidden
 $('#mode').innerHTML=gallery.hidden?'<span class="gridicon">◫</span> View gallery':'<span class="gridicon">⊞</span> View index'
}
function show(p){
 project.dataset.id=p.id
 const i=projects.indexOf(p),next=projects[wrap(i+1)]
 document.title=p.name+' — Jonah Mong'
 detail.innerHTML='<div class="meta">'+num(i)+' / '+num(count-1)+' &nbsp; · &nbsp; '+p.kind+'</div><h2>'+p.name+'</h2><div class="lead">'+image(p.id==='kke'?'case1b8':p.id,p.name+' cover')+'<div><small>'+p.role+'</small><h3 style="margin-top:.45em">'+p.headline+'</h3><p>'+p.intro+'</p>'+
 (p.id==='kke'?'<a class="link" href="https://kkecleaningservice.com/" target="_blank" rel="noopener">Visit website ↗</a>':'')+
 '<a class="link external" href="https://www.behance.net/gallery/'+p.url+'" target="_blank" rel="noopener">Behance ↗</a></div></div>'+
 (p.video?'<video playsinline controls preload="metadata" aria-label="'+p.name+'" poster="'+cover(p)+'" src="./assets/'+p.video+'.mp4"></video>':'')+
 p.sections.map(([name,copy,keys])=>'<div class="note"><h3>'+name+'</h3><p>'+copy+'</p></div><div class="frames">'+keys.map((key,j)=>'<button class="enlarge" aria-label="Enlarge '+name+' image '+(j+1)+'">'+image(key,p.name+' · '+name+' — '+(j+1))+'</button>').join('')+'</div>').join('')+
 '<a class="nextcase" href="'+path(next)+'"><small>Next project / '+num(wrap(i+1))+'</small>'+next.name+' ↗</a>'
 if(p.id==='kke')attachComparison()
 if(!project.open)project.showModal()
 project.scrollTop=0;$('#project .close').focus({preventScroll:true})
}
function route(){
 if(viewer.open)viewer.close()
 const p=projects.find(p=>path(p)===location.hash)
 if(menu.open)menu.close()
 if(p){show(p);return}
 if(project.open)project.close()
 detail.replaceChildren();document.title=title
}
function closeCase(){
 if(history.state?.case){history.back();return}
 history.replaceState(null,'','#work');route();$('#work').scrollIntoView()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!projects.some(p=>path(p)===a.hash))return
 e.preventDefault()
 if(project.open)history.replaceState(history.state,'',a.hash)
 else history.pushState({case:true},'',a.hash)
 route()
 if(a.classList.contains('watch')){
  const player=$('#detail video')
  project.scrollTop=player.offsetTop-(project.clientHeight-player.offsetHeight)/2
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
 '<span>Before</span><span>After</span><b aria-hidden="true">↔</b><input type="range" value="50" min="0" max="100" aria-label="Compare the before and after illustrations"></div>'+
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

// Let the gallery settle into its curved arrangement as it enters the screen.
if(!motion.matches && 'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('arrive');reveal.unobserve(entry.target)
  }
 },{threshold:.06})
 for(const el of document.querySelectorAll('.workhead h2,.highlight h2,.maintenance h2,#about h2,footer h2'))reveal.observe(el)
}


let previousY=scrollY,pending=false
const ribbon=$('.tape textPath')
function syncScroll(){
 pending=false
 if(!project.open&&!menu.open){
  if(Math.abs(previousY-scrollY)>5||scrollY<120){
   tab.classList.toggle('away',scrollY>120&&scrollY>previousY)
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

