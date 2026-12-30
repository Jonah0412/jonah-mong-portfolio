// Self-contained so we can run on the tablet in a worker or on the main thread.
// Reference coordinates are relative to the centre, in units of one print height.
export function makeTracker(images){
 let seed=39270
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)>>>0)/4294967296
 function offset(){
  const r=13*Math.sqrt(rand()),a=rand()*6.283
  return [Math.cos(a)*r,Math.sin(a)*r]
 }
 const pairs=Array.from({length:256},offset)
 function scale({data,w,h},height){
  let width=Math.round(w*height/h),a=new Uint8Array(width*height)
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const u=x*w/width,v=y*h/height,j=Math.floor(u),k=Math.floor(v),p=j+k*w
   const dx=u-j,dy=v-k
   a[y*width+x]=j===w-1||k===h-1?data[p]:(data[p]*(1-dx)+data[p+1]*dx)*(1-dy)+(data[p+w]*(1-dx)+data[p+w+1]*dx)*dy
  }
  return {w:width,h:height,data:a}
 }
 function features({data,w,h},limit){
  const g=new Uint8Array(data.length),sm=new Uint8Array(data.length)
  for(let i=w;i<data.length-w;i++)g[i]=(data[i-1]+data[i+1]+data[i-w]+data[i+w]+4*data[i])>>3
  for(let i=2*w;i<data.length-2*w;i++)sm[i]=(g[i-2]+g[i+2]+g[i-2*w]+g[i+2*w]+g[i-w-1]+g[i-w+1]+g[i+w-1]+g[i+w+1])>>3
  const list=[],taken=new Uint8Array(data.length)
  // Minimum eigenvalue of a local gradient tensor favours corners over long edges.
  for(let y=15;y<h-15;y+=2)for(let x=15;x<w-15;x+=2){
   const i=x+y*w
   if(Math.abs(g[i-3]-g[i+3])+Math.abs(g[i-3*w]-g[i+3*w])+Math.abs(g[i-2*w-2]-g[i+2*w+2])<28)continue
   let a=0,b=0,c=0
   for(let v=-2;v<=2;v+=2)for(let u=-2;u<=2;u+=2){
    const j=i+v*w+u,dx=g[j+1]-g[j-1],dy=g[j+w]-g[j-w]
    a+=dx*dx;b+=dx*dy;c+=dy*dy
   }
   const score=(a*c-b*b)/(a+c+1)
   if(score>500)list.push({x,y,i,score})
  }
  list.sort((a,b)=>b.score-a.score)
  let pts=[]
  for(const p of list){
   const i=p.i
   if(taken[i])continue
   for(let v=-5;v<=5;v++)taken.fill(1,i+v*w-5,i+v*w+6)
   let mx=0,my=0
   for(let y=-10;y<=10;y+=2)for(let x=-10;x<=10;x+=2)if(x*x+y*y<=100){
    const val=sm[i+x+y*w]
    mx+=val*x;my+=val*y
   }
   const theta=Math.atan2(my,mx),c=Math.cos(theta),s=Math.sin(theta)
   const sample=j=>{
    const q=pairs[j]
    return sm[i+Math.round(q[0]*c-q[1]*s)+Math.round(q[0]*s+q[1]*c)*w]
   }
   const bits=new Int32Array(4)
   for(let j=0;j<128;j++)if(sample(j*2)>sample(j*2+1))bits[j>>5]|=1<<(j&31)
   pts.push({x:p.x,y:p.y,bits})
   if(pts.length===limit)break
  }
  return pts
 }
 const bank=[]
 images.forEach((im,id)=>{
  for(const size of (im.alpha ? [94,127,168,218,283,367] : [144,185,234,293,362,452,556])){
   const r=scale(im,size)
   for(const p of features(r,im.alpha ? 65 : 118)){
    const x=(p.x-r.w/2)/size,y=(p.y-r.h/2)/size
    if(im.alpha&&!im.alpha[Math.floor((y+.5)*im.h)*im.w+Math.floor((x+.5)*im.w)])continue
    bank.push({id,x,y,bits:p.bits})
   }
  }
 })
 const packed=new Int32Array(bank.length*4)
 bank.forEach((p,i)=>packed.set(p.bits,4*i))
 function ones(x){
  x-=(x>>>1)&0x55555555
  x=(x&0x33333333)+((x>>>2)&0x33333333)
  return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24
 }
 // Eight disjoint 10-bit keys shortlist descriptors before the full comparison.
 const bins=Array.from({length:8192},()=>[])
 function key(bits,k){return (k<<10)|((bits[k>>1]>>>(k%2*14))&1023)}
 bank.forEach((p,i)=>{for(let k=0;k<8;k++)bins[key(p.bits,k)].push(i)})
 const seen=new Uint32Array(bank.length)
 let serial=0
 function match(p){
  let low=33,next=44,index=-1
  const b=p.bits
  serial++
  for(let k=0;k<8;k++)for(const i of bins[key(b,k)]){
   if(seen[i]===serial)continue
   seen[i]=serial
   const j=i*4
   const d=ones(b[0]^packed[j])+ones(b[1]^packed[j+1])+ones(b[2]^packed[j+2])+ones(b[3]^packed[j+3])
   if(d<low){next=low;low=d;index=i}
   else if(d<next)next=d
  }
  if(index<0||low>next*.96&&low>19)return null
  return {...bank[index],u:p.x,v:p.y,quality:low}
 }
 function solve(points){
  if(points.length<3)return null
  points.sort((a,b)=>a.quality-b.quality)
  let best=[],winner=null
  for(let i=0;i<Math.min(28,points.length);i++)for(let j=i+1;j<Math.min(40,points.length);j++){
   const p=points[i],q=points[j],dx=q.x-p.x,dy=q.y-p.y,len=dx*dx+dy*dy
   if(len<.009)continue
   const du=q.u-p.u,dv=q.v-p.v
   const a=(du*dx+dv*dy)/len,b=(dv*dx-du*dy)/len
   const x=p.u-a*p.x+b*p.y,y=p.v-b*p.x-a*p.y,h=Math.hypot(a,b)
   if(h<73||h>660)continue
   const tol=Math.max(6,h*.043)**2
   const group=points.filter(m=>(x+a*m.x-b*m.y-m.u)**2+(y+b*m.x+a*m.y-m.v)**2<tol)
   if(group.length>best.length){best=group;winner={x,y,h,a:Math.atan2(b,a)}}
  }
  if(best.length<(points[0].id<2?6:3))return null
  // Refit using all inliers, with a minimum spatial footprint to reject repeated motifs.
  let x=0,y=0,u=0,v=0,n=best.length
  for(const p of best){x+=p.x/n;y+=p.y/n;u+=p.u/n;v+=p.v/n}
  let ax=0,bx=0,d=0,xx=0,xy=0,yy=0,ux=0,uy=0,vx=0,vy=0
  for(const p of best){
   const dx=p.x-x,dy=p.y-y
   xx+=dx*dx;xy+=dx*dy;yy+=dy*dy
   ux+=dx*(p.u-u);uy+=dy*(p.u-u);vx+=dx*(p.v-v);vy+=dy*(p.v-v)
   d+=dx*dx+dy*dy;ax+=dx*(p.u-u)+dy*(p.v-v);bx+=dx*(p.v-v)-dy*(p.u-u)
  }
  if(d/n<.004)return null
  const a=ax/d,b=bx/d
  const id=best[0].id,det=xx*yy-xy*xy
  let affine=null
  if(n>=8&&det>.025*d*d){
   const A=(ux*yy-uy*xy)/det,B=(vx*yy-vy*xy)/det,C=(uy*xx-ux*xy)/det,D=(vy*xx-vx*xy)/det
   const offset=targets[id].cy-y
   affine=[u-A*x+C*offset,v-B*x+D*offset,A,B,C,D]
  }
  return {id,n,affine,x:u-a*x+b*y,y:v-b*x-a*y,h:Math.hypot(a,b),a:Math.atan2(b,a)}
 }
 // Match the actual animated panel, since a few matches on the QR or the
 // lettering alone cannot establish where the top of a tilted print is.
 const targets=images.map(({w,h,data,alpha},i)=>{
  const width=i<2 ? .54:w/h,height=i<2?[.492,.517][i]:1,cy=i<2?[-.19,-.178][i]:0
  const samples=[]
  for(let j=0;j<26;j++)for(let k=0;k<24;k++){
   const x=((k+.5)/24-.5)*width,y=((j+.5)/26-.5)*height
   const u=Math.round(w/2+x*h),v=Math.round((cy+y+.5)*h)
   if(alpha&&!alpha[v*w+u])continue
   if(alpha){samples.push(x,y,data[v*w+u]);continue}
   let value=0
   for(let dy=-2;dy<=2;dy+=2)for(let dx=-2;dx<=2;dx+=2)value+=data[(v+dy)*w+u+dx]
   samples.push(x,y,value/9)
  }
  return {width,height,cy,samples:new Float32Array(samples),bounds:[]}
 })
 return (frame,previous=[],discover=true)=>{
  const {w,h,data}=frame
  function fit(id,m,prior,quick=false){
   const {width,height,samples}=targets[id]
   function score(){
    const [cx,cy,a,b,c,d]=m
    let sr=0,si=0,srr=0,sii=0,sri=0,n=0
    for(let i=0;i<samples.length;i+=quick?9:3){
     const x=samples[i],y=samples[i+1]
     const u=cx+a*x+c*y,v=cy+b*x+d*y
     if(u<1||v<1||u>=w-2||v>=h-2)continue
     const k=(u|0)+w*(v|0),rx=u-(u|0),ry=v-(v|0)
     const t=samples[i+2],z=(data[k]*(1-rx)+rx*data[k+1])*(1-ry)+(data[k+w]*(1-rx)+rx*data[k+w+1])*ry
     n++;sr+=t;si+=z;srr+=t*t;sii+=z*z;sri+=t*z
    }
    if(n<(quick?18:60)||n<.87*samples.length/(quick?9:3)||sii-si*si/n<80*n)return -1
    return (sri-sr*si/n)/Math.sqrt(Math.max(1,(srr-sr*sr/n)*(sii-si*si/n)))
   }
   let best=score()
   if(quick)return best
   if(best<(prior ? .38:(id<2 ? .23:.29)))return null
   const size=Math.hypot(m[2],m[3])
   for(const step of [.032,.016,.008,.004,.002]){
    for(let j=0;j<6;j++){
     const orig=m[j],delta=size*step*(j<2?1:2.2)
     m[j]=orig+delta
     const hi=score()
     m[j]=orig-delta
     const lo=score()
     m[j]=orig+(hi>best&&hi>lo?delta:lo>best?-delta:0)
     best=Math.max(best,hi,lo)
    }
   }
   const [cx,cy,a,b,c,d]=m,sx=Math.hypot(a,b),sy=Math.hypot(c,d)
   if(best<(prior ? .73:(id<2 ? .59:.66))||sx/sy<.68||sx/sy>1.48||a*d-b*c<.86*sx*sy||sx<76||sy<76)return null
   return {id,m,width,height,confidence:best}
  }
  const matches=[]
  for(const old of previous){
   const tracked=fit(old.id,old.m.slice(),true)
   if(tracked)matches.push({...tracked,n:old.n})
  }
  if(matches.length&&!discover)return matches
  const groups=images.map(()=>[])
  for(const p of features(frame,320)){const m=match(p);if(m)groups[m.id].push(m)}
  for(const hit of groups.map(solve).filter(Boolean).sort((a,b)=>b.n-a.n)){
   if(matches.some(m=>m.id===hit.id))continue
   const a=hit.h*Math.cos(hit.a),b=hit.h*Math.sin(hit.a),dy=targets[hit.id].cy
   const panel=(hit.affine&&fit(hit.id,hit.affine,false))||fit(hit.id,[hit.x-b*dy,hit.y+a*dy,a,b,-b,a],false)
   if(panel&&(hit.n>=5||panel.confidence>.79))matches.push({...panel,n:hit.n})
  }
  // Small icons (e.g. the egg and bowl) often have too few corners.
  // Locate a single isolated silhouette on plain paper or a table. Check
  // its interior against the same reference pixels before displaying it.
  function isolated(){
   const border=[]
   for(let x=0;x<w;x+=8)border.push(data[x+4*w],data[x+(h-5)*w])
   for(let y=0;y<h;y+=8)border.push(data[y*w+4],data[y*w+w-5])
   border.sort((a,b)=>a-b)
   const base=border[border.length>>1]
   if(border[border.length*3>>2]-border[border.length>>2]>38)return null
   const cols=new Uint16Array(w),rows=new Uint16Array(h)
   for(let y=2;y<h-2;y+=2)for(let x=2;x<w-2;x+=2){
    if(Math.abs(data[y*w+x]-base)>28){cols[x]++;rows[y]++}
   }
   function span(hist){
    let l=0,r=hist.length-1
    while(l<r&&hist[l]<4)l++
    while(l<r&&hist[r]<4)r--
    return [l,r]
   }
   const [l,r]=span(cols),[t,b]=span(rows),dw=r-l,dh=b-t
   if(Math.max(dw,dh)<53||dw>w*.96||dh>h*.96||Math.min(dw,dh)<25)return null
   const cand=[]
   for(let id=2;id<targets.length;id++){
    if(!images[id].alpha)continue
    if(images[id].w>80&&groups[id].length<2)continue
    const pts=targets[id].samples
    for(let a=0;a<36;a++){
     const c=Math.cos(a*Math.PI/18),s=Math.sin(a*Math.PI/18)
     const key=a+(base>176?36:0)
     const sizes=targets[id].bounds
     if(!sizes[key]){
      let minX=1,minY=1,maxX=-1,maxY=-1
      for(let j=0;j<pts.length;j+=6){
       if(base>176&&pts[j+2]>221)continue
       const x=pts[j]*c-pts[j+1]*s,y=pts[j]*s+pts[j+1]*c
       minX=Math.min(x,minX);maxX=Math.max(x,maxX)
       minY=Math.min(y,minY);maxY=Math.max(y,maxY)
      }
      sizes[key]=[minX,minY,maxX,maxY]
     }
     const [minX,minY,maxX,maxY]=sizes[key]
     const sx=dw/(maxX-minX+.035),sy=dh/(maxY-minY+.035)
     if(sx<sy*.77||sy<sx*.77)continue
     const size=(sx+sy)*.5
     const cx=(l+r-size*(maxX+minX))*.5,cy=(t+b-size*(maxY+minY))*.5
     const m=[cx,cy,c*size,s*size,-s*size,c*size]
     const rough=fit(id,m,false,true)
     if(rough>.42)cand.push({id,m,rough})
    }
   }
   let best=null
   for(const item of cand.sort((a,b)=>b.rough-a.rough).slice(0,5)){
    const hit=fit(item.id,item.m,false)
    if(hit&&hit.confidence>.76&&(!best||hit.confidence>best.confidence))best=hit
   }
   return best&&{...best,n:0}
  }
  if(matches.length)return matches.filter(hit=>hit.id<5||!matches.some(sheet=>sheet.id===images[hit.id].sheet))
  const single=isolated()
  return single?[single]:[]
 }
}
