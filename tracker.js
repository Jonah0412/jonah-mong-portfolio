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
  for(let i=0;i<a.length;i++)a[i]=data[Math.floor((i%width)*w/width)+w*Math.floor(Math.floor(i/width)*h/height)]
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
  for(const size of [144,185,234,293,362,452,556]){
   const r=scale(im,size)
   for(const p of features(r,118))bank.push({id,x:(p.x-r.w/2)/size,y:(p.y-r.h/2)/size,bits:p.bits})
  }
 })
 const packed=new Int32Array(bank.length*4)
 bank.forEach((p,i)=>packed.set(p.bits,4*i))
 function ones(x){
  x-=(x>>>1)&0x55555555
  x=(x&0x33333333)+((x>>>2)&0x33333333)
  return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24
 }
 function match(p){
  let low=36,next=46,index=-1
  const b=p.bits
  for(let j=0;j<packed.length;j+=4){
   let d=ones(b[0]^packed[j])+ones(b[1]^packed[j+1])+ones(b[2]^packed[j+2])+ones(b[3]^packed[j+3])
   if(d<low){next=low;low=d;index=j>>2}
   else if(d<next)next=d
  }
  if(index<0||low>next*.91&&low>14)return null
  return {...bank[index],u:p.x,v:p.y,quality:low}
 }
 function solve(points){
  if(points.length<4)return null
  points.sort((a,b)=>a.quality-b.quality)
  let best=[],winner=null
  for(let i=0;i<Math.min(28,points.length);i++)for(let j=i+1;j<Math.min(40,points.length);j++){
   const p=points[i],q=points[j],dx=q.x-p.x,dy=q.y-p.y,len=dx*dx+dy*dy
   if(len<.017)continue
   const du=q.u-p.u,dv=q.v-p.v
   const a=(du*dx+dv*dy)/len,b=(dv*dx-du*dy)/len
   const x=p.u-a*p.x+b*p.y,y=p.v-b*p.x-a*p.y,h=Math.hypot(a,b)
   if(h<104||h>660)continue
   const tol=Math.max(6,h*.043)**2
   const group=points.filter(m=>(x+a*m.x-b*m.y-m.u)**2+(y+b*m.x+a*m.y-m.v)**2<tol)
   if(group.length>best.length){best=group;winner={x,y,h,a:Math.atan2(b,a)}}
  }
  if(best.length<5)return null
  // Refit using all inliers, with a minimum spatial footprint to reject repeated motifs.
  let x=0,y=0,u=0,v=0,n=best.length
  for(const p of best){x+=p.x/n;y+=p.y/n;u+=p.u/n;v+=p.v/n}
  let ax=0,bx=0,d=0
  for(const p of best){
   const dx=p.x-x,dy=p.y-y
   d+=dx*dx+dy*dy;ax+=dx*(p.u-u)+dy*(p.v-v);bx+=dx*(p.v-v)-dy*(p.u-u)
  }
  if(d/n<.007)return null
  const a=ax/d,b=bx/d
  return {id:best[0].id,n,x:u-a*x+b*y,y:v-b*x-a*y,h:Math.hypot(a,b),a:Math.atan2(b,a)}
 }
 return frame=>{
  const groups=images.map(()=>[])
  for(const p of features(frame,265)){const m=match(p);if(m)groups[m.id].push(m)}
  return groups.map(solve).filter(Boolean).sort((a,b)=>b.n-a.n)[0]||null
 }
}
