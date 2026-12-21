// Offline only. Bake the original studio models so scrolling never needs WebGL.
import {chromium} from 'playwright'
import {readFileSync,writeFileSync} from 'node:fs'
const src='scrollcraft/builds/studio/'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const t=await browser.newPage()
 await t.addScriptTag({path:src+'three.min.js'})
 const studio=readFileSync(src+'precision.js','utf8').replaceAll('\r','')
  .replace('const node=group(g,x,y,.36)','const node=group(g,x,y,.36); (models.plan.tiles??=[]).push(node)')
  .replace('for(let i=0;i<6;i++){\n   const a=i*pi/3','for(let i=0;i<(n===9?9:6);i++){\n   const a=i*2*pi/(n===9?9:6)')
  .replace('renderer.render(scene,camera);',`
    const cycle=progress*2*pi
    const travel=(1-Math.cos(cycle))*.5
    item.pivot.rotation.set(0,0,0)
    if(name==='gears'){
     // Two teeth per cycle on both wheels. A valley meets a tooth at the pitch point.
     const angle=Math.atan2(-1.07,1.38)
     item.first.rotation.z=angle+cycle/6
     item.last.rotation.z=angle+pi-pi/9-cycle*2/9
    }
    if(name==='discover'){
     item.pivot.rotation.set(.12*Math.sin(cycle),.37*Math.cos(cycle),.08*Math.sin(cycle))
    }
    if(name==='plan'){
     item.tiles.forEach((tile,i)=>{tile.position.z=.36+.19*Math.pow(Math.max(0,Math.cos(cycle-i*2*pi/3)),3)})
     item.pivot.rotation.y=.16*Math.sin(cycle)
    }
    if(name==='connect'){
     const closed=Math.min(1,travel*1.6)
     item.parts.forEach((part,i)=>{part.position.y=(i?-1:1)*(.34-.34*closed);part.rotation.y=(i?-1:1)*.33*Math.max(0,travel-.65)})
    }
    if(name==='run')item.band.rotation.z=-cycle/2
    renderer.render(scene,camera);`)
 await t.addScriptTag({content:studio.replaceAll('\r','')})
 await t.evaluate(()=>window.render=createStudio(352))
 for(const name of ['gears','discover','connect','plan','run']){
  const sprites=await t.evaluate(name=>{
   const sheet=document.createElement('canvas')
   sheet.width=sheet.height=352*8
   const ctx=sheet.getContext('2d')
   for(let i=0;i<64;i++)ctx.drawImage(render(name,0,0,i/64),352*(i%8),352*Math.floor(i/8))
   if(!ctx.getImageData(0,0,352,352).data.some(v=>v))throw Error('Blank frame')
   const mini=document.createElement('canvas')
   mini.width=mini.height=176*8
   const smaller=mini.getContext('2d')
   smaller.imageSmoothingQuality='high'
   smaller.drawImage(sheet,0,0,mini.width,mini.height)
   return [sheet,mini].map(el=>el.toDataURL('image/webp',.91).split(',')[1])
  },name)
  for(const [i,data] of sprites.entries()){
   const file='v4/'+name+(i?'-small':'')+'.webp'
   writeFileSync(file,Buffer.from(data,'base64'))
   console.log(file,Math.round(data.length*.75/1024),'KiB')
  }
 }
}finally{await browser.close()}
