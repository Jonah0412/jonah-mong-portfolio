// Each sequence is a row of unmodified originals, in reading order.
const range=(prefix,n)=>Array.from({length:n},(_,i)=>prefix+(i+1))
const seq=range('+shell',9)
const books=Array.from({length:6},(_,i)=>['+p'+(2*i+2),'+p'+(2*i+3)])
const specs={
 reel:['#151516','#f8ed47','20 AUG 2026',['+showreel-still'],[['The cut',['@showreel-a']],['Product and screen',['@showreel-b']]]],
 photo:['#f2eee6','#222220','28 APR 2026',['@photo-b'],[['From above',['@photo-b']],['Studio portraits',['+photo-a','@photo-c']]]],
 ps:['#031339','#98ceff','19 SEP 2026',['+console'],[['Five generations',['+console']],['Colour development',['artf4030']],['Transition studies',['+654f1','+885d8'],['art395bf']]]],
 mulut:['#153c30','#ffdd91','23 SEP 2025',['+p1'],[['The jacket',['+p1']],['Six spreads',...books],['Phone theme',['art64a5b','+1e905']]]],
 type:['#151515','#aeff47','18 MAY 2025',['+type-02','+type-08'],[['Turn it up',['+type-10','+type-07','+type-08']],['Online',['+type-05','+type-02','+type-09']],['Hardware',['+type-04','+type-06'],['+type-03','+type-01']]]],
 style:['#261247','#ffd557','12 JUL 2026',['+shell2'],[['Leaving the city',seq.slice(0,1),seq.slice(1,3)],['Low battery',seq.slice(3,5),seq.slice(5,6)],['Recharge',seq.slice(6,8),seq.slice(8)],['Development boards',['art0aa6d'],['art3184f']]]],
 surreal:['#cdeaff','#193a49','16 JUL 2025',['+dream1','+dream2','+dream3'],[['Floating islands',['+dream1']],['The traveller and eclipse',['+dream2','+dream3']],['Sketch and sources',['art9c0e5'],['art9dfb8']]]],
 mwc:['#1221c4','#edfcfd','14 FEB 2025',['@mwc-a'],[['Vertical sequence',['@mwc-a'],['@mwc-b']]]]
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const image=(src,x,y,w,h,fit='meet')=>`<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid ${fit}"/>`
const label=(str,x,y,n,font='Arial',weight=700)=>`<text x="${x}" y="${y}" font-family="${font}" font-size="${n}" font-weight="${weight}" letter-spacing="${n>70?-n*.055:0}">${esc(str)}</text>`
const rect=(y,h,color)=>`<rect y="${y}" width="1400" height="${h}" fill="${color}"/>`
function svg(w,h,body,ink){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="${ink}" class="folio-cover" aria-hidden="true">${body}</svg>`
}
export function coverDesign(p,media){
 if(!specs[p.id])return ''
 const [bg,ink,date,keys]=specs[p.id],src=keys.map(media)
 const art=(...a)=>image(src[0],...a)
 let body=rect(0,1095,bg)
 switch(p.id){
 case 'reel':body+=art(665,0,735,1095,'slice')+label('SHOW',44,472,199)+label('REEL',44,659,199)+label('▶   00:30',60,992,54);break
 case 'photo':body+=art(55,215,1290,825,'slice')+label('Off the air.',50,164,157,'Georgia',400);break
 case 'ps':body+=art(0,237,1400,858,'slice')+label('The Evolution of Play',51,186,132);break
 case 'mulut':body+=art(520,78,833,940)+label('Mulut',52,480,157,'Georgia')+label('Tempayan',55,585,89,'Georgia')+label('A STORYBOOK',62,994,32);break
 case 'type':body+=label('TYPE PLAY',40,303,244)+image(src[0],45,353,640,640)+image(src[1],711,353,640,640);break
 case 'style':body+=art(0,0,1400,805,'slice')+label('Night drive',48,1015,171)+label('SHELL',1060,930,63)+label('01 — 09',1060,1004,53);break
 case 'surreal':body+=src.map((s,i)=>image(s,44+i*443,235,424,805,'slice')).join('')+label('Surreal Dreamscape',49,174,137,'Georgia',400);break
 case 'mwc':body+=label('MWC',44,291,260)+label('MOBILE WORLD',765,185,64)+label('CONGRESS',765,257,64)+art(0,350,1400,745,'slice')
 }
 if(!['style','photo','surreal'].includes(p.id))body+=label(p.kind.toUpperCase()+'   /   '+date,60,58,27)
 return svg(1400,1095,body,ink)
}
export function mountPresentation(detail,p,media,software,notes){
 const [bg,ink,date,,chapters]=specs[p.id]
 const face=['mulut','photo','surreal'].includes(p.id)?'Georgia':'Arial'
 const first=detail.querySelector('.feature')
 first.insertAdjacentHTML('afterbegin',`<div class="folio-opening" style="background:${bg};color:${ink}">${coverDesign(p,media)}<div><small>${date} &nbsp; / &nbsp; ${p.kind}</small><h3>${p.name}</h3><p>${p.role}</p><p>${software}</p><a href="#start">Explore project ↓</a></div></div>`)
 first.querySelector('.folio-opening a').onclick=e=>{e.preventDefault();first.querySelector('.folio-opening').nextElementSibling.scrollIntoView({block:'start'})}
 if(!new URLSearchParams(location.search).has('studio'))return
 const panel=document.createElement('div')
 panel.className='exports'
 panel.innerHTML='<strong>Behance layout</strong><button>Cover JPG</button><button>Full layout JPG</button><button>Editable SVG</button><output></output>'
 first.prepend(panel)
 panel.querySelectorAll('button').forEach((btn,i)=>btn.onclick=async()=>{
  const out=panel.querySelector('output')
  btn.disabled=true;out.textContent='Preparing…'
  try{
   const lookup={}
   const keys=new Set([...specs[p.id][3],...(i?chapters.flatMap(c=>c.slice(1).flat()):[])])
   await Promise.all([...keys].map(async key=>{
    const im=new Image();im.src=media(key);await im.decode()
    const c=document.createElement('canvas');c.width=Math.min(1600,im.naturalWidth);c.height=Math.round(c.width*im.naturalHeight/im.naturalWidth)
    c.getContext('2d').drawImage(im,0,0,c.width,c.height)
    lookup[key]={src:c.toDataURL('image/png'),ratio:im.height/im.width}
   }))
   let body=coverDesign(p,k=>lookup[k].src),y=1095
   const lines=(s)=>{let line=''
    for(const word of s.split(' ')){
     if((line+word).length>61){body+=label(line,70,y,37,'Arial',400);line='';y+=51}
     line+=word+' '
    }
    body+=label(line,70,y,37,'Arial',400);y+=55
   }
   if(i){
    y+=116;body+=label(p.name,65,y,88,face);y+=78;lines(p.intro);y+=25;lines(p.role+'  /  '+software)
    for(const [j,[title,...rows]] of chapters.entries()){
     y+=135;body+=label('0'+(j+1)+'    /    '+title,65,y,67,face);y+=65
     if(j===Math.min(1,chapters.length-1))lines(p.sections[0][1])
     for(const row of rows){
      const gap=p.id==='mulut'?0:p.id==='photo'?52:p.id==='type'?10:20,w=(1260-gap*(row.length-1))/row.length
      const h=Math.min(row.length===1&&p.id==='mulut'?1050:1890,Math.max(...row.map(k=>lookup[k].ratio*w)))
      y+=24
      row.forEach((k,n)=>{body+=image(lookup[k].src,70+n*(w+gap),y,w,h)})
      y+=h
     }
    }
    y+=127;body+=label(notes[0],65,y,67,face);y+=76;lines(notes[1]);y+=105
    body+=label('JONAH MONG     /     '+date+'     /     STUDENT PROJECT',70,y,32);y+=70
   }
   const blob=new Blob([svg(1400,y,rect(0,y,bg)+body,ink)],{type:'image/svg+xml'})
   let file=blob
   if(i!==2){
    const im=new Image();im.src=URL.createObjectURL(blob);await im.decode()
    const c=document.createElement('canvas');c.width=1400;c.height=y;c.getContext('2d').drawImage(im,0,0);URL.revokeObjectURL(im.src)
    file=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.95))
   }
   const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=p.id+['-cover.jpg','-layout.jpg','-template.svg'][i];a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),60000);out.textContent='Ready'
  }catch{out.textContent='Export failed. Try a desktop browser.'}finally{btn.disabled=false}
 })
}
