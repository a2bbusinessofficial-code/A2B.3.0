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
   const gears=page.locator('#home .machine:visible,.lead .machine:visible')
   assert.equal(await gears.count(),1)
   await gears.scrollIntoViewIfNeeded()
   const rotations=()=>gears.evaluate(el=>['.driver','.pinion'].map(s=>getComputedStyle(el.querySelector(s)).transform))
   const sample=await rotations()
   await page.waitForTimeout(330)
   const next=await rotations()
   assert.ok(next.every((v,i)=>v!==sample[i]))
   const specs=await gears.evaluate(el=>[...el.querySelectorAll('.wheel')].map(n=>[getComputedStyle(n).animationDuration,getComputedStyle(n).animationDirection]))
   assert.deepEqual(specs,[['18s','normal'],['12s','reverse']])
   await page.click('.motion-toggle')
   await page.waitForTimeout(90)
   const frozen=await rotations()
   await page.waitForTimeout(130)
   assert.deepEqual(await rotations(),frozen)
   await page.click('.motion-toggle')
   await page.emulateMedia({reducedMotion:'reduce'})
   assert.ok(await gears.evaluate(el=>{
    const [a,b]=Array.from(el.querySelectorAll('.wheel'),n=>n.getScreenCTM())
    const distance=Math.hypot(a.e-b.e,a.f-b.f)/el.getBoundingClientRect().width
    return distance>.39&&distance<.5
   }))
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
