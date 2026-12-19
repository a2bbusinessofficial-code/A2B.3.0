import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const url='http://127.0.0.1:4174/solutions/automated-client-reporting/'
const browser=await chromium.launch({channel:'chrome'})
const errors=[]
try {
 for(const width of [320,390,768,820,821,1024,1280,1440]){
  const mobile=width<500
  const t=await browser.newPage({viewport:{width,height:mobile?844:900},hasTouch:mobile,colorScheme:[320,820,1280].includes(width)?'dark':'light',reducedMotion:mobile?'reduce':'no-preference'})
  t.on('pageerror',e=>errors.push(e.message))
  t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  t.setDefaultTimeout(6000)
  await t.goto(url)
  await t.evaluate(()=>document.fonts.ready)
  const check=async()=>{
   const issues=await t.evaluate(()=>[...document.querySelectorAll('main :is(a,h1,h2,h3,table,button,summary,.report-art,.figure,.status,p)')].filter(el=>{
    const r=el.getBoundingClientRect()
    return r.width&&(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2&&el.clientWidth>0)
   }).map(el=>el.textContent.slice(0,30)))
   if(issues.length)errors.push({width,issues})
   assert.ok(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await check()
  const go=t.locator('[href="#sample"]')
  if(mobile)await go.tap()
  else await go.click()
  assert.equal(new URL(t.url()).hash,'#sample')
  const paper=t.locator('.report-paper:visible')
  const control=t.getByRole('switch')
  await paper.locator('summary').click()
  for(const late of [false,true,false]){
   if(await control.isChecked()!==late){
    if(mobile)await control.tap()
    else await control.press('Space')
   }
   assert.equal(await paper.count(),1)
   assert.equal(await paper.locator('details[open]').count(),1)
   const totals=await paper.locator('table').evaluateAll(tables=>tables.map(table=>[1,2].map(i=>{
    const cells=Array.from(table.tBodies[0].rows,r=>Number(r.cells[i].textContent))
    return cells.some(Number.isNaN)?null:cells.reduce((a,b)=>a+b,0)
   })))
   assert.deepEqual(totals,[[1200,1000],[late?null:3150,3000]])
   assert.deepEqual(await paper.locator('.figure strong').allTextContents(),['1,200',late?'On hold':'3,150'])
   assert.deepEqual(await paper.locator('.figure>span').allTextContents(),['+20%',late?'Sunday missing':'+5%'])
   assert.equal(await paper.locator('.status').innerText(),late?'Delivery paused':'Ready for review')
   if(late)assert.match(await paper.locator('.review').innerText(),/2,770.*7.7%/)
   await check()
   if(width===1440){
    await paper.locator('summary').click()
    const pdf=await t.pdf({format:'A4',preferCSSPageSize:true})
    assert.equal(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length,1)
    await t.waitForFunction(()=>!document.querySelector('.report-paper:not([hidden]) details').open)
    await paper.locator('summary').click()
   }
  }
  for(const summary of await t.locator('.answers summary').all())await summary.click()
  assert.equal(await t.locator('.answers details[open]').count(),6)
  assert.equal(await t.locator('.close-setup .btn-arrow').getAttribute('href'),'https://cal.id/a2b/')
  const theme=await t.locator('html').getAttribute('data-theme')
  await t.locator('.theme').click()
  await t.waitForFunction(prev=>document.documentElement.dataset.theme!==prev,theme)
  await check()
  await t.close()
  console.log(width,'checked')
 }
 const plain=await browser.newPage({javaScriptEnabled:false})
 await plain.goto(url)
 assert.equal(await plain.locator('.report-paper:visible').count(),2)
 assert.equal(await plain.locator('.scenario:visible,.print-report:visible').count(),0)
 assert.deepEqual(errors,[])
 console.log('Reporting layouts, both data states, printing and static fallback passed')
}finally{await browser.close()}
