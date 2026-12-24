export function openDesk(motion){
 const root=document.querySelector('#about')
 const get=q=>document.querySelector(q)
 const items=[...root.querySelectorAll('.object38')]
 const back=get('.put38'),popup=get('#file38'),theme=get('[data-theme]')
 const files={
  letter:['A letter from Jonah',`<p>Hey, I’m Jonah.</p><p>I’m a Graphic Design &amp; Multimedia student at UTAR in Malaysia. I like to watch what people click first. Sometimes that tells me more about a layout than a whole page of feedback.</p><p>I spend most of my time between Figma and the browser, trying to get an idea to feel right on a real screen.</p><p>After hours, I’m usually playing a game or writing fantasy stories set in Malaysia.</p><em>Jonah Mong</em>`],
  record:['Background',`<h3>Where I’ve been</h3><dl><dt>UTAR</dt><dd>BA (Hons) Graphic Design &amp; Multimedia<br>Sungai Long, Malaysia</dd><dt>Freelance</dt><dd>Web design for property, business and lifestyle clients</dd><dt>Final year</dt><dd>UI/UX design and development for a local cleaning company</dd></dl><a href="https://www.linkedin.com/in/jonah-mong-329883391" target="_blank" rel="noopener">LinkedIn ↗</a>`],
  tools:['Toolbox',`<h3>At my desk</h3><dl><dt>Prototyping</dt><dd>Figma, Adobe XD</dd><dt>Image &amp; type</dt><dd>Photoshop, Illustrator, InDesign, Procreate</dd><dt>Motion</dt><dd>After Effects</dd><dt>Web</dt><dd>HTML, CSS, GitHub</dd></dl>`],
  command:['Quick navigation',`<input type="search" placeholder="Find a page or file" aria-label="Find a page or file"><nav><a href="./index.html">Home</a><a href="./work.html">Work</a><button data-file="letter">About me</button><button data-file="record">Education and experience</button><button data-file="tools">Toolbox</button><a href="./contact.html">Contact</a><a href="./index.html#camera">AR camera</a></nav>`]
 }
 function file(id){
  const [heading,body]=files[id]
  get('#file-body').innerHTML='<div id="heading38">'+heading+' &nbsp; / &nbsp; JM</div>'+body
  if(!popup.open)popup.showModal()
  popup.scrollTop=0
  const input=popup.querySelector('input')
  if(input){
   input.focus()
   input.oninput=()=>popup.querySelectorAll('nav>*').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(input.value.trim().toLowerCase()))
   input.onkeydown=e=>{if(e.key==='Enter')popup.querySelector('nav>:not([hidden])')?.click()}
  }else get('.close38').focus()
 }
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-file]')
  if(btn)file(btn.dataset.file)
  if(e.target===popup||e.target.closest('.close38'))popup.close()
 })
 get('[data-command]').onclick=()=>file('command')
 theme.onclick=()=>{
  const light=document.body.classList.toggle('day38')
  theme.textContent=light?'☾':'☼'
  theme.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme')
 }
 const digits=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717']
 const display=get('.dots38'),clock=get('.clock38 button')
 const dots=Array.from({length:27*5},()=>display.appendChild(document.createElement('i')))
 clock.onclick=()=>clock.setAttribute('aria-pressed',clock.getAttribute('aria-pressed')!=='true')
 const format=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Kuala_Lumpur'})
 const date=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',weekday:'short',timeZone:'Asia/Kuala_Lumpur'})
 function tick(){
  const now=new Date(),time=format.format(now)
  get('.desk-tools time').textContent=time
  get('.date38').textContent=date.format(now)
  get('.status38').textContent='UTC +08  /  '+time
  for(let i=0;i<5;i++){
   const bits=[...time].map(c=>c===':'?'01010'[i]:Number(digits[c][i]).toString(2).padStart(3,'0')).join('0')
   dots.slice(i*27,i*27+27).forEach((d,j)=>d.classList.toggle('lit',bits[j]==='1'))
  }
 }
 tick();setInterval(tick,1000)
 const desktop=matchMedia('(min-width: 761px)')
 let picked
 function focusItem(item){
  if(!desktop.matches)item=null
  picked=item
  root.classList.toggle('zoom38',!!item)
  back.hidden=!item
  items.forEach(el=>{
   el.classList.toggle('lift38',item===el)
   el.inert=!!item&&item!==el
   const btn=el.querySelector('.inspect38')
   btn.setAttribute('aria-expanded',item===el?'true':'false')
  })
 }
 for(const item of items){
  const btn=document.createElement('button')
  btn.className='inspect38'
  btn.setAttribute('aria-label','Inspect '+item.getAttribute('aria-label'))
  item.prepend(btn)
  item.onclick=e=>{
   if(e.target.closest('a,button')&&e.target!==btn)return
   focusItem(item===picked?null:item)
  }
 }
 desktop.onchange=()=>focusItem(null)
 root.onclick=e=>{if(!e.target.closest('article,button'))focusItem(null)}
 back.onclick=()=>{const last=picked;focusItem(null);last?.querySelector('.inspect38').focus({preventScroll:true})}
 document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!get('#menu').open){e.preventDefault();file('command')}
  if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&picked)back.click()
 })
 root.onpointermove=e=>{
  if(!desktop.matches||motion.matches||e.pointerType==='touch')return
  const r=root.getBoundingClientRect()
  const dx=e.clientX/r.width-.5,dy=(e.clientY-r.top)/r.height-.5
  items.forEach((el,i)=>{
   const z=[1,-1.4,1.6][i]
   el.style.setProperty('--drift',`translate(${dx*z*16}px,${dy*z*14}px) rotateY(${dx*8}deg) rotateX(${-dy*7}deg)`)
  })
 }
 root.onpointerleave=()=>items.forEach(el=>el.style.removeProperty('--drift'))
}
