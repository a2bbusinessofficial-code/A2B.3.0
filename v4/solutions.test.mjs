import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {offers,industries} from './content.mjs'

const b=await chromium.launch({channel:'chrome'})
const issues=[]
try{
 for(const width of [320,390,768,1180,1181,1440]){
  const phone=width<800, compact=width<=1180
  const tab=await b.newPage({baseURL:'http://127.0.0.1:4174',viewport:{width,height:850},hasTouch:phone,reducedMotion:width===320?'reduce':'no-preference'})
  tab.setDefaultTimeout(6500)
  tab.on('pageerror',e=>issues.push(e.message))
  await tab.goto('/solutions/')
  await tab.evaluate(()=>document.fonts.ready)
  const check=async()=>assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width))
  await check()
  assert.equal(await tab.locator('.assigned').evaluate(el=>getComputedStyle(el).animationName),width===320?'none':'answer-task')
  if(compact){
   await tab.click('.open-nav')
   await tab.locator('#drawer summary').press('Enter')
   assert.equal(await tab.locator('#drawer details a:visible').count(),4)
   await tab.keyboard.press('Escape')
  }else{
   for(const path of ['/','/solutions/']){
    await tab.goto(path)
    await tab.hover('.explore>a')
    assert.equal(await tab.locator('#shortcuts a:visible').count(),10)
    await tab.hover('#shortcuts a:last-child >> nth=0')
    assert.ok(await tab.evaluate(()=>{
     const box=document.querySelector('#shortcuts').getBoundingClientRect()
     return box.left>=0&&box.right<=innerWidth&&box.bottom<innerHeight
    }))
    await tab.keyboard.press('Escape')
    assert.ok(await tab.locator('#shortcuts').isHidden())
    await tab.locator('.explore button').press('Enter')
    await tab.keyboard.press('Tab')
    assert.equal(await tab.evaluate(()=>document.activeElement.pathname),offers[0].path)
    await tab.keyboard.press('Escape')
    assert.ok(await tab.evaluate(()=>document.activeElement.matches('.explore button')))
   }
  }
  for(const [i,offer] of offers.entries()){
   if(phone)await tab.selectOption('.compare select',String(i))
   else await tab.locator('.choose-list button').nth(i).press('Space')
   const active=tab.locator('.compare article:visible')
   assert.equal(await active.locator('a').getAttribute('href'),offer.path)
   const summaries=active.locator('summary')
   assert.equal(await summaries.count(),2)
   for(const el of await summaries.all())phone?await el.tap():await el.press('Enter')
   assert.equal(await active.locator('details[open]').count(),2)
   assert.ok((await active.innerText()).includes(offer.needs))
   await check()
  }
  if(compact){
   await tab.click('.open-nav')
   await tab.click('#drawer details a:nth-of-type(2)')
  }else{
   await tab.hover('.explore>a')
   await tab.click('#shortcuts a[href="/industries/clinics/"]')
  }
  assert.equal(new URL(tab.url()).pathname,industries[1].path)
  await tab.close()
  console.log(width,'passed')
 }
 const plain=await b.newPage({javaScriptEnabled:false})
 await plain.goto('http://127.0.0.1:4174/solutions/')
 assert.equal(await plain.locator('.compare article:visible').count(),5)
 assert.deepEqual(issues,[])
 console.log('Navigation, scenarios and static fallback passed')
}finally{await b.close()}
