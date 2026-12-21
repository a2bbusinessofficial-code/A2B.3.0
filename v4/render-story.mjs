// Run from A2B.3.0 with node v4/render-story.mjs. Only the baked frames ship.
import {chromium} from 'playwright'
import {readFileSync,writeFileSync} from 'node:fs'

function customerStory(){
 const pearl=surface(0xd5e3e3,.39,.29)
 const teal=surface(0x00b67e,.48,.24,{emissive:0x00291b})
 const deep=surface(0x005843,.54,.23)
 const strokes=surface(0x254342,.4,.28)
 const silver=surface(0x9eb3b9,.75,.24)
 function envelope(parent,material){
  const e=group(parent)
  block(e,2.68,1.78,.25,.22,silver)
  block(e,2.62,1.72,.18,.19,material,0,0,.111)
  line(e,[[-1.16,-.7,.20],[0,.16,.20],[1.16,-.7,.20]],.027,deep)
  const flap=new T.Shape()
  flap.moveTo(-1.19,.64)
  flap.quadraticCurveTo(-1.18,.75,-1.04,.75)
  flap.lineTo(1.04,.75)
  flap.quadraticCurveTo(1.18,.75,1.19,.64)
  flap.lineTo(.16,-.13)
  flap.quadraticCurveTo(0,-.25,-.16,-.13)
  flap.closePath()
  mesh(e,extrusion(flap,.11,.04),material,0,0,.25)
  line(e,[[-1.2,.61,.294],[-.12,-.18,.294],[0,-.21,.294],[.12,-.18,.294],[1.2,.61,.294]],.04,material===pearl?deep:mint)
  return e
 }
 function paper(parent){
  const p=group(parent)
  block(p,2.04,2.6,.19,.2,silver)
  block(p,1.98,2.54,.1,.17,pearl,0,0,.105)
  return p
 }
 function rule(p,x,y,w,m=strokes,h=.09){
  return block(p,w,h,.035,.04,m,x+w/2,y,.167)
 }
 function person(parent,x,y,z,scale,material){
  const p=group(parent,x,y,z)
  p.scale.setScalar(scale)
  sphere(p,.46,material,0,.55,0)
  const shoulders=new T.Shape()
  shoulders.moveTo(-.78,-.65)
  shoulders.bezierCurveTo(-.78,.21,.78,.21,.78,-.65)
  shoulders.quadraticCurveTo(.78,-.83,.56,-.83)
  shoulders.lineTo(-.56,-.83)
  shoulders.quadraticCurveTo(-.78,-.83,-.78,-.65)
  mesh(p,extrusion(shoulders,.55,.09),material)
  return p
 }
 const queue=model('inbox',.29,-.39,.06,.91)
 const letters=[silver,teal,pearl].map((m,i)=>envelope(queue,m))
 const file=model('records',.16,-.26,.055,1.02)
 const card=paper(file)
 card.position.x=-.19
 person(card,-.49,.64,.23,.33,deep)
 rule(card,-.07,.78,.78,deep,.14)
 rule(card,-.07,.51,.54)
 ;[1.48,1.12,1.39,.89].forEach((w,i)=>rule(card,-.74,.05-i*.29,w))
 const lens=group(file,.4,0,.57)
 ring(lens,.66,.105,chrome)
 ring(lens,.555,.038,teal,0,0,.03)
 const tint=new T.MeshPhysicalMaterial({color:0x00d496,roughness:.07,transparent:true,opacity:.18})
 disc(lens,.54,.05,tint)
 arc(lens,.456,.026,white,1.7,.94,.065)
 const grip=group(lens)
 grip.rotation.z=pi/4
 shaft(grip,.095,.25,-.79,chrome)
 shaft(grip,.153,.73,-1.23,deep)
 shaft(grip,.161,.08,-.92,mint)
 shaft(grip,.154,.09,-1.6,chrome)
 const writing=model('draft',.14,-.32,-.055,1.04)
 const sheet=paper(writing)
 sheet.position.x=-.11
 rule(sheet,-.74,.87,1.05,teal,.18)
 ;[1.45,1.15,1.4,1.03].forEach((w,i)=>rule(sheet,-.74,.44-i*.26,w))
 const last=rule(sheet,-.74,-.73,1,teal,.12)
 const pen=group(writing,.2,-.73,.43)
 pen.rotation.z=-.53
 mesh(pen,new T.CylinderGeometry(.155,.022,.45,40),chrome,0,.23,0)
 shaft(pen,.166,1.57,1.215,teal)
 shaft(pen,.168,.23,.56,deep)
 shaft(pen,.171,.06,.45,chrome)
 shaft(pen,.172,.12,1.98,chrome)
 shaft(pen,.147,.14,2.1,graphite)
 block(pen,.053,.62,.08,.02,chrome,.17,1.66,.07)
 const approval=model('approval',.2,-.35,.07,.98)
 const sent=envelope(approval,deep)
 sent.position.set(-.12,.1,0)
 const seal=group(approval,.72,-.54,.48)
 disc(seal,.72,.22,chrome)
 ring(seal,.664,.045,chrome,0,0,.1)
 disc(seal,.621,.09,teal,0,0,.13)
 tick(seal,.21,.72,white)
 const team=model('customers',.15,-.2,.02,1)
 const left=person(team,-.93,.38,-.31,.8,silver)
 const right=person(team,.93,.38,-.31,.8,pearl)
 person(team,0,-.24,.52,1.07,teal)
 return function draw(name,progress){
  const a=progress*2*pi
  const {pivot}=models[name]
  pivot.rotation.y=.17*Math.sin(a)
  if(name==='inbox')letters.forEach((e,i)=>{
   e.position.set(0,(1-i)*(.32+.09*Math.sin(a)),(i-1)*.41)
   e.rotation.z=(i-1)*(.08+.08*Math.sin(a))
  })
  if(name==='records')lens.position.set(.34+.28*Math.sin(a),.08+.29*Math.cos(a),.57)
  if(name==='draft'){
   const length=.7+.38*Math.sin(a)
   last.scale.x=length
   last.position.x=-.74+length/2
   pen.position.x=-.85+length
   pen.position.y=-.73+.045*Math.sin(4*a)
   pen.rotation.z=-.53+.08*Math.cos(a)
  }
  if(name==='approval'){
   seal.position.z=.45+.32*Math.pow((1+Math.cos(a))/2,3)
   seal.rotation.y=.2*Math.sin(a)
  }
  if(name==='customers'){
   left.position.x=-.96-.11*Math.sin(a)
   right.position.x=.96+.11*Math.sin(a)
  }
  scene.add(pivot)
  renderer.render(scene,camera)
  scene.remove(pivot)
  return renderer.domElement
 }
}

