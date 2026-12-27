import {chromium} from 'playwright'
import assert from 'node:assert/strict'

const url='http://127.0.0.1:4174/solutions/claude-team-setup/'
const browser=await chromium.launch({channel:'chrome'})
const issues=[]
try {
 for (const width of [320,390,768,820,821,1024,1280,1440]){
  const mobile=width<500
  const t=await browser.newPage({
   viewport:{width,height:mobile?844:900},hasTouch:mobile,
   reducedMotion:mobile?'reduce':'no-preference',colorScheme:width===390||width===1280?'dark':'light'
  })
  t.setDefaultTimeout(4500)
  t.on('pageerror',e=>issues.push(e.message))
  t.on('response',r=>{if(r.status()>=400)issues.push(r.url())})
  await t.addInitScript(()=>{
   Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{
    if(innerWidth===320)throw Error('permission unavailable')
    window.copied=text
   }}})
  })
  await t.goto(url)
  await t.evaluate(()=>document.fonts.ready)
  const checkWidth=async()=>{
   const clipped=await t.evaluate(()=>[...document.querySelectorAll('h1,h2,h3,.setup p,.setup summary,.setup button,.setup a,.setup-stack text,.sheet-demo')].filter(e=>{
    const r=e.getBoundingClientRect()
    return r.width&&(r.left< -1||r.right>innerWidth+1)
   }).map(e=>e.textContent.slice(0,45)))
   if(clipped.length)issues.push({width,clipped})
   assert.ok(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await checkWidth()
  const demo=t.locator('.actions a[href="#examples"]')
  if(mobile)await demo.tap()
  else await demo.click()
  assert.equal(new URL(t.url()).hash,'#examples')
  for(const i of [0,1,2]){
   const choice=t.locator('.task-picker button').nth(i)
   if(mobile)await choice.tap()
   else await choice.click()
   const panel=t.locator('#task-'+i)
   assert.equal(await t.locator('.sheet-demo:visible').count(),1)
   assert.equal(await choice.getAttribute('aria-pressed'),'true')
   await panel.locator('summary').first().click()
   const fields=panel.locator('[data-alternate]')
   const initial=await fields.allInnerTexts()
   const scenario=panel.getByRole('switch')
   await scenario.check()
   const after=await fields.allInnerTexts()
   assert.equal(after.length,3)
   assert.ok(after.every((s,j)=>s&&s!==initial[j]))
   await checkWidth()
   assert.ok(await panel.locator('.removed del').isVisible())
   await scenario.uncheck()
   assert.ok(await panel.locator('mark').isVisible())
   assert.ok(!await panel.locator('.removed').isVisible())
   assert.deepEqual(await fields.allInnerTexts(),initial)
  }
  await t.locator('.task-picker button').last().press('ArrowRight')
  assert.ok(await t.locator('#task-0').isVisible())
  if(mobile){
   await t.locator('.phone-jump').tap()
   assert.equal(await t.locator('.fold-open').getAttribute('aria-expanded'),'true')
  }
  await t.locator('.copy-rule').click()
  const prompt=width===320?await t.locator('.manual-copy').inputValue():await t.evaluate(()=>window.copied)
  for(const phrase of ['Friday','Saturday','Sunday','approved support policy'])assert.ok(prompt.includes(phrase))
  for(const i of [0,1]){
   await t.locator('.practice-page fieldset button').nth(i).click()
   assert.equal(await t.locator('.practice-page fieldset button[aria-pressed=true]').count(),1)
   assert.ok(await t.locator('.key p').first().isVisible())
   assert.match(await t.locator('.verdict').innerText(),i?/Right call/:/Wait/)
   await checkWidth()
  }
  if(width===1440){
   const pdf=await t.pdf({format:'A4',preferCSSPageSize:true})
   assert.equal(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g).length,1)
   await t.emulateMedia({media:'print'})
   assert.ok(await t.locator('.paper-answer').isVisible())
   assert.ok(await t.locator('.paper-answer h4').isVisible())
   await t.emulateMedia({media:'screen'})
  }
  for(const summary of await t.locator('.answers summary').all())await summary.click()
  assert.equal(await t.locator('.answers details[open]').count(),6)
  await checkWidth()
  assert.equal(await t.locator('.close-setup .btn-arrow').getAttribute('href'),'https://cal.id/rahulvk/show-us-one-job')
  assert.equal(await t.locator('.theme').count(),0)
  assert.equal(await t.getAttribute('html','data-theme'),'light')
  await t.close()
  console.log(width,'passed')
 }
 const plain=await browser.newPage({javaScriptEnabled:false})
 await plain.goto(url)
 assert.equal(await plain.locator('.sheet-demo:visible').count(),3)
 assert.equal(await plain.locator('.scenario:visible').count(),0)
 assert.equal(await plain.locator('.exception:visible').count(),3)
 assert.deepEqual(issues,[])
 console.log('Static fallback passed')
}finally{await browser.close()}
