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
  let ax=0,bx=0,d=0,xx=0,xy=0,yy=0,ux=0,uy=0,vx=0,vy=0
  for(const p of best){
   const dx=p.x-x,dy=p.y-y
   xx+=dx*dx;xy+=dx*dy;yy+=dy*dy
   ux+=dx*(p.u-u);uy+=dy*(p.u-u);vx+=dx*(p.v-v);vy+=dy*(p.v-v)
   d+=dx*dx+dy*dy;ax+=dx*(p.u-u)+dy*(p.v-v);bx+=dx*(p.v-v)-dy*(p.u-u)
  }
  if(d/n<.007)return null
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
 const targets=images.map(({w,h,data},i)=>{
  const width=i<2 ? .54:w/h,height=[.492,.517,1,1,1][i],cy=[-.19,-.178,0,0,0][i]
  const samples=[]
  for(let j=0;j<26;j++)for(let k=0;k<24;k++){
   const x=((k+.5)/24-.5)*width,y=((j+.5)/26-.5)*height
   const u=Math.round(w/2+x*h),v=Math.round((cy+y+.5)*h)
   let value=0
   for(let dy=-2;dy<=2;dy+=2)for(let dx=-2;dx<=2;dx+=2)value+=data[(v+dy)*w+u+dx]
   samples.push(x,y,value/9)
  }
  return {width,height,cy,samples:new Float32Array(samples)}
 })
 return (frame,previous=null)=>{
  const {w,h,data}=frame
  function fit(id,m,prior){
   const {width,height,samples}=targets[id]
   function score(){
    const [cx,cy,a,b,c,d]=m
    let sr=0,si=0,srr=0,sii=0,sri=0,n=0
    for(let i=0;i<samples.length;i+=3){
     const x=samples[i],y=samples[i+1]
     const u=cx+a*x+c*y,v=cy+b*x+d*y
     if(u<1||v<1||u>=w-2||v>=h-2)continue
     const k=(u|0)+w*(v|0),rx=u-(u|0),ry=v-(v|0)
     const t=samples[i+2],z=(data[k]*(1-rx)+rx*data[k+1])*(1-ry)+(data[k+w]*(1-rx)+rx*data[k+w+1])*ry
     n++;sr+=t;si+=z;srr+=t*t;sii+=z*z;sri+=t*z
    }
    if(n<.87*samples.length/3||sii-si*si/n<80*n)return -1
    return (sri-sr*si/n)/Math.sqrt(Math.max(1,(srr-sr*sr/n)*(sii-si*si/n)))
   }
   let best=score()
   if(best<(prior ? .38:(id<2 ? .23:.09)))return null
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
   if(best<(prior ? .73:(id<2 ? .59:.39))||sx/sy<.68||sx/sy>1.48||a*d-b*c<.86*sx*sy||sx<94||sy<94)return null
   return {id,m,width,height,confidence:best}
  }
  if(previous?.m){
   const tracked=fit(previous.id,previous.m.slice(),true)
   if(tracked)return {...tracked,n:previous.n,x:tracked.m[0],y:tracked.m[1],h:Math.hypot(tracked.m[2],tracked.m[3]),a:Math.atan2(tracked.m[3],tracked.m[2])}
  }
  const groups=images.map(()=>[])
  for(const p of features(frame,265)){const m=match(p);if(m)groups[m.id].push(m)}
  for(const hit of groups.map(solve).filter(Boolean).sort((a,b)=>b.n-a.n)){
   const a=hit.h*Math.cos(hit.a),b=hit.h*Math.sin(hit.a),dy=targets[hit.id].cy
   const panel=(hit.affine&&fit(hit.id,hit.affine,false))||fit(hit.id,[hit.x-b*dy,hit.y+a*dy,a,b,-b,a],false)
   if(panel)return {...hit,...panel}
  }
  return null
 }
}
