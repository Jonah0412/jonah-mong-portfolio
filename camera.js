import {makeTracker} from './tracker.js'
import {cutStickers} from './stickers.js'
const scanHint='Fill the square with one sticker or postcard'
const titles=['Wave hello','Squeeze','Mamak After Midnight','Wrong Stop','Main Sama-Sama']
const labels=['Front','Back','Mamak','Train','Games']
const hints=['Wave back','Squish','Serve supper','Catch the train','Play a round']
export function setupCamera(){
 const $=s=>document.querySelector(s),box=$('#scanner'),stage=$('#cam-stage'),lens=$('#lens'),act=$('#act'),surface=$('#surface'),status=$('#cam-status'),start=$('#startcam'),auto=$('#auto'),flip=$('#switchcam'),panel=$('.permission'),controls=$('.cam-controls')
 const print=i=>window.offlineArt?.['./prints/'+i+'.jpg']||'./prints/'+i+'.jpg'
 const movie=i=>window.offlineArt?.['./prints/'+i+'.mp4']||'./prints/'+i+'.mp4'
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 $('.fan').innerHTML=[2,4,3,1,0].map(i=>'<img loading="lazy" src="'+print(i)+'" alt="">').join('')
 let running=false,stream,request=0,cam='environment',detect=null,preparing,clock,last=0,selected=-1,locked=false,pose,miss=0,inPage=false,clips=[],wake
 let pieces=[],piece=-1
 const choices=titles.map((title,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<img src="'+print(i)+'" alt=""><span>'+labels[i]+'</span>'
  b.setAttribute('aria-label',title);b.onclick=()=>preview(i)
  $('#prints').append(b)
  return b
 })
 // Present the exact frame we measured. A separate live feed can advance
 // several frames while a moving postcard is being matched.
 const frame=document.createElement('canvas')
 frame.id='camera-frame';frame.hidden=true;frame.setAttribute('aria-hidden','true')
 lens.after(frame)
 const view=frame.getContext('2d',{alpha:false})
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
 function capture(source,w,h,keepColor=false){
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.drawImage(source,0,0,w,h)
  const px=ctx.getImageData(0,0,w,h).data,data=new Uint8Array(w*h)
  for(let i=0;i<data.length;i++)data[i]=(px[4*i]*77+px[4*i+1]*150+px[4*i+2]*29)>>8
  return {data,w,h,rgba:keepColor?px:null}
 }
 const proof=$('#proof'),piecesList=$('.pieces42')
 if(proof){
  proof.querySelector('button').onclick=()=>proof.close()
  function inspect(src,title){
   const img=new Image(),cap=document.createElement('figcaption')
   img.src=src;img.alt=title;cap.textContent=title
   proof.querySelector('figure').replaceChildren(img,cap);if(!proof.open)proof.showModal()
  }
  let crops
  titles.forEach((title,i)=>{
   const b=document.createElement('button')
   b.innerHTML=`<img src="${print(i)}" alt="">${i<2?'Postcard '+['front','back'][i]:title}`
   $('.prints42').append(b)
   b.onclick=async()=>{
    inspect(print(i),title)
    piecesList.replaceChildren()
    if(i<2)return
    try{
     crops??=Promise.all(titles.map(async(_,j)=>{
      const im=new Image();im.src=print(j);await im.decode()
      return capture(im,im.naturalWidth,im.naturalHeight,true)
     })).then(cutStickers)
     const list=(await crops).filter(p=>p.sheet===i)
     const row=document.createElement('div');row.className='pieces42'
     for(const part of list){
      const c=document.createElement('canvas');c.width=c.height=part.w
      c.getContext('2d').putImageData(new ImageData(part.rgba,part.w,part.h),0,0)
      const src=c.toDataURL(),item=document.createElement('button')
      item.innerHTML=`<img src="${src}" alt="">${part.name}`
      item.onclick=()=>{inspect(src,part.name);proof.querySelector('figure').append(row)}
      row.append(item)
     }
     proof.querySelector('figure').append(row)
     for(const child of row.children){
      const clone=child.cloneNode(true);clone.onclick=child.onclick;piecesList.append(clone)
     }
    }catch{crops=null}
   }
  })
 }
 async function prepare(){
  const refs=await Promise.all(titles.map(async(_,i)=>{
   const im=new Image();im.src=print(i);await im.decode()
   return capture(im,im.naturalWidth,im.naturalHeight,true)
  }))
  pieces=cutStickers(refs)
  detect=makeTracker([...refs.slice(0,2),...pieces])
 }
 function clip(i){
  if(clips[i])return clips[i]
  const el=document.createElement('video')
  el.muted=true;el.defaultMuted=true;el.playsInline=true;el.loop=true;el.preload='auto'
  el.setAttribute('playsinline','');el.setAttribute('muted','')
  el.src=movie(i);el.poster=print(i)
  el.onplaying=()=>{if(selected!==i||piece>=0||!box.open)el.pause()}
  el.onerror=()=>{if(selected===i&&piece<0)status.textContent='Clip unavailable · Tap to retry'}
  clips[i]=el
  return el
 }
 function play(i){
  const el=clip(i)
  el.play().catch(()=>{if(selected===i&&piece<0&&!el.error&&box.open)status.textContent='Tap the picture to play'})
 }
 // Lift the actual printed pixels so the small designs keep the detail of
 // the camera feed. The reference alpha removes the table around the print.
 function lift(item,hit,w,h){
  const mask=document.createElement('canvas')
  mask.width=item.w;mask.height=item.h
  mask.getContext('2d').putImageData(new ImageData(item.rgba,item.w,item.h),0,0)
  const [x,y,a,b,c,d]=hit.m,det=a*d-b*c
  if(det<1)return mask
  const art=document.createElement('canvas')
  const size=art.width=art.height=Math.min(600,Math.round(Math.hypot(a,b)*frame.width/w))
  const ctx=art.getContext('2d'),u=size/det
  ctx.setTransform(d*u*w/frame.width,-b*u*w/frame.width,-c*u*h/frame.height,a*u*h/frame.height,
   size/2-u*(d*x-c*y),size/2-u*(a*y-b*x))
  ctx.drawImage(frame,0,0)
  ctx.setTransform(1,0,0,1,0,0)
  ctx.globalCompositeOperation='destination-in'
  ctx.drawImage(mask,0,0,size,size)
  return art
 }
 function display(i,id=-1,hit,w,h){
  if(i===selected&&id===piece)return
  if(selected>=0&&piece<0)clips[selected]?.pause()
  piece=id
  delete act.dataset.motion
  surface.classList.remove('lit');surface.replaceChildren()
  surface.getAnimations().forEach(a=>a.cancel())
  $('#surprise').replaceChildren()
  selected=i
  choices.forEach((e,j)=>e.setAttribute('aria-pressed',String(i===j)))
  act.hidden=i<0;box.classList.toggle('found',i>=0)
  if(i<0){status.textContent=scanHint;return}
  act.setAttribute('aria-label',hints[i]);act.dataset.art=i
  if(piece>=0){
   const item=pieces[piece]
   surface.append(lift(item,hit,w,h))
   act.dataset.motion=item.motion
   act.setAttribute('aria-label','Play '+item.name)
   status.textContent=item.name+' · Tap to play'
   return
  }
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
  const area=stage.getBoundingClientRect()
  const top=$('.cam-top').getBoundingClientRect().bottom-area.top+8
  const bottom=$('.cam-label').getBoundingClientRect().top-area.top-10
  const h=Math.max(1,Math.min((bottom-top)*.98,area.width*.87/ratio))
  position(area.width*.5,(top+bottom)/2,h*ratio,h,0)
 }
 function preview(i){
  locked=true;frame.hidden=true;box.classList.add('manual');flip.hidden=true
  controls.hidden=false;panel.hidden=true;auto.textContent=running?'Scan':'Camera'
  display(i);manualSize();play(i)
 }
 function reset(){
  locked=false;pose=null;miss=0
  display(-1);box.classList.remove('manual')
  flip.hidden=!running;auto.textContent='Rescan'
  status.textContent=scanHint
 }
 function track(){
  if(!running)return
  if(lens.requestVideoFrameCallback)clock=lens.requestVideoFrameCallback(track)
  else clock=setTimeout(track,34)
  if(document.hidden||locked||!detect||lens.readyState<2||!lens.videoWidth)return
  const vw=lens.videoWidth,vh=lens.videoHeight,r=510/Math.max(vw,vh)
  const w=Math.round(vw*r),h=Math.round(vh*r)
  const factor=Math.min(1,1280/Math.max(vw,vh))
  const fw=Math.round(vw*factor),fh=Math.round(vh*factor)
  if(frame.width!==fw||frame.height!==fh){frame.width=fw;frame.height=fh;pose=null}
  view.drawImage(lens,0,0,fw,fh)
  frame.hidden=false
  const hit=detect(capture(frame,w,h),pose)
  const sw=stage.clientWidth,sh=stage.clientHeight,f=Math.max(sw/w,sh/h)
  if(!hit||!inFrame(hit,sw/f,sh/f,w,h)){
   // Never leave artwork floating on a frame where it was not verified.
   act.hidden=true;pose=null
   if(++miss>=3)display(-1)
   return
  }
  miss=0;pose=hit
  if(hit.id<2)display(hit.id)
  else display(pieces[hit.id-2].sheet,hit.id-2,hit,w,h)
  act.hidden=false
  const [cx,cy,a,b,c,d]=hit.m
  const px=sw/2+f*(cx-w/2-(a*hit.width+c*hit.height)/2)
  const py=sh/2+f*(cy-h/2-(b*hit.width+d*hit.height)/2)
  const scale=f/600
  act.style.width=600*hit.width+'px';act.style.height=600*hit.height+'px'
  act.style.transform='matrix('+[a*scale,b*scale,c*scale,d*scale,px,py].join(',')+')'
 }
 function inFrame(hit,sw,sh,w,h){
  const [x,y,a,b,c,d]=hit.m
  const width=Math.abs(a)*hit.width+Math.abs(c)*hit.height
  const height=Math.abs(b)*hit.width+Math.abs(d)*hit.height
  // The camera is cropped to cover the screen. Allow a small amount of
  // bleed for the corners of individual stickers in landscape mode.
  const edge=hit.id<2 ? .41:.358
  return Math.abs(x-w/2)+width*edge<sw/2&&Math.abs(y-h/2)+height*edge<sh/2
 }
 function stop(){
  ++request;running=false;frame.hidden=true
  if(lens.cancelVideoFrameCallback)lens.cancelVideoFrameCallback(clock)
  else clearTimeout(clock)
  view.clearRect(0,0,frame.width,frame.height)
  stream?.getTracks().forEach(t=>t.stop());stream=null;lens.srcObject=null
  wake?.release().catch(()=>{});wake=null
 }
 async function keepAwake(){
  try{const token=await navigator.wakeLock.request('screen');if(!box.open||!running)token.release();else wake=token}catch{}
 }
 async function begin(){
  stop();reset();panel.hidden=false;controls.hidden=true;start.disabled=true;start.textContent='Opening…'
  const id=request
  panel.querySelector('p').textContent='Allow camera access and centre one sticker or postcard. Images stay on this device.'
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
   panel.querySelector('p').textContent=e.name==='NotAllowedError'?'Allow camera access in browser settings, or preview the collections below.':'Camera unavailable. Try Safari or Chrome on the live site, or preview the prints below.'
  }finally{start.disabled=false;start.textContent='Start camera'}
 }
 act.onclick=()=>{
  const i=selected
  if(i<0)return
  if(piece<0){
   const el=clip(i)
   if(el.error)el.load()
   if(reduced.matches){el.paused?play(i):el.pause();return}
   play(i)
  }else if(reduced.matches){
   surface.classList.toggle('lit')
   return
  }
  const shapes=[['👋','✷','✦'],['♡','♥','♡'],['✦','☕','✧'],['➜','✷','➜'],['✧','✷','✺']][i]
  const now=performance.now()
  if(last&&now-last<400)return
  last=now
  const transforms=['rotate(-6deg) translateY(-3%)','scale(.79,1.13)','translateY(-6%) rotate(4deg)','translateX(-9%) rotate(-3deg)','rotate(8deg) scale(1.08)']
  if(piece>=0){
   const motion=pieces[piece].motion
   const reaction={spin:'rotate(360deg)',flip:'perspective(900px) rotateY(360deg)',swing:'rotate(19deg)',hop:'translateY(-23%) rotate(9deg)',swirl:'rotate(-15deg) translateY(-9%)',shake:'translateX(12%) rotate(9deg)',sip:'rotate(-15deg) translateY(-8%)',pour:'rotate(20deg)',dip:'translateY(11%)',dash:'translateX(19%) rotate(7deg)'}[motion]
   const turn=motion==='spin'||motion==='flip'
   surface.animate(turn?[{transform:'none'},{transform:reaction}]:[{transform:'none'},{transform:reaction,offset:.4},{transform:'none'}],{duration:710,easing:'cubic-bezier(.2,.75,.3,1)'})
  }
  if(locked)surface.animate([{transform:'none'},{transform:transforms[i],offset:.33},{transform:'none'}],{duration:580,easing:'ease-in-out'})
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
 function resizeView(){
  if(!box.open)return
  if(locked)manualSize()
  else if(running){act.hidden=true;pose=null}
 }
 window.addEventListener('resize',resizeView)
 if(window.ResizeObserver){
  const watch=new ResizeObserver(resizeView)
  watch.observe(stage);watch.observe(controls)
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&running){keepAwake();lens.play().catch(()=>{})}})
 if(location.hash==='#scan')open()
}
