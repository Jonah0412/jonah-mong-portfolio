import {makeTracker} from './tracker.js'
const titles=['Wave hello','Squeeze','Mamak After Midnight','Wrong Stop','Main Sama-Sama']
const labels=['Front','Back','Mamak','Train','Games']
const hints=['Wave back','Squish','Serve supper','Catch the train','Play a round']
export function setupCamera(){
 const $=s=>document.querySelector(s),box=$('#scanner'),stage=$('#cam-stage'),lens=$('#lens'),act=$('#act'),surface=$('#surface'),status=$('#cam-status'),start=$('#startcam'),auto=$('#auto'),flip=$('#switchcam'),panel=$('.permission'),controls=$('.cam-controls')
 const print=i=>window.offlineArt?.['./prints/'+i+'.jpg']||'./prints/'+i+'.jpg'
 const movie=i=>window.offlineArt?.['./prints/'+i+'.mp4']||'./prints/'+i+'.mp4'
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 $('.fan').innerHTML=[2,4,3,1,0].map(i=>'<img loading="lazy" src="'+print(i)+'" alt="">').join('')
 let running=false,stream,request=0,cam='environment',detect=null,preparing,clock,last=0,selected=-1,locked=false,pose,miss=0,prev=-1,seen=0,inPage=false,clips=[],wake
 const choices=titles.map((title,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<img src="'+print(i)+'" alt=""><span>'+labels[i]+'</span>'
  b.setAttribute('aria-label',title);b.onclick=()=>preview(i)
  $('#prints').append(b)
  return b
 })
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
 function capture(source,w,h){
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.drawImage(source,0,0,w,h)
  const px=ctx.getImageData(0,0,w,h).data,data=new Uint8Array(w*h)
  for(let i=0;i<data.length;i++)data[i]=(px[4*i]*77+px[4*i+1]*150+px[4*i+2]*29)>>8
  return {data,w,h}
 }
 async function prepare(){
  const refs=await Promise.all(titles.map(async(_,i)=>{
   const im=new Image();im.src=print(i);await im.decode()
   return capture(im,im.naturalWidth,im.naturalHeight)
  }))
  detect=makeTracker(refs)
 }
 function clip(i){
  if(clips[i])return clips[i]
  const el=document.createElement('video')
  el.muted=true;el.defaultMuted=true;el.playsInline=true;el.loop=true;el.preload='auto'
  el.setAttribute('playsinline','');el.setAttribute('muted','')
  el.src=movie(i);el.poster=print(i)
  el.onplaying=()=>{if(selected!==i||!box.open)el.pause()}
  el.onerror=()=>{if(selected===i)status.textContent='Clip unavailable · Tap to retry'}
  clips[i]=el
  return el
 }
 function play(i){
  const el=clip(i)
  el.play().catch(()=>{if(selected===i&&!el.error&&box.open)status.textContent='Tap the picture to play'})
 }
 function display(i){
  if(i===selected)return
  if(selected>=0)clip(selected).pause()
  selected=i
  choices.forEach((e,j)=>e.setAttribute('aria-pressed',String(i===j)))
  act.hidden=i<0;box.classList.toggle('found',i>=0)
  if(i<0){status.textContent='Fit one whole print in the frame';return}
  act.setAttribute('aria-label',hints[i]);act.dataset.art=i
  surface.replaceChildren(clip(i))
  status.textContent=titles[i]+'  ·  Tap to '+hints[i].toLowerCase()
  play(i)
 }
 function position(x,y,w,h,a){
  act.style.width=w+'px';act.style.height=h+'px'
  act.style.transform='translate3d('+(x-w/2)+'px,'+(y-h/2)+'px,0) rotate('+a+'rad)'
 }
 function manualSize(){
  if(!locked||selected<0)return
  const ratio=[1.10,1.05,.714,.714,.714][selected]
  const top=$('.cam-top').getBoundingClientRect().bottom+9,bottom=controls.getBoundingClientRect().top-8
  const h=Math.min((bottom-top)*.98,innerWidth*.87/ratio)
  position(innerWidth*.5,(top+bottom)/2,h*ratio,h,0)
 }
 function preview(i){
  locked=true;box.classList.add('manual');flip.hidden=true
  controls.hidden=false;panel.hidden=true;auto.textContent=running?'Scan':'Camera'
  display(i);manualSize();play(i)
 }
 function reset(){
  locked=false;pose=null;miss=0;prev=-1;seen=0
  display(-1);box.classList.remove('manual')
  flip.hidden=!running;auto.textContent='Rescan'
  status.textContent='Fit one whole print in the frame'
 }
 function track(){
  if(!running)return
  clock=setTimeout(track,90)
  if(document.hidden||locked||!detect||lens.readyState<2||!lens.videoWidth)return
  const vw=lens.videoWidth,vh=lens.videoHeight,r=510/Math.max(vw,vh)
  const w=Math.round(vw*r),h=Math.round(vh*r)
  const hit=detect(capture(lens,w,h))
  if(!hit||hit.n<6){
   if(++miss>6){display(-1);pose=null;seen=0}
   return
  }
  seen=prev===hit.id?seen+1:1;prev=hit.id
  if(seen<2&&hit.n<17)return
  miss=0
  if(!pose||selected!==hit.id)pose=hit
  else{
   for(const k of ['x','y','h'])pose[k]+=(hit[k]-pose[k])*.57
   pose.a+=Math.atan2(Math.sin(hit.a-pose.a),Math.cos(hit.a-pose.a))*.58
  }
  display(hit.id)
  const sw=stage.clientWidth,sh=stage.clientHeight,f=Math.max(sw/w,sh/h)
  const hh=f*pose.h,angle=pose.a
  const shift=hh*[-.19,-.178,0,0,0][selected]
  position(sw/2+f*(pose.x-w/2)-Math.sin(angle)*shift,sh/2+f*(pose.y-h/2)+Math.cos(angle)*shift,
    hh*(selected<2?.54:.714),hh*[.492,.517,1,1,1][selected],angle)
 }
 function stop(){
  ++request;running=false;clearTimeout(clock)
  stream?.getTracks().forEach(t=>t.stop());stream=null;lens.srcObject=null
  wake?.release().catch(()=>{});wake=null
 }
 async function keepAwake(){
  try{const token=await navigator.wakeLock.request('screen');if(!box.open||!running)token.release();else wake=token}catch{}
 }
 async function begin(){
  stop();reset();panel.hidden=false;controls.hidden=true;start.disabled=true;start.textContent='Opening…'
  const id=request
  panel.querySelector('p').textContent='Allow camera access, then hold one print in view. Images stay on this device.'
  try{
   if(!navigator.mediaDevices?.getUserMedia)throw Error('unsupported')
   const source=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:cam},width:{ideal:1280},height:{ideal:960}}})
   if(request!==id||!box.open){source.getTracks().forEach(t=>t.stop());return}
   stream=source;lens.srcObject=stream
   await lens.play()
   if(!detect){preparing??=prepare();await preparing}
   if(request!==id||!box.open)return
   running=true;panel.hidden=true;controls.hidden=false;flip.hidden=false
   reset();keepAwake();track()
   stream.getVideoTracks()[0].onended=()=>{if(running){stop();preview(Math.max(selected,0));status.textContent='Camera stopped · Tap Camera to restart'}}
  }catch(e){
   if(id!==request)return
   stop();preparing=null
   panel.querySelector('p').textContent=e.name==='NotAllowedError'?'Allow camera access in browser settings, or preview all five designs below.':'Camera unavailable. Try Safari or Chrome on the live site, or preview the prints below.'
  }finally{start.disabled=false;start.textContent='Start camera'}
 }
 act.onclick=()=>{
  const i=selected
  if(i<0)return
  const el=clip(i)
  if(el.error)el.load()
  play(i)
  if(reduced.matches){el.paused?play(i):el.pause();return}
  const shapes=[['👋','✳','✦'],['♡','♥','♡'],['✦','☕','✧'],['➜','✳','➜'],['✧','✳','✺']][i]
  const now=performance.now()
  if(now-last<400)return
  last=now
  const transforms=['rotate(-6deg) translateY(-3%)','scale(.79,1.13)','translateY(-6%) rotate(4deg)','translateX(-9%) rotate(-3deg)','rotate(8deg) scale(1.08)']
  surface.animate([{transform:'none'},{transform:transforms[i],offset:.33},{transform:'none'}],{duration:580,easing:'ease-in-out'})
  const fx=$('#surprise')
  fx.replaceChildren()
  for(let j=0;j<7;j++){
   const a=document.createElement('span')
   a.textContent=shapes[j%3];fx.append(a)
   a.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.24},{transform:'translate('+((j-3)*2.1)+'em,'+(-4-Math.random()*4)+'em) rotate('+(j-3)*19+'deg)',opacity:0}],{duration:1000+j*46,easing:'ease-out'}).onfinish=()=>a.remove()
  }
 }
 $('#manual').onclick=()=>{request++;stop();preview(0)}
 start.onclick=begin;flip.onclick=()=>{cam=cam==='environment'?'user':'environment';begin()}
 auto.onclick=()=>running?reset():begin()
 function open(){
  if(box.open)return
  panel.hidden=false;controls.hidden=true;reset()
  box.showModal()
  if(!detect){preparing??=prepare();preparing.catch(()=>{preparing=null})}
 }
 function shut(){stop();box.close();clips.forEach(v=>v.pause());reset()}
 function dismiss(){if(inPage&&history.state?.kernCamera)history.back();else{history.replaceState(null,'','#camera');shut();$('#camera').scrollIntoView()}}
 box.oncancel=e=>{e.preventDefault();dismiss()}
 box.querySelector('.close').onclick=dismiss
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href="#scan"]')
  if(!link||e.metaKey||e.ctrlKey)return
  e.preventDefault();inPage=true;history.pushState({kernCamera:true},'','#scan');open()
 },true)
 window.addEventListener('hashchange',()=>{if(location.hash==='#scan')open();else if(box.open)shut()})
 window.addEventListener('pagehide',()=>{if(box.open)shut()})
 window.addEventListener('pageshow',()=>{if(location.hash==='#scan')open()})
 window.addEventListener('resize',manualSize)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&running){keepAwake();lens.play().catch(()=>{})}})
 if(location.hash==='#scan')open()
}
