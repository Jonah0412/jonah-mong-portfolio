import {WebGLRenderer, Scene, Group, Mesh, PerspectiveCamera, SphereGeometry,
  ShaderMaterial, Vector3, BufferGeometry, Float32BufferAttribute, TorusGeometry} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// Studio lights in view space, with a wrapped checker pattern in object space.
// The two elliptical occlusion lobes under the eyes stay attached during spins.
const vertexShader = `
varying vec3 P,N,V;
void main(){
 P=position;
 V=-(modelViewMatrix*vec4(position,1.)).xyz;
 N=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const fragmentShader=`
varying vec3 P,N,V;
uniform vec3 tint;
uniform float kind;
uniform float blink;
void main(){
 vec3 n=normalize(N);
 vec3 v=normalize(V);
 vec3 light=normalize(vec3(-.66,.85,.64));
 float key=dot(n,light);
 float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
 float softLight=pow(max(dot(n,normalize(light+v)),0.),15.);
 vec3 base=tint;
 float ao=1.;
 if(kind==1.) {
   vec3 q=abs(P);
   vec2 width=max(fwidth(q.xy)*.65,vec2(.0006));
   vec2 c=smoothstep(.505-width,.505+width,q.xy);
   float side=1.-smoothstep(.39,.41,abs(P.z));
   float pattern=abs(c.x-c.y);
   pattern=mix(pattern,1.-pattern,side);
   base=mix(vec3(.137,.15,.234),vec3(1.,.923,.838),pattern);
   vec2 dist=vec2(abs(P.x-.065)-.426,P.y+.10)/vec2(.458,.562*blink+.052);
   float shade=1.-smoothstep(.75,1.48,length(dist));
   ao-=.43*shade*smoothstep(.65,.89,P.z);
   float seam=min(abs(q.x-.505),abs(q.y-.505));
   ao-=.12*exp(-seam*90.);
   ao-=.075*exp(-abs(q.z-.40)*65.);
   ao-=.14*smoothstep(.5,1.55,-P.y);
   ao-=.065*smoothstep(.3,1.55,P.x);
   ao-=.09*(1.-smoothstep(.0,.4,length(vec2(q.x-1.47,P.y))));
 } else if(kind==2.) {
   ao-=.25*(1.-smoothstep(-1.,-.3,P.z));
 } else if(kind==3.){
   ao-=.21*smoothstep(.5,1.,P.y);
 }
 vec3 lit=base*(.67+.38*key+.09*n.y)+vec3(.085,.082,.104)*softLight;
 // A broad lavender bounce from the floor and two softboxes around the silhouette.
 lit+=vec3(.10,.09,.18)*smoothstep(.15,.95,-n.y);
 lit+=vec3(.17,.16,.28)*pow(max(0.,dot(n,normalize(vec3(.94,.42,.04)))),8.);
 if(kind==1.)lit+=vec3(.055,.048,.046)*smoothstep(.32,1.58,P.y);
 if(kind==3.)lit*=1.-.32*(1.-smoothstep(-1.11,-1.045,P.y));
 lit+=vec3(.12,.125,.21)*rim*(.35+.65*max(0.,n.x));
 lit+=vec3(.13,.11,.075)*pow(max(0.,dot(n,normalize(vec3(-.3,1.,-.25)))),6.);
 lit+=vec3(.08,.058,.16)*pow(max(0.,dot(n,normalize(vec3(.67,-.6,-.2)))),4.);
 if(kind==4.){
   float spec=max(0.,dot(n,normalize(vec3(-.23,.30,1.))));
   lit=base+vec3(.20,.18,.17)*softLight+vec3(.145)*pow(spec,24.)+vec3(.63)*pow(spec,190.);
 }
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
 gl_FragColor=vec4(lit*ao+(grain-.5)*.014,1.);
}`

// Sculpt the glove and boot as smooth cross sections. The positive Z axis is forward.
function loft(rings){
 const vertices=[],faces=[],sides=36
 for(let k=0;k<rings.length;k++){
  const [y,rx,rz,x,z]=rings[k]
  for(let i=0;i<sides;i++){
   const a=i*Math.PI*2/sides
   vertices.push(x+rx*Math.cos(a),y,z+rz*Math.sin(a))
   if(k){
    const l=(k-1)*sides+i,r=(k-1)*sides+(i+1)%sides
    faces.push(l,l+sides,r,r,l+sides,r+sides)
   }
  }
 }
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(vertices,3))
 geo.setIndex(faces);geo.computeVertexNormals()
 return geo
}

export function mountKern(button,home,motion,role=''){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const options={alpha:true,antialias:true,powerPreference:'low-power'}
 const context=canvas.getContext('webgl2',options)
 if(!context)return false
 const renderer=new WebGLRenderer({canvas,context,...options})
 const scene=new Scene(),camera=new PerspectiveCamera(40,1,.1,60)
 camera.position.z=11.45
 const group=(parent,x=0,y=0,z=0)=>{const obj=new Group();obj.position.set(x,y,z);parent.add(obj);return obj}
 const mesh=(parent,g,m,x=0,y=0,z=0)=>{
  const obj=new Mesh(g,m);parent.add(obj);obj.position.set(x,y,z);return obj
 }
 const blink={value:1}
 const paint=(rgb,kind=0)=>new ShaderMaterial({vertexShader,fragmentShader,uniforms:{
   kind:{value:kind},tint:{value:new Vector3(...rgb)},blink
 }})
 const cream=paint([1,.936,.865],2),black=paint([.07,.066,.085],4),violet=paint([.695,.625,1],3)
 const checker=paint([1,1,1],1)
 const sphere=new SphereGeometry(1,40,28)
 function oval(parent,mat,x,y,z,w,h,d){
  const obj=mesh(parent,sphere,mat,x,y,z)
  obj.scale.set(w,h,d);return obj
 }
 const rig=group(scene),body=group(rig,0,.42)
 // Bow both faces of the cushion. Rounded edges flow into the side checks.
 const cushion=new RoundedBoxGeometry(3.04,3.04,1.86,18,.465)
 const positions=cushion.getAttribute('position'),normal=cushion.getAttribute('normal')
 const point=new Vector3(),dir3=new Vector3()
 for(let i=0;i<positions.count;i++){
  point.fromBufferAttribute(positions,i)
  dir3.fromBufferAttribute(normal,i)
  const {x,y,z}=point
  const tx=x/1.52,ty=y/1.52
  const falloff=(1-tx*tx)*(1-ty*ty)
  const depth=.197
  positions.setZ(i,z*(1+depth*falloff))
  dir3.z/=1+depth*falloff
  dir3.x+=dir3.z*depth*z*2*tx*(1-ty*ty)/1.52
  dir3.y+=dir3.z*depth*z*2*ty*(1-tx*tx)/1.52
  dir3.normalize()
  normal.setXYZ(i,dir3.x,dir3.y,dir3.z)
 }
 mesh(body,cushion,checker)
 const eyes=[],arms=[],legs=[]
 const glove=loft([
  [-.22,.001,.001,0,0],[-.12,.14,.15,0,0],[0,.183,.18,.02,0],
  [.24,.196,.19,.06,.015],[.46,.23,.21,.09,.02],[.64,.296,.245,.12,.035],
  [.82,.33,.264,.17,.06],[.98,.29,.248,.195,.08],[1.09,.2,.17,.205,.091],
  [1.15,.108,.087,.2,.095],[1.17,.001,.001,.2,.095]])
 const shoe=loft([
  [-1.11,.001,.001,0,.15],[-1.107,.43,.56,0,.15],[-1.088,.552,.672,0,.16],
  [-1.045,.608,.726,0,.17],[-.97,.646,.75,0,.17],[-.85,.648,.75,0,.17],
  [-.72,.6,.69,0,.14],[-.62,.51,.575,0,.111],[-.535,.407,.415,0,.042],
  [-.47,.366,.354,0,.014],[-.28,.345,.355,0,0],[.02,.34,.347,0,0],
  [.17,.28,.285,0,0],[.23,.001,.001,0,0]])
 for(const dir of [-1,1]){
  const eye=group(body,dir*.426,.035,1.125)
  oval(eye,cream,0,0,0,.441,.574,.337)
  const iris=group(eye)
  oval(iris,black,0,0,.322,.157,.224,.108)
  eyes.push({eye,iris,dir})
  const arm=group(body,dir*1.365,-.122,.17)
  const hand=group(arm)
  hand.scale.x=dir
  mesh(hand,glove,cream)
  const thumb=oval(hand,cream,-.118,.83,.008,.15,.29,.178)
  thumb.rotation.z=.45
  const foot=group(body,dir*.745,-1.364,.09)
  mesh(foot,shoe,violet)
  arms.push(arm);legs.push(foot)
 }
 const burst=group(scene),ring=new TorusGeometry(.12,.045,9,24)
 const confetti=new RoundedBoxGeometry(.205,.205,.12,2,.04)
 const pieces=Array.from({length:14},(_,i)=>mesh(burst,i%3?confetti:ring,i%2?cream:violet))
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
 let running=false,visible=true,stopped=false,raf=0,prev=0,time=0,lookX=0,lookY=0,x=0,y=0
 let grab=null,turn=0,vy=0,angle=0,pitch=0,lift=0,action=-10,nextBlink=2.4,blinkAt=-3,scroll=0,press=0
 let px=0,py=0,spinCount=0
 let lastActivity=performance.now(),emotion=0
 const resetIdle=()=>{lastActivity=performance.now();emotion=0;button.dataset.emotion='neutral'}
 if(!role){for(const event of ['pointermove','pointerdown','keydown','scroll','touchstart'])window.addEventListener(event,resetIdle,{passive:true});document.addEventListener('visibilitychange',resetIdle)}
 let phone,thrown=-10,lastMood='',stride=0,slump=0
 if(role==='play'){
  const sofa=paint([.32,.24,.72]), seat=paint([.53,.43,.91]), trim=paint([.25,.23,.4])
  const box=(parent,w,h,d,r,m,x,y,z)=>mesh(parent,new RoundedBoxGeometry(w,h,d,6,r),m,x,y,z)
  box(scene,7.6,2.9,1.4,.59,sofa,0,-.8,-1.65)
  box(scene,7,1.45,3.6,.54,seat,0,-2.18,0)
  for(const d of [-1,1]){
   box(scene,1.2,2.2,3.8,.54,sofa,d*3.04,-1.52,.05)
   box(scene,2.92,2.24,.88,.42,seat,d*1.49,-.61,-1.13)
  }
  phone=group(body)
  box(phone,2.01,.96,.16,.08,trim,0,0,0)
  box(phone,1.96,.92,.14,.064,black,0,0,.035)
  for(let j=0;j<2;j++)oval(phone,trim,.72,.19-j*.29,.12,.12,.12,.04)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if((i+j)%2===0)box(phone,.114,.114,.024,.01,violet,i*.12,j*.12,.113)
 }
 function act(){
  const run=role==='run',m=button.dataset.mood,angry=m==='mad',t=motion.matches?0:time
  if(role==='hill'){
   const awake=Number(button.dataset.awake||0),sleep=1-awake
   const breath=Math.sin(t*2.2)
   rig.scale.setScalar(1)
   rig.position.set(0,-.06+.022*breath-.19*sleep,0)
   rig.rotation.set(.055+.32*sleep,-.08+.14*Math.sin(t*.93)*awake,.035*Math.cos(t*1.3)-.16*sleep)
   for(const {eye,iris,dir} of eyes){
    eye.scale.y=.055+.945*awake*blink.value
    iris.rotation.set(-.13+.09*Math.cos(t*1.7),-.1*dir+.23*Math.sin(t*.98),0)
   }
   for(const [i,arm] of arms.entries()){
    const d=i?1:-1
    arm.position.set(d*(1.365-.23*sleep),-.122-.63*sleep,.17+.75*sleep)
    arm.rotation.order='ZXY'
    arm.rotation.set(.36+sleep*1.58,0,-d*(i?2.37-.19*breath:.78+.31*Math.sin(5*t)+1.73*sleep))
    legs[i].rotation.set(-.15-1.05*sleep,d*.17,d*.14)
   }
   return
  }
  if(role==='artist'){
   rig.scale.setScalar(1.18)
   rig.position.set(0,-.46+.1*Math.sin(3*t),0)
   rig.rotation.set(.1,.3*Math.sin(1.5*t),.08*Math.cos(3*t))
   arms.forEach((a,i)=>a.rotation.set(.43,0,(i?1:-1)*(-.85+.56*Math.sin(3*t+i*3))))
   eyes.forEach(({iris})=>iris.rotation.set(-.26,.4*Math.sin(t*1.5),0))
   return
  }
  if(m==='throw'&&lastMood!==m)thrown=time
  lastMood=m
  const toss=m==='throw'?clamp((time-thrown)/.75,0,1):0
  slump+=((m==='sulk'?1:0)-slump)*(motion.matches?1:.12)
  stride=Number(button.dataset.distance||0)*.047
  const step=Math.sin(stride),hop=Math.abs(Math.cos(stride))
  rig.scale.setScalar(run?1.16:1.1)
  rig.position.set(0,run?-.48+.38*hop:.19+.045*Math.sin(t*4)-slump*.14,0)
  rig.rotation.set(run?.25:.13+.12*slump,run?.56:-.22+slump*1.51,run?-.14:angry?.13*Math.sin(t*32):.04*Math.sin(t*3)-slump*.17)
  for(const {eye,iris,dir} of eyes){
   eye.scale.y=blink.value*(angry?.7:1-.46*slump)
   eye.rotation.z=dir*(angry?.45:.29*slump)
   iris.rotation.set(run?0:.46-slump*.54,-dir*.24+(run?.25:0),0)
  }
  for(let i=0;i<2;i++){
   const side=i?1:-1,a=arms[i]
   legs[i].rotation.set(run?side*step*1.1:-1.12,side*.21,side*.19)
   if(run){
    a.position.set(side*1.51,-.12,.5)
    a.rotation.order='ZXY'
    a.rotation.set(2.72+side*step*.92,0,side*.67)
    a.scale.y=1.13
    continue
   }
   a.position.set(side*1.16,-.64,.88)
   a.rotation.order='ZXY'
   a.rotation.set(1.76+.065*Math.sin(t*14+i*3)-Math.sin(toss*Math.PI)*1.21,side*(-.44-.78*slump),side*(-.4-.68*slump))
   a.scale.y=1.22
  }
  if(phone){
   phone.visible=m!=='sulk'&&toss<1
   phone.position.set(4.6*toss,-.87+.04*Math.sin(t*14)+8*toss-5*toss*toss,1.99)
   phone.rotation.set(-.34+toss*6,toss*4,.07*Math.sin(t*6)-toss*9)
  }
 }
 const tau=Math.PI*2
 let quality=1,slow=0
 function size(){
  const bounds=button.getBoundingClientRect()
  const dim=Math.min(role==="run"?420:1050,Math.round(bounds.width*quality*1.42*Math.min(1.7,devicePixelRatio||1)))
  if(dim>0)renderer.setSize(dim,dim,false)
 }
 function loop(now){
  if(!running)return
  if(now-prev>24)slow++;else slow=Math.max(0,slow-1)
  if(slow>22&&quality>.65){quality*=.78;slow=0;size()}
  const dt=Math.min(.036,(now-prev)*.001||.016)
  prev=now;time+=dt
  const ease=1-Math.exp(-dt*8)
  x+=(lookX-x)*ease;y+=(lookY-y)*ease
  scroll+=(clamp(scrollY/Math.max(1,home.offsetHeight),0,1)-scroll)*ease
  const t=time-action
  const jump=t<.88?Math.sin(Math.PI*t/.88)**2:0
  const wave=Math.max(0,Math.sin(time*1.32+.2))**8
  if(time>nextBlink){blinkAt=time;nextBlink=time+2.8+Math.random()*3}
  blink.value=1-.935*Math.exp(-((time-blinkAt-.083)**2)/.00145)
  const motionStart=clamp(time/.93,0,1)
  if(!grab){
   const delta=turn-angle
   vy+=(delta*105-vy*16)*dt
   angle+=vy*dt
   pitch*=Math.exp(-dt*6)
  }
  press+=((grab ? .09 : 0)-press)*ease
  lift+=(jump-lift)*(1-Math.exp(-dt*22))
  const initial=(1-motionStart)**4
  const bob=Math.sin(time*2.15)
  rig.rotation.order='YXZ'
  rig.rotation.y=angle+x*.39+.36+.126*Math.sin(time*1.17)-initial*1.72+scroll*4.2
  rig.rotation.x=.289+y*.235+.063*Math.sin(time*1.82)+pitch-lift*.18
  rig.rotation.z=.147+.05*Math.sin(time*1.71)+x*-.104+lift*.13+scroll*.28
  rig.position.set(.11*x,.032+.126*bob+lift*.74-.52*initial-.36*scroll,0)
  const scale=1-press+.034*lift-.18*scroll
  rig.scale.set(scale,scale*(1+.018*bob+.075*lift),scale)
  for(const {eye,iris,dir} of eyes){
   eye.scale.y=blink.value
   iris.rotation.y=-dir*.17-.19+x*.28
   iris.rotation.x=-.21+y*.37
  }
  arms[0].rotation.z=.69+.16*bob+.27*wave*Math.sin(time*12)-lift*.6
  arms[1].rotation.z=-.82+.13*Math.sin(time*2.6)+lift*.55
  arms[0].rotation.x=.24+.21*wave;arms[1].rotation.x=.32+.23*lift
  legs[0].rotation.set(-.045+.15*bob-lift*.7,-.23,-.13-.18*lift)
  legs[1].rotation.set(-.63+.2*Math.sin(time*2.15+.45)+.78*lift,.29,.28+.2*bob)
  burst.visible=t<1.14
  if(burst.visible)pieces.forEach((o,i)=>{
   const theta=i*2.4+.5*t
   const r=1.1+2.25*(1-Math.exp(-t*4.5))
   o.position.set(r*Math.cos(theta),r*Math.sin(theta)+.35-t*t*.57,1.34*Math.cos(t+i))
   o.rotation.set(t*5,i+t*5,i+t*4)
   o.scale.setScalar(Math.max(0,Math.sin(t*Math.PI/1.14))**.76)
  })
  if(!role){
   const inactive=(now-lastActivity)/1000
   const state=inactive<120?0:1+Math.floor((inactive-120)/12)%3
   if(state!==emotion){emotion=state;button.dataset.emotion=['neutral','curious','sleepy','excited'][state]}
   if(state===1){rig.rotation.z+=.19*Math.sin(time*1.8);eyes.forEach(({eye,iris})=>{eye.scale.y=1.06*blink.value;iris.rotation.y=.26*Math.sin(time*1.2)})}
   if(state===2){eyes.forEach(({eye})=>eye.scale.y=.36+.14*Math.sin(time*1.7));rig.position.y-=.21;rig.rotation.x+=.13;arms[0].rotation.z=.99;arms[1].rotation.z=-.99}
   if(state===3){rig.position.y+=.21*Math.abs(Math.sin(time*4));arms[0].rotation.z=.36+.42*Math.sin(time*8);arms[1].rotation.z=-.36-.42*Math.sin(time*8)}
  }
  if(role)act()
  renderer.render(scene,camera)
  raf=requestAnimationFrame(loop)
 }
 function update(){
  const on=!stopped&&visible&&!document.hidden&&(role==='play'||!motion.matches)&&!document.querySelector('dialog[open]')
  button.classList.toggle('rendered',on||((role==='play'||!motion.matches)&&!stopped))
  if(on===running)return
  running=on
  if(on){prev=performance.now();loop(prev)}
  else cancelAnimationFrame(raf)
 }
 function pop(){
  if(motion.matches)return
  action=time
  turn+=tau*(spinCount++%2?-1:1)
  vy=0;nextBlink=time+.09
 }
 if(!role){
 home.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'&&!grab)return
  lookX=clamp((e.clientX/innerWidth-.5)*2,-1,1)
  lookY=clamp((e.clientY/innerHeight-.5)*2,-1,1)
 })
 home.addEventListener('pointerleave',()=>{lookX=lookY=0})
 button.onpointerdown=e=>{
  if(grab||motion.matches||e.button!==0)return
  grab={x:e.clientX,y:e.clientY,base:angle,stamp:e.timeStamp,id:e.pointerId,width:button.offsetWidth}
  px=e.clientX;py=e.clientY;vy=0
  button.setPointerCapture(e.pointerId)
 }
 button.onpointermove=e=>{
  if(!grab||grab.id!==e.pointerId)return
  const dx=e.clientX-grab.x
  angle=grab.base+dx*5.8/grab.width
  vy=clamp(.48*vy+.52*(e.clientX-px)*5800/grab.width/Math.max(8,e.timeStamp-grab.stamp),-16,16)
  pitch=clamp((e.clientY-grab.y)/grab.width*2,-.78,.75)
  px=e.clientX;py=e.clientY;grab.stamp=e.timeStamp
 }
 function release(e){
  if(!grab||e.pointerId!==grab.id)return
  const tap=Math.hypot(px-grab.x,py-grab.y)<7&&e.type==='pointerup'
  grab=null;turn=Math.round((angle+vy*.13)/tau)*tau
  if(tap)pop()
 }
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=release
 button.onclick=e=>{if(e.detail===0)pop()}
 button.addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn+=e.key==='ArrowRight'?tau:-tau}
 })
 button.setAttribute('aria-label','Spin Kern. Drag to turn, or tap for a jump.')
 }
 canvas.onwebglcontextlost=e=>{e.preventDefault();stopped=true;update()}
 canvas.onwebglcontextrestored=()=>{stopped=false;update()}
 size();button.append(canvas)
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()})
 observer.observe(home)
 new ResizeObserver(size).observe(button)
 const dialogs=new MutationObserver(update)
 document.querySelectorAll('dialog').forEach(el=>dialogs.observe(el,{attributes:true,attributeFilter:['open']}))
 motion.addEventListener('change',update)
 document.addEventListener('visibilitychange',update)
 update()
 return true
}
