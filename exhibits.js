const pad=n=>String(n).padStart(2,'0')
export function coverArt(p,media){
 const key={kke:'kke',photo:'@photo-b',ps:'+console',mulut:'mulut',type:'+type-08',style:'+shell2',surreal:'+dream1',mwc:'@mwc-a',reel:'@showreel-a'}[p.id]
 const picture=`<img src="${media(key)}" alt="" ${['kke','reel'].includes(p.id)?'':'loading="lazy"'}>`
 if(p.id==='reel')return picture+'<video muted playsinline loop preload="none" src="./assets/showreel.mp4"></video>'
 return picture
}
const scenes=['The keys','Out into the city','Behind the wheel','Low battery','Looking for a charger','Shell Recharge','Finding a station','Plugging in','End card']
const chapters=[[4,'PlayStation'],[30,'PS2'],[39,'PS3'],[58,'PS4'],[76,'PS5'],[104,'Lineup']]
export function exhibit(p,next,media){
 const art=(key,alt)=>`<button class="enlarge" aria-label="Enlarge ${alt}"><img loading="lazy" src="${media(key)}" alt="${alt}"></button>`
 const film=(src,poster)=>`<video controls playsinline preload="metadata" poster="${media(poster)}" aria-label="${p.name}" src="./${src}.mp4"></video>`
 const title=words=>`<h2>${words}</h2>`
 const pair=(a,b)=>`<div class="pair">${a}${b}</div>`
 const portrait=(key,n,desc)=>`<figure>${art(key,desc)}<figcaption>Plate ${pad(n)} &nbsp; / &nbsp; ${desc}</figcaption></figure>`
 const posters=(nums)=>nums.map(n=>art('+type-'+pad(n),'Type Play poster '+pad(n))).join('')
 let html=''
 switch(p.id){
 case 'reel':
 html=`<div class="cut"><div><small>Motion edit &nbsp; / &nbsp; 00:30</small>${title('Show<br><i>reel</i>')}<p>${p.intro}</p></div>${film('assets/showreel','+showreel-still')}</div>
 <div class="rush"><small>Selected cuts &nbsp; / &nbsp; Advertising, product &amp; interface</small>${art('@showreel-a','Opening cuts from the reel')}${art('@showreel-b','Later cuts from the reel')}</div>`
 break
 case 'photo':
 html=`<div class="plate"><small>Portrait photography &nbsp; / &nbsp; 01—03</small>${title('Off the <i>air.</i>')}${portrait('@photo-b',1,'From above')}</div>
 <div class="darkroom"><div>${portrait('+photo-a',2,'Studio portrait')}<p>${p.intro}</p></div>${portrait('@photo-c',3,'Closing portrait')}</div>`
 break
 case 'ps':
 html=`<div class="theatre"><small>PlayStation &nbsp; / &nbsp; Student motion concept</small>${title('The Evolution of Play')}${film('folio/evolution','+console')}
 <div class="cues">${chapters.map(([t,n])=>`<button data-cue="${t}"><small>${pad(Math.floor(t/60))}:${pad(t%60)}</small>${n}</button>`).join('')}</div></div>
 <div class="edit"><div><small>Behind the film</small><h3>One disc to the next.</h3><p>${p.intro}</p></div>${art('artf4030','PlayStation motion development board')}</div>
 <div class="timelines">${pair(art('+654f1','Disc transition in After Effects'),art('+885d8','Frames seven and eight in After Effects'))}</div>`
 break
 case 'mulut':
 html=`<div class="jacket">${art('+p1','Mulut Tempayan cover')}<div><small>A children’s book</small>${title('Mulut<br><i>Tempayan</i>')}<p>Parry the parrot knows a secret. Can he keep it from Luna the hornbill? The Malay expression <i>mulut tempayan</i> might give away the answer.</p><button class="readBook">Open the book ↓</button></div></div>
 <div class="reader"><div class="sheets">${Array.from({length:6},(_,i)=>`<div class="spread" ${i?'hidden':''}>${art('+p'+(2+i*2),'Left page of spread '+(i+1))}${art('+p'+(3+i*2),'Right page of spread '+(i+1))}</div>`).join('')}</div><div class="pager"><button aria-label="Previous spread">←</button><small aria-live="polite">Spread 01 / 06</small><button aria-label="Next spread">→</button></div></div>
 <div class="theme"><h3>From page to phone</h3>${pair(art('art64a5b','Illustrated phone theme'),art('+1e905','Matching phone icons'))}</div>`
 break
 case 'type':
 html=`<div class="typeTop"><small>Copywriting &nbsp; / &nbsp; Ten square studies</small>${title('Type <i>Play</i>')}<p>${p.intro}</p></div>
 <div class="sound"><h3>01 &nbsp; Turn it up</h3><div>${posters([10,7,8])}</div></div>
 <div class="net"><h3>02 &nbsp; Online</h3><div>${posters([5,2,9])}</div></div>
 <div class="gear"><h3>03 &nbsp; Hardware</h3><div>${posters([4,6,3,1])}</div></div>`
 break
 case 'style':
 html=`<div class="drive"><small>Shell Recharge &nbsp; / &nbsp; Student concept</small>${title('Night drive')}<div class="story">${scenes.map((s,i)=>`<div ${i?'hidden':''}>${art('+shell'+(i+1),s)}</div>`).join('')}</div>
 <div class="sceneTitle" aria-live="polite">01 &nbsp; / &nbsp; The keys</div><div class="ticks">${scenes.map((s,i)=>`<button aria-label="Frame ${i+1}, ${s}" aria-pressed="${i===0}" data-frame="${i}"><img src="${media('+shell'+(i+1))}" alt="">${pad(i+1)}</button>`).join('')}</div>
 <div class="director"><h3>Nine frames, one charge.</h3><p>I kept the city in purples and pinks so the blue battery warning would interrupt the drive. Follow the yellow from the headlights to the map and, finally, the charging bay.</p></div></div>`
 break
 case 'surreal':
 html=`<div class="dreams"><div class="sky">${art('+dream1','Floating islands')}<div><small>Digital imaging &nbsp; / &nbsp; Triptych</small>${title('Surreal<br><i>Dreamscape</i>')}<p>${p.intro}</p></div></div>
 <div class="worlds">${portrait('+dream2',2,'The traveller')}${portrait('+dream3',3,'Eclipse')}</div></div>
 <div class="sketch"><div><small>Working notes</small><h3>Building the landscape</h3><p>Before compositing in Photoshop, I sketched where the land would break away and how much sky to leave between the islands.</p></div>${art('art9c0e5','Pencil sketch and photographic source material')}</div>`
 break
 case 'mwc':
 html=`<div class="signal"><small>MWC &nbsp; / &nbsp; Kinetic typography study</small>${title('Mobile<br>World<br><i>Congress</i>')}${film('assets/mwc','+mwc-still')}<p>${p.intro}</p></div>
 <div class="stillstrip"><small>Six stills &nbsp; / &nbsp; 9 × 16</small>${art('@mwc-a','First three typography stills')}${art('@mwc-b','Three gradient and type studies')}</div>`
 }
 return `<div class="feature ${p.id}">${html}<div class="endnote"><div><small>${p.role}</small><a href="https://www.behance.net/gallery/${p.url}" target="_blank" rel="noopener">Behance ↗</a></div><a href="#work/${next.id}"><small>Next project</small>${next.name} →</a></div></div>`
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
