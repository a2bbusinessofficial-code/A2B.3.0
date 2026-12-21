import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {workflows} from './workflows.mjs'
import {guides,offers} from './content.mjs'
const paths=Array.from(readFileSync('dist-v4/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g),m=>new URL(m[1]).pathname)
paths.push('/404.html')
const browser=await chromium.launch({channel:'chrome'})
const issues=[]
try{
 const tab=await browser.newPage({baseURL:'http://127.0.0.1:4174',reducedMotion:'reduce'})
 tab.setDefaultTimeout(5500)
 tab.on('pageerror',e=>issues.push(String(e)))
 for(const path of paths){
  await tab.goto(path)
  for(const width of [320,768,1440]){
   await tab.setViewportSize({width,height:900})
   const trouble=await tab.evaluate(async width=>{
    if(document.documentElement.dataset.theme!=='light'||document.querySelector('.theme'))throw Error('Expected light mode')
    await document.fonts.ready
    const err=[]
    if(document.documentElement.scrollWidth>width+1)err.push('overflow '+document.documentElement.scrollWidth)
    for(const el of document.querySelectorAll('.edition h1,.edition .lead .btn-arrow,.edition .object>div,.edition .reading a,.edition summary,.edition .reading button')){
     const box=el.getBoundingClientRect()
     if(box.width&&(box.left< -1||box.right>width+1))err.push(el.textContent.slice(0,40))
    }
    return err
   },width)
   if(trouble.length)issues.push([path,width,trouble])
  }
  if(path==='/about/'){
   assert.equal(await tab.locator('.people article').count(),4)
   await tab.locator('.our-photo img,.people img,.origin img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
  }
  if(await tab.locator('.picker').count()){
   const controls=tab.locator('.choose-list button')
   const count=await controls.count()
   assert.ok(count>=4)
   for(let i=0;i<count;i++){
    await controls.nth(i).press('Enter')
    assert.ok(await tab.locator('.picker article').nth(i).isVisible())
   }
   await tab.setViewportSize({width:320,height:700})
   for(let i=0;i<count;i++){
    await tab.selectOption('.picker select',String(i))
    assert.ok(await tab.locator('.picker article').nth(i).isVisible())
    assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
  }
  const w=workflows.find(w=>w.path===path)
  if(w){
   assert.equal(await tab.locator('.flow details').count(),w.data.nodes.filter(n=>!n.type.endsWith('stickyNote')).length)
   await tab.locator('.flow summary').first().press('Enter')
   assert.equal(await tab.locator('.flow details[open]').count(),1)
  }
  const options=tab.locator('.choices button')
  for(let i=0;i<await options.count();i++){
   await options.nth(i).press('Space')
   assert.equal(await tab.locator('.exercise article:visible').count(),1)
   assert.ok(await tab.locator('.exercise article').nth(i).isVisible())
  }
 }
 console.log('Checked',paths.length,'pages at 3 widths',issues)
 await tab.setViewportSize({width:390,height:844})
 await tab.emulateMedia({colorScheme:'dark',reducedMotion:'no-preference'})
 await tab.goto('/')
 assert.equal(await tab.locator('.theme').count(),0)
 assert.equal(await tab.locator('script[src*="three.min"],script[src*="precision.js"]').count(),0)
 assert.ok(await tab.locator('#examples .still-copy').isVisible())
 assert.equal(await tab.locator('#examples .sc-stage').evaluate(el=>getComputedStyle(el).position),'relative')
 assert.equal(await tab.locator('.field-links a').count(),4)
 await tab.evaluate(async()=>{
  for(let i=0;i<24;i++){
   window.scrollTo({top:document.body.scrollHeight*i/23,behavior:'instant'})
   await new Promise(requestAnimationFrame)
  }
 })
 assert.ok(await tab.locator('.end').evaluate(el=>el.getBoundingClientRect().top<innerHeight))
 await tab.goto('/workflows/')
 for(const [q,count] of [['reel #1',1],['missed calls',3],['nothing like this',0]]){
  await tab.fill('#find',q)
  assert.equal(await tab.locator('.library a:visible').count(),count)
 }
 await tab.click('#clear')
 await tab.selectOption('#kind','WAITLIST')
 assert.equal(await tab.locator('.library a:visible').count(),3)
 await tab.goto(guides[1].path)
 for(const el of await tab.locator('#checks input').all())await el.check()
 assert.match(await tab.innerText('#checks [role=status]'),/3 of 3/)
 await tab.emulateMedia({media:'print'})
 assert.ok(await tab.locator('#checks').isVisible())
 await tab.emulateMedia({media:'screen'})
 await tab.goto('/contact/?topic=appointment-recovery')
 for(const el of await tab.locator('.brief input').all())await el.fill('Test & review')
 await tab.click('.brief button')
 assert.match(decodeURIComponent(await tab.getAttribute('#draft a','href')),/appointment recovery.*Test & review/s)
 await tab.locator('.brief input').first().fill('Updated')
 assert.ok(await tab.locator('#draft').isHidden())
 const plain=await browser.newPage({javaScriptEnabled:false})
 await plain.goto('http://127.0.0.1:4174'+offers[4].path)
 assert.equal(await plain.locator('.exercise article:visible').count(),4)
 assert.deepEqual(issues,[])
 console.log('Passed scenarios, keyboard, filters, checklist, print, email preview and static fallback')
}finally{await browser.close()}
