const pad=n=>String(n).padStart(2,'0')
export function coverArt(p,media){
 const key={kke:'kke',photo:'@photo-b',ps:'+console',mulut:'mulut',type:'+type-08',style:'+shell2',surreal:'+dream1',mwc:'@mwc-a',reel:'@showreel-a'}[p.id]
 const picture=`<img src="${media(key)}" alt="" ${['kke','reel'].includes(p.id)?'':'loading="lazy"'}>`
 if(p.id==='reel')return picture+'<video muted playsinline loop preload="none" src="./assets/showreel.mp4"></video>'
 return picture
}
const scenes=['The keys','Out into the city','Behind the wheel','Low battery','Looking for a charger','Shell Recharge','Finding a station','Plugging in','End card']
const chapters=[[4,'PlayStation'],[30,'PS2'],[39,'PS3'],[58,'PS4'],[76,'PS5'],[104,'Lineup']]
export function exhibit(p,next,media,software){
 const art=(key,alt)=>`<button class="enlarge" aria-label="Enlarge ${alt}"><img loading="lazy" src="${media(key)}" alt="${alt}"></button>`
 const film=(src,poster)=>`<video controls playsinline preload="metadata" poster="${media(poster)}" aria-label="${p.name}" src="./${src}.mp4"></video>`
 const title=words=>`<h2>${words}</h2>`
 const pair=(a,b)=>`<div class="pair">${a}${b}</div>`
 const portrait=(key,n,desc)=>`<figure>${art(key,desc)}<figcaption>${desc}</figcaption></figure>`
 const posters=(nums)=>nums.map(n=>art('+type-'+pad(n),'Type Play poster '+pad(n))).join('')
 const sequence=(keys,label)=>'<div class="sequence">'+keys.map((key,i)=>art(key,label+' '+(i+1))).join('')+'</div>'
 const series=(keys,label)=>sequence(keys.split(' ').map(k=>'~'+k+(k.startsWith('book')||k.startsWith('type')?'.jpg':'.webp')),label)
 let html=''
 switch(p.id){
 case 'reel':
 html=`<div class="cut"><div><h2>Show<br>reel</h2><p>I edited this vertical reel around changes in scale. A word fills the screen, a cut reveals a product, then the next shot pulls back to show a whole website.</p></div>${film('assets/showreel','+showreel-still')}</div>
 <div class="rush"><h3>From type to product</h3>${art('@showreel-a','Type, animation and MWC cuts')}<p>The red and white titles give the opening a quick pulse. I let the bag and the web layouts stay in view longer so there’s time to read the details.</p>${art('@showreel-b','Bag and web interface cuts')}</div>`
 break
 case 'photo':
 html=`<div class="plate"><h2>Off the <i>air.</i></h2></div>
 <div class="heroPhoto">${portrait('@photo-b',1,'The overhead portrait')}<p>I brought a TV and a radio into the studio. Looking down from above, I could use the aerials and cables to draw a line across the frame towards the model’s face.</p></div>
 <div class="darkroom"><div>${portrait('+photo-a',2,'A wider view')}<p>In the wider shot, the wall and the floor take up most of the picture. For the last portrait I moved in close and let the model look straight into the lens.</p></div>${portrait('@photo-c',3,'Direct gaze')}</div>`
 break
 case 'ps':
 html=`<div class="theatre"><h2>The Evolution of Play</h2>${film('folio/evolution','+console')}
 <div class="cues">${chapters.map(([t,n])=>`<button data-cue="${t}"><small>${pad(Math.floor(t/60))}:${pad(t%60)}</small>${n}</button>`).join('')}</div></div>
 <div class="edit"><div><h3>Five consoles, one timeline</h3><p>I used the console silhouettes and their launch years to tell the history of PlayStation. The dates stay easy to spot while the hardware and colours change around them.</p></div>${art('artf4030','Colour development and console frames')}</div>
 <div class="timelines"><h3>Inside After Effects</h3><p>I broke the edit into short compositions. The disc gives me a circular shape to carry across a cut, even when the next console looks completely different.</p>
 ${sequence(['~45f2c.webp','+654f1','~be1a6.webp','~c28cc.webp','~554a0.webp','+885d8','~87be6.webp','~86a80.webp','art395bf'],'After Effects composition')}</div>`
 break
 case 'mulut':
 html=`<div class="jacket">${art('+p1','Mulut Tempayan cover')}<div><h2>Mulut<br><i>Tempayan</i></h2><p>Parry the parrot knows a secret. Can he keep it from Luna the hornbill? The Malay expression <i>mulut tempayan</i> means someone who can’t keep a secret.</p><button class="readBook">Open the book ↓</button></div></div>
 <div class="reader"><div class="sheets">${Array.from({length:6},(_,i)=>`<div class="spread" ${i?'hidden':''}>${art('+p'+(2+i*2),'Left page of spread '+(i+1))}${art('+p'+(3+i*2),'Right page of spread '+(i+1))}</div>`).join('')}</div><div class="pager"><button aria-label="Previous spread">←</button><small aria-live="polite">Spread 01 / 06</small><button aria-label="Next spread">→</button></div></div>

 <div class="theme"><h3>Finding the cover</h3><p>I sketched four ways to frame the birds. In the version I chose, the parrot fills the foreground and the hornbill is just visible behind the leaves.</p>
 ${series('book22 book23','Cover sketch')}
 <p>I built up the forest in layers, keeping a clearing for the title and extending the trees across the spine to the back cover.</p>
 ${series('book25 book27 book30 book32','Cover development')}
 <h3>Planning the spreads</h3>
 <p>The first pages stay close to the forest floor. As the birds start moving, the branches open up and more of the sky comes into view.</p>${sequence(['art3b6a9','~1fef4.webp'],'Storybook page layouts')}
 <h3>Beyond the book</h3><p>I took the birds and the forest onto a phone, using the branches to frame the clock and leaving room for the app icons.</p>
 ${sequence(['art64a5b','+1e905','~4970f.webp','~4cc2a.webp'],'Phone theme')}</div>`
 break
 case 'type':
 html=`<div class="typeTop"><h2>Type <i>Play</i></h2><p>How do you make a poster sound loud without a speaker? I wrote short lines for headphones, phones and internet ads, then made the letters do some of the talking.</p></div>
 <div class="sound"><h3>Turn up the bass</h3><div>${posters([10,7,8])}</div><p>I repeated “BUST THE BASS” like a beat. For the earbuds, rows of bright dots trace the shape of a sound wave.</p></div>
 <div class="net"><h3>Waiting for a reply</h3><div>${posters([5,2,9])}</div><p>A slow connection turns into a small relationship crisis. I wrote the conversation the way friends here text each other, right down to “lah”.</p></div>
 <div class="gear"><h3>Metal, glass and type</h3><div>${posters([4,6,3,1])}</div><p>I tried matching the type to the surface of each product. The watch lettering catches light like polished metal, while red lines cut through the phone ads.</p></div>
 <div class="variants"><h3>Other layouts</h3><p>These Illustrator artboards show different placements for the copy, from the edge of the headphones to the space between two phones.</p>${series('type1 type2 type3','Illustrator layout')}</div>`
 break
 case 'style':
 html=`<div class="drive"><h2>Shell <i>Recharge</i></h2><div class="story">${scenes.map((s,i)=>`<div ${i?'hidden':''}>${art('+shell'+(i+1),s)}</div>`).join('')}</div>
 <div class="sceneTitle" aria-live="polite">01 &nbsp; / &nbsp; The keys</div><div class="ticks">${scenes.map((s,i)=>`<button aria-label="Frame ${i+1}, ${s}" aria-pressed="${i===0}" data-frame="${i}"><img src="${media('+shell'+(i+1))}" alt="">${pad(i+1)}</button>`).join('')}</div>

 <div class="director"><h3>A night drive on low battery</h3><p>I started with a hand holding the keys. Three frames later, the battery warning interrupts the drive. The phone, map and overhead shot of the parking bay show how the driver finds a charger.</p></div>
 <div class="storyboard">${sequence(scenes.map((_,i)=>'+shell'+(i+1)),'Shell style frame')}<p>I kept the road and the interior purple. The yellow headlights, map and final screen leave a trail of Shell’s colour through the sequence.</p></div></div>`
 break
 case 'surreal':
 html=`<div class="dreams"><div class="sky">${art('+dream1','Floating islands')}<div><h2>Surreal<br><i>Dreamscape</i></h2><p>I wanted the islands to feel like pieces of the same landscape drifting apart. In Photoshop I matched the light on the rocks, then used waterfalls to connect one level to the next.</p></div></div>
 <div class="worlds">${portrait('+dream2',2,'A path between islands')}${portrait('+dream3',3,'A traveller in orbit')}</div></div>
 <div class="sources"><h3>From pencil to Photoshop</h3><p>Each sketch gave me a map for collecting photographs. The first two compositions use cliffs and water. For the third I swapped the islands for planets and kept the figure small against them.</p>${sequence(['art9c0e5','~f0c52.webp','~152c5.webp'],'Sketch and image sources')}</div>`
 break
 case 'mwc':
 html=`<div class="signal"><h2>Mobile<br>World<br><i>Congress</i></h2>${film('assets/mwc','+mwc-still')}<p>I used a vertical frame to turn words into moving shapes. “Gadgets” splits into a stack of letters. “Internet” stretches across the width of the screen.</p></div>
 <div class="stillstrip"><h3>Reading on a phone</h3>${art('@mwc-a','MWC, gadgets and headphones')}<p>These stills show where I paused the movement long enough for a word or image to register before the next cut.</p>${art('@mwc-b','Internet and gradient typography')}</div>`
 }

 return `<div class="feature ${p.id}">${html}<div class="endnote"><div><span>${p.role}<br>${software}</span><a href="https://www.behance.net/gallery/${p.url}" target="_blank" rel="noopener">Behance ↗</a></div><a href="#work/${next.id}"><small>Next project</small>${next.name} →</a></div></div>`
}
export function activateExhibit(detail,project,motion){
 const all=s=>Array.from(detail.querySelectorAll(s))
 const video=detail.querySelector('video')
 const cues=all('[data-cue]')
 if(cues.length){
  cues.forEach(b=>b.onclick=()=>{video.currentTime=Number(b.dataset.cue);video.play().catch(()=>{})})
  video.ontimeupdate=()=>cues.forEach((b,i)=>b.setAttribute('aria-pressed',video.currentTime>=chapters[i][0]&&video.currentTime<(chapters[i+1]?.[0]??Infinity)))
 }
 const scenesInView=all('.story > div')
 const ticks=all('[data-frame]')
 ticks.forEach((b,i)=>b.onclick=()=>{
  ticks.forEach((el,j)=>{el.setAttribute('aria-pressed',i===j);scenesInView[j].hidden=j!==i})
  detail.querySelector('.sceneTitle').textContent=pad(i+1)+'   /   '+scenes[i]
  if(!motion.matches)scenesInView[i].animate([{opacity:.4},{opacity:1}],{duration:210})
 })
 const spreads=all('.spread')
 if(!spreads.length)return
 const [left,right]=all('.pager button')
 const reader=detail.querySelector('.reader')
 let page=0
 function turn(dir){
  page=(page+dir+spreads.length)%spreads.length
  spreads.forEach((el,j)=>el.hidden=page!==j)
  detail.querySelector('.pager small').textContent='Spread '+pad(page+1)+' / 06'
  if(!motion.matches)spreads[page].children[dir>0?0:1].animate([{transform:'rotateY('+dir*94+'deg)',filter:'brightness(.5)'},{transform:'rotateY(0)',filter:'brightness(1)'}],{duration:470,easing:'ease-out'})
 }
 left.onclick=()=>turn(-1);right.onclick=()=>turn(1)
 detail.querySelector('.readBook').onclick=()=>{reader.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'});right.focus({preventScroll:true})}
 reader.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}}
 let down
 reader.ontouchstart=e=>{down=e.touches[0].clientX}
 reader.ontouchend=e=>{const delta=e.changedTouches[0].clientX-down;if(Math.abs(delta)>60)turn(delta<0?1:-1)}
}
