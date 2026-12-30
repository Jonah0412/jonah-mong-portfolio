// Postcards first, then whole sheets, then the independent die-cuts.
import {stickers} from './stickers.js'
export function expandMatches(matches,refs){
 const pieces=new Map()
 const sheets=matches.filter(m=>m.id>=2&&m.id<5)
 for(const hit of sheets){
  const [x,y,a,b,c,d]=hit.m,{w,h}=refs[hit.id]
  stickers.forEach(([sheet,,,left,top,side],id)=>{
   if(sheet!==hit.id)return
   const u=(left+side/2-w/2)/h,v=(top+side/2-h/2)/h,k=side/h
   pieces.set(id,{id,width:1,height:1,m:[x+a*u+c*v,y+b*u+d*v,a*k,b*k,c*k,d*k]})
  })
 }
 for(const hit of matches){
  if(hit.id>=5&&!pieces.has(hit.id-5))pieces.set(hit.id-5,{...hit,id:hit.id-5})
 }
 return [...pieces.values()]
}
