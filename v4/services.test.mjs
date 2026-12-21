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
    const outcomes=page.locator('.work-story button:visible')
    assert.equal(await outcomes.count(),5)
    assert.deepEqual(await outcomes.locator('[data-motion]').evaluateAll(nodes=>nodes.map(el=>el.dataset.motion)),
     ['inbox','records','draft','approval','customers'])
    assert.deepEqual(await outcomes.locator('small:visible').allTextContents(),['Today','With AI'])
    assert.equal(await page.locator('.work-story .route-mobile').isVisible(),width<=760)
    assert.deepEqual(await page.locator('.practice h3 a').evaluateAll(links=>links.map(a=>a.pathname)),
      ['/solutions/appointment-recovery/','/services/custom-ai/','/solutions/automated-client-reporting/'])
    for(const caption of await outcomes.locator('span:last-child').all()){
     const bounds=await caption.boundingBox()
     assert.ok(bounds.width && bounds.x>=0 && bounds.x+bounds.width<=width,await caption.innerText())
    }
    assert.equal(await page.locator('.pitch a').getAttribute('href'),'/assessment/')
    assert.equal(await page.locator('.belt').evaluate(el=>getComputedStyle(el).animationName),'tools-right')
    const art=outcomes.first().locator('[data-motion]')
    await art.locator('canvas').waitFor({state:'visible'})
    const first=await art.evaluate(el=>el.lastFrame)
    await page.waitForFunction(([el,frame])=>el.lastFrame!==frame,[await art.elementHandle(),first])
    await page.emulateMedia({reducedMotion:'reduce'})
    await art.locator('img').waitFor({state:'visible'})
    assert.ok(await art.locator('canvas').isHidden())
    await page.emulateMedia({reducedMotion:'no-preference'})
    if(width===390||width===1366){
     const overview=await page.innerText('#request-story')
     const height=await page.locator('.pitch').evaluate(el=>el.offsetHeight)
     for(const [i,pattern] of [/deliver by Friday/,/carrier/,/tracking link/,/sends it/,/next customer/].entries()){
      const point=outcomes.nth(i)
      phone?await point.tap():await point.press('Enter')
      assert.equal(await point.getAttribute('aria-pressed'),'true')
      assert.equal(await page.locator('.work-story [aria-pressed=true]').count(),1)
      assert.match(await page.innerText('#request-story'),pattern)
      assert.equal(await page.locator('.pitch').evaluate(el=>el.offsetHeight),height)
     }
     phone?await outcomes.last().tap():await page.keyboard.press('Escape')
     assert.equal(await page.innerText('#request-story'),overview)
    }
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
 assert.deepEqual(errors,[])
}finally{await browser.close()}
