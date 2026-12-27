import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const url='http://127.0.0.1:4174/solutions/missed-call-recovery/'
const b=await chromium.launch({channel:'chrome'})
const errors=[]
try {
 for(const width of [320,390,768,820,821,1024,1280,1440]){
  const mobile=width<=390
  const t=await b.newPage({viewport:{width,height:mobile?844:900},hasTouch:mobile,colorScheme:width===390||width===1280?'dark':'light',reducedMotion:mobile?'reduce':'no-preference'})
  t.setDefaultTimeout(6000)
  t.on('pageerror',e=>errors.push(e.message))
  t.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4174/')||r.method()!=='GET')errors.push(r.url())})
  t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  await t.goto(url)
  await t.evaluate(()=>document.fonts.ready)
  const check=async()=>{
   const overflow=await t.evaluate(()=>[...document.querySelectorAll('main :is(a,h1,h2,h3,button,summary,.call-art,.job,p,dd,blockquote)')].filter(el=>{
    const r=el.getBoundingClientRect()
    return r.width&&(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2&&el.clientWidth>0)
   }).map(el=>el.textContent.slice(0,40)))
   if(overflow.length)errors.push({width,overflow})
   assert.ok(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await check()
  const press=el=>mobile?el.tap():el.click()
  await press(t.locator('[href="#try"]'))
  assert.equal(new URL(t.url()).hash,'#try')
  const active=t.locator('.call-scene:visible')
  const picker=t.locator('.call-picker button')
  for(const [index,title] of ['Call Sam after 4 pm','Return Sam’s call','Check contact preferences','No callback needed'].entries()){
   await press(picker.nth(index))
   assert.equal(await active.count(),1)
   assert.equal(await picker.nth(index).getAttribute('aria-pressed'),'true')
   assert.equal(await active.locator('.job h3').innerText(),title)
   assert.match(await active.locator('.job-counts').innerText(),index<2?/1 text sent/:/No text sent/)
   assert.equal(await active.locator('blockquote').count(),[2,1,0,0][index])
   await check()
   if(index<2){
    if(mobile)assert.ok(await active.evaluate(el=>el.querySelector('.job').offsetTop<el.querySelector('.call-history').offsetTop))
    const opts=active.locator('.outcome div button')
    await press(opts.last())
    assert.match(await active.locator('[role=status]').innerText(),/still open/)
    await press(opts.first())
    assert.equal(await active.locator('[role=status]').innerText(),'Callback closed')
    await press(active.locator('.reset-call'))
    assert.equal(await active.locator('.job h3').innerText(),title)
   }else assert.equal(await active.locator('.outcome').count(),0)
  }
  await picker.last().press('ArrowRight')
  assert.equal(await active.getAttribute('id'),'call-0')
  if(mobile)await t.locator('.checks .fold-open').tap()
  for(const box of await t.locator('.checks input').all())await box.check()
  assert.equal(await t.locator('progress').getAttribute('value'),'6')
  await t.locator('.checks input').first().uncheck()
  assert.match(await t.locator('.test-progress span').innerText(),/^5 of 6/)
  for(const summary of await t.locator('.answers summary').all())await summary.click()
  assert.equal(await t.locator('.answers details[open]').count(),6)
  assert.equal(await t.locator('.templates a').count(),3)
  assert.equal(await t.locator('.close-setup .btn-arrow').getAttribute('href'),'https://cal.id/rahulvk/show-us-one-job')
  assert.equal(await t.locator('.theme').count(),0)
  assert.equal(await t.getAttribute('html','data-theme'),'light')
  await check()
  if(width===1440){
   const pdf=await t.pdf({format:'A4',preferCSSPageSize:true})
   assert.equal(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length,1)
   await t.emulateMedia({media:'print'})
   assert.equal(await t.locator('.checks label:visible').count(),6)
  }
  await t.close()
  console.log(width,'checked')
 }
 const plain=await b.newPage({javaScriptEnabled:false})
 await plain.goto(url)
 assert.equal(await plain.locator('.call-scene:visible').count(),4)
 assert.equal(await plain.locator('.call-picker:visible,.outcome:visible,.print-checks:visible').count(),0)
 assert.deepEqual(errors,[])
 console.log('Call scenarios, outcomes, print and static fallback passed')
}finally{await b.close()}
