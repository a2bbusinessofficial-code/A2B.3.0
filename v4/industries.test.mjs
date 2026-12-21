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
     (Math.abs(area.left-innerWidth*.54)<1&&Math.abs(area.bottom-innerHeight)<1.5&&line.bottom<=area.bottom+1)}
   })
   if(!info.fits||info.button||!info.tools||info.start>height-1)failures.push([width,path,info])
   const pixels=await t.screenshot({clip:{x:0,y:height-3,width,height:3}})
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
   if(path==='/'&&width>1024){
    for(const el of await t.locator('.visual .instrument').all()){
     await el.hover()
     await t.waitForTimeout(380)
     assert.ok(await el.evaluate(e=>parseFloat(getComputedStyle(e).scale)>1.05))
    }
   }
   if(path!=='/industries/')continue
   const van=t.locator('.street-van')
   const x=await van.evaluate(e=>e.getBoundingClientRect().left)
   await t.waitForFunction(start=>Math.abs(document.querySelector('.street-van').getBoundingClientRect().left-start)>1,x)
   await t.emulateMedia({reducedMotion:'reduce'})
   assert.equal(await van.evaluate(e=>getComputedStyle(e).animationName),'none')
   for(const [i,sector] of industries.entries()){
    if(width<=800)await t.selectOption('.sectors select',String(i))
    else await t.locator('.choose-list button').nth(i).press('Enter')
    const active=t.locator('.sectors article:visible')
    assert.equal(await active.locator('a').getAttribute('href'),sector.path)
    await active.locator('summary').press('Enter')
    assert.ok(await active.locator('details p').isVisible())
   }
   await t.emulateMedia({reducedMotion:'no-preference'})
  }
  console.log(width,'checked',failures.filter(f=>f[0]===width))
  await t.close()
 }
 assert.deepEqual(failures,[])
}finally{await b.close()}