const src='scrollcraft/builds/studio/'
// Share the existing softboxes, finishes and geometry helpers with the site artwork.
const studio=readFileSync(src+'precision.js','utf8')
const end=studio.indexOf("const g=model('discover'")
if(end<0)throw Error('Could not locate studio helpers')
const setup=studio.slice(0,studio.lastIndexOf('{',end))
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const t=await browser.newPage()
 await t.addScriptTag({path:src+'three.min.js'})
 await t.addScriptTag({content:setup+customerStory.toString()+';return customerStory()}\nwindow.draw=createStudio(352)'})
 for(const name of ['inbox','records','draft','approval','customers']){
  if(process.argv.length>2&&!process.argv.slice(2).includes(name))continue
  const {poster,frames}=await t.evaluate(name=>{
   const sheet=document.createElement('canvas')
   sheet.width=sheet.height=176*8
   const ctx=sheet.getContext('2d')
   ctx.imageSmoothingQuality='high'
   const poster=draw(name,0).toDataURL()
   for(let i=0;i<64;i++){
    ctx.drawImage(draw(name,i/64),176*(i%8),176*Math.floor(i/8),176,176)
   }
   if(!ctx.getImageData(0,0,176,176).data.some(v=>v))throw Error('Empty frame')
   return {poster,frames:sheet.toDataURL('image/webp',.9)}
  },name)
  writeFileSync('v4/b-'+name+'.png',Buffer.from(poster.split(',')[1],'base64'))
  writeFileSync('v4/'+name+'-small.webp',Buffer.from(frames.split(',')[1],'base64'))
  console.log(name,Math.round(frames.length*.75/1024),'KiB')
 }
}finally{await browser.close()}
