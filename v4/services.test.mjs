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
   if(path==='/'){
    const choices=page.locator('.choice [aria-pressed]')
    const toggle=page.locator('.rotation')
    assert.deepEqual(await choices.allTextContents(),['Bookings','Orders','Reports'])
    assert.equal(await toggle.getAttribute('aria-label'),'Pause examples')
    assert.equal(await page.locator('.demo-route').isVisible(),width>760)
    assert.deepEqual(await page.locator('.practice h3 a').evaluateAll(links=>links.map(a=>a.pathname)),
      ['/solutions/appointment-recovery/','/services/custom-ai/','/solutions/automated-client-reporting/'])
    assert.equal(await page.locator('.demo-intro a').getAttribute('href'),'/assessment/')
    assert.equal(await page.locator('.belt').evaluate(el=>getComputedStyle(el).animationName),'tools-right')
    const top=await choices.first().evaluate(el=>el.offsetTop)
    for(const [i,pattern] of [/Thursday/,/20 boxes/,/last week/].entries()){
     const point=choices.nth(i)
     phone?await point.tap():await point.press('Enter')
     assert.equal(await point.getAttribute('aria-pressed'),'true')
     assert.equal(await page.locator('.choice [aria-pressed=true]').count(),1)
     assert.match(await page.innerText('#example blockquote'),pattern)
     assert.equal(await toggle.getAttribute('aria-label'),'Play examples')
     assert.equal(await choices.first().evaluate(el=>el.offsetTop),top)
     assert.ok(await page.locator('#example').evaluate(el=>el.scrollWidth<=innerWidth))
    }
    await choices.last().press('ArrowRight')
    assert.equal(await choices.first().getAttribute('aria-pressed'),'true')
    await toggle.click()
    assert.equal(await toggle.getAttribute('aria-label'),'Pause examples')
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.locator('.rotation.paused').waitFor()
    const art=page.locator('.practice [data-motion]').first()
    await art.scrollIntoViewIfNeeded()
    await art.locator('img').waitFor({state:'visible'})
    assert.ok(await art.locator('canvas').isHidden())
    await page.emulateMedia({reducedMotion:'no-preference'})
    await art.locator('canvas').waitFor({state:'visible'})
    const first=await art.evaluate(el=>el.lastFrame)
    await page.waitForFunction(([el,frame])=>el.lastFrame!==frame,[await art.elementHandle(),first])
   }else{
    assert.equal(await page.locator('canvas,[data-motion],.motion-toggle').count(),0)
    assert.ok(await page.locator('.lead .reading-note a').isVisible())
   }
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
 // Advance virtual time without waiting through every 10-second interval.
 const demo=await browser.newPage({viewport:{width:1366,height:768}})
 await demo.clock.install()
 await demo.goto('http://127.0.0.1:4174/')
 const active=()=>demo.innerText('.choice [aria-pressed=true]')
 await demo.waitForFunction(()=>document.querySelector('.choice:not([hidden])'))
 await demo.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
 assert.equal(await active(),'Bookings')
 await demo.clock.fastForward(9000)
 assert.equal(await active(),'Bookings')
 await demo.clock.fastForward(1000)
 assert.equal(await active(),'Orders')
 await demo.clock.fastForward(10000)
 assert.equal(await active(),'Reports')
 await demo.clock.fastForward(10000)
 assert.equal(await active(),'Bookings')
 await demo.locator('.rotation').click()
 await demo.clock.fastForward(12000)
 assert.equal(await active(),'Bookings')
 await demo.locator('.rotation').click()
 await demo.clock.fastForward(10000)
 assert.equal(await active(),'Orders')
 await demo.locator('.choice [aria-pressed]').last().click()
 await demo.clock.fastForward(12000)
 assert.equal(await active(),'Reports')
 await demo.close()
 assert.deepEqual(errors,[])
}finally{await browser.close()}
