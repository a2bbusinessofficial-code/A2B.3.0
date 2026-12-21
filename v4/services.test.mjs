import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {services} from './content.mjs'

const browser=await chromium.launch({channel:'chrome'})
const errors=[]
try{
 for(const [width,height] of [[320,720],[390,844],[768,1024],[1024,768],[1366,768],[1504,846],[1880,1058]]){
  const phone=width<=800
  const page=await browser.newPage({baseURL:'http://127.0.0.1:4174',viewport:{width,height},hasTouch:phone})
  page.setDefaultTimeout(8500)
  page.on('pageerror',err=>errors.push(err.message))
  for(const path of ['/','/services/']){
   await page.goto(path)
   await page.evaluate(()=>document.fonts.ready)
   const layout=await page.evaluate(()=>{
    const cut=Number.parseFloat(getComputedStyle(document.querySelector('.paper')||document.querySelector('#home+.light')).paddingTop)
    const edge=document.querySelector('#home+.light,.edition .paper').getBoundingClientRect().top
    const tools=document.querySelector('.connect-line')
    return {width:document.documentElement.scrollWidth,edge,cut,tools:!tools||getComputedStyle(tools).textAlign==='center'}
   })
   assert.ok(layout.tools&&layout.width<=width,String(width)+' '+path+' '+JSON.stringify(layout))
   if(width>=1024)assert.ok(layout.edge+Math.min(60,width*.04)<=height+1,String(width)+' '+path+' '+JSON.stringify(layout))
   if(path==='/'&&width<=760)await page.locator('.steps button').nth(2).tap()
   assert.equal(await page.locator('.motion-toggle').count(),0)
   const gears=page.locator('[data-motion="gears"]:visible:is(#home *,.lead *)')
   assert.equal(await gears.count(),1)
   await gears.scrollIntoViewIfNeeded()
   await gears.locator('canvas').waitFor({state:'visible',timeout:15000})
   const first=await gears.evaluate(el=>el.lastFrame)
   await page.waitForFunction(([el,frame])=>el.lastFrame!==frame,[await gears.elementHandle(),first])
   await page.emulateMedia({reducedMotion:'reduce'})
   await gears.locator('img').waitFor({state:'visible'})
   assert.ok(await gears.locator('canvas').isHidden())
   await page.emulateMedia({reducedMotion:'no-preference'})
  }
  for(const [i,service] of services.entries()){
   if(phone)await page.selectOption('.service-picker select',String(i))
   else await page.locator('.choose-list button').nth(i).press('Enter')
   const card=page.locator('.service-picker article:visible')
   assert.equal(await card.locator('a').getAttribute('href'),service.path)
   await card.locator('summary').press('Enter')
   assert.ok(await card.locator('details p').isVisible())
  }
  const retry=page.locator('.ledger button')
  phone?await retry.tap():await retry.click()
  assert.equal(await page.innerText('.ledger strong'),'One open task')
  await retry.press('Enter')
  assert.equal(await page.innerText('.ledger strong'),'Confirmation pending')
  await page.close()
  console.log(width,'passed')
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
