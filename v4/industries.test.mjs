import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {industries} from './content.mjs'

const b=await chromium.launch({channel:'chrome'})
const failures=[]
try{
 for(const [width,height] of [[320,720],[390,844],[768,1024],[1024,768],[1280,720],[1504,780],[1870,975]]){
  const t=await b.newPage({baseURL:'http://127.0.0.1:4174',viewport:{width,height},hasTouch:width<=800})
  t.on('pageerror',e=>failures.push(e.message))
  t.setDefaultTimeout(12000)
  for(const path of ['/','/industries/','/services/','/solutions/']){
   await t.goto(path)
   await t.evaluate(()=>document.fonts.ready)
   const info=await t.evaluate(()=>{
    const tools=document.querySelector('.connect-line')
    const start=document.querySelector('.edition .paper,#home+.light').getBoundingClientRect().top
    const cut=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cut'))||0
    const area=tools?.getBoundingClientRect()
    const line=tools?.querySelector('em').getBoundingClientRect()
    return {fits:document.documentElement.scrollWidth<=innerWidth,button:!!document.querySelector('.motion-toggle'),start,cut,tools:!tools||
     (Math.abs(area.left-innerWidth*.54)<1&&Math.abs(area.top-start)<1.5&&line.bottom<=area.bottom+1)}
   })
   if(!info.fits||info.button||!info.tools||(width>960&&info.start>height-1))failures.push([width,path,info])
   const edge=await t.locator('.edition .paper,#home+.light').evaluate(e=>{
    const style=getComputedStyle(e)
    const cut=Number(style.clipPath.match(/polygon\([^,]*? ([.0-9]+)px/)[1])
    return e.getBoundingClientRect().top+scrollY+cut
   })
   const pixels=await t.screenshot({fullPage:true,clip:{x:0,y:Math.floor(edge)-9,width,height:3}})
   const [left,right]=await t.evaluate(async data=>{
    const img=new Image()
    img.src='data:image/png;base64,'+data
    await img.decode()
    const c=document.createElement('canvas')
    c.width=img.width
    const ctx=c.getContext('2d')
    ctx.drawImage(img,0,0)
    return [.18,.97].map(f=>ctx.getImageData(c.width*f,2,1,1).data[0])
   },pixels.toString('base64'))
   if(left>50||right<215)failures.push([width,path,left,right,info])
   assert.equal(await t.locator('.district').count(),0)
   assert.equal(await t.locator('.instrument').count(),0)
   if(path!=='/industries/')continue
   // Both lists follow the working day: 07:10, 09:00, 10:00, 11:30, 16:05, 21:14.
   for(const [i,sector] of [4,3,1,2,0,5].map(n=>industries[n]).entries()){
    const a=t.locator('.field-links a').nth(i)
    assert.ok(await a.isVisible())
    assert.equal(await a.getAttribute('href'),sector.path)
    if(path==='/industries/'){
     const entry=t.locator('.field-notes article').nth(i)
     assert.ok(await entry.isVisible())
     assert.equal(await entry.locator('a').getAttribute('href'),sector.path)
    }
   }
  }
  console.log(width,'checked',failures.filter(f=>f[0]===width))
  await t.close()
 }
 assert.deepEqual(failures,[])
}finally{await b.close()}

