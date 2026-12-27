// Films, page openings and one-screen homepage sections.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const base='http://127.0.0.1:4174'
const paths=[...readFileSync('dist-v4/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]).pathname)
const b=await chromium.launch({channel:'chrome'})
try{
 const issues=[]
 const queue=[...paths]
 await Promise.all([1,2,3,4].map(async()=>{
  const p=await b.newPage({reducedMotion:'reduce'})
  p.on('pageerror',e=>issues.push(p.url()+' '+e))
  while(queue.length){
   const path=queue.shift()
   await p.goto(base+path)
   await p.evaluate(()=>document.fonts.ready)
   for(const width of [320,390,820,1100,1440]){
    await p.setViewportSize({width,height:800})
    const bad=await p.evaluate(()=>{
     const out=[]
     if(document.documentElement.scrollWidth>innerWidth+1)out.push('page overflow')
     for(const el of document.querySelectorAll('.gift .chip,.sector-grid *,.trades .open *,.passes *,.library a *,.swap *,.case-list *,.built li *')){
      if(!el.offsetWidth||el.closest('.visually-hidden')||el.matches('.swap article'))continue // A and B stamps overhang their cards
      const r=el.getBoundingClientRect()
      if(r.right>innerWidth+1||r.left<-1||el.scrollWidth>el.clientWidth+3&&getComputedStyle(el).display!=='inline'&&el.clientWidth)out.push(el.tagName+' '+(el.innerText||'').slice(0,30))
     }
     return out
    })
    if(bad.length)issues.push([path,width,...bad.slice(0,3)].join(' | '))
   }
   const legal=path.startsWith('/legal/')
   if(path!=='/'&&!legal&&!await p.locator('.lead,.setup-hero').first().locator('.gift,.sector-grid,img,.talk-form').count())issues.push('No visual: '+path)
  }
 }))
 assert.deepEqual(issues,[])
 console.log('Checked openings and widths on',paths.length,'pages')
 const p=await b.newPage()
 // Laptops only: phones get room to breathe, so their sections may run past one screen.
 for(const [width,height] of [[1440,900],[1366,768]]){
  await p.setViewportSize({width,height})
  await p.goto(base+'/')
  await p.evaluate(()=>document.fonts.ready)
  for(const id of ['services','trades','resources','clients']){
   const tall=await p.locator('#'+id).evaluate(el=>el.offsetHeight)
   assert.ok(tall<=height,`#${id} is ${tall}px on a ${width}x${height} screen`)
  }
 }
 for(const [path,seconds] of [['/',57]]){
  await p.goto(base+path)
  await p.locator('.play').first().press('Enter')
  await p.waitForFunction(()=>document.querySelector('.melvin video').currentTime>.3)
  const state=await p.locator('.melvin video').first().evaluate(v=>[v.duration,v.controls,v===document.activeElement])
  assert.ok(Math.abs(state[0]-seconds)<1.5,path+' '+state[0])
  assert.deepEqual(state.slice(1),[true,true])
 }
 const phone=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const time=page=>page.frames().find(f=>f.url().includes('youtube-nocookie.com/embed/')&&f.parentFrame()===page.mainFrame())?.evaluate(()=>{const v=document.querySelector('video');return v&&!v.paused&&!v.muted?v.currentTime:0}).catch(()=>0)
 for(const [slug,id] of [['seo-reporting','BQ773pWb5yk'],['brand-image-system','ipdADlClD0I'],['sacred-text-publishing','fcWQ85Lw1CQ']])await Promise.all([p,phone].map(async page=>{
  if(page===p)await p.mouse.move(0,0)
  await page.goto(base+'/case-studies/'+slug+'/')
  if(page===p)assert.equal(await p.locator('iframe').count(),0,'YouTube waits for the pointer: '+slug)
  await(page===phone?page.locator('.watch').tap():page.locator('.watch').click())
  assert.ok((await page.locator('.film iframe').getAttribute('src')).includes('youtube-nocookie.com/embed/'+id),slug)
  let at=0
  for(let i=0;i<60&&!(at>.2);i++){await page.waitForTimeout(250);at=await time(page)||0}
  assert.ok(at>.2,'one click plays with sound: '+slug)
  assert.ok(await page.locator('.watch').isHidden(),'the cover goes once the film runs: '+slug)
 }))
 await phone.close()
 await p.goto(base+'/case-studies/')
 const covers=p.locator('.case-list .watch')
 assert.equal(await covers.count(),3)
 await covers.first().click()
 await p.waitForFunction(()=>document.querySelector('.case-list .watch').hidden)
 await covers.last().click()
 await p.waitForFunction(()=>[...document.querySelectorAll('.case-list .watch')].at(-1).hidden)
 assert.equal(await p.locator('.case-list .watch:visible').count(),2,'one film at a time')
 assert.ok((await p.locator('.case-list article').last().locator('iframe').getAttribute('src')).includes('fcWQ85Lw1CQ'))
 await p.setViewportSize({width:1440,height:900})
 await p.goto(base+'/')
 const panels=p.locator('.trades article')
 await panels.first().scrollIntoViewIfNeeded()
 for(const i of [2,0,3,1]){
  await panels.nth(i).hover()
  await p.waitForTimeout(600)
  assert.deepEqual(await panels.evaluateAll(all=>all.map(x=>x.classList.contains('open'))),[0,1,2,3].map(n=>n===i))
  assert.ok(await panels.nth(i).locator('a').isVisible())
  assert.equal(await panels.nth(i).locator('button').getAttribute('aria-expanded'),'true')
 }
 await p.waitForFunction(()=>document.querySelector('.trades .open video')?.currentTime>.2)
 assert.ok(await p.evaluate(()=>['services','trades','examples','resources','clients'].every((id,i,all)=>!i||document.getElementById(all[i-1]).compareDocumentPosition(document.getElementById(id))&4)))
 const touch=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 await touch.goto(base+'/')
 await touch.locator('.trades button').nth(2).tap()
 await touch.waitForTimeout(500)
 assert.ok(await touch.locator('.trades article').nth(2).locator('a').isVisible())
 const plain=await b.newPage({javaScriptEnabled:false})
 await plain.goto(base+'/')
 assert.equal(await plain.locator('.trade-body a:visible').count(),4)
 await plain.goto(base+'/case-studies/seo-reporting/')
 assert.equal(await plain.locator('video[controls]').count(),1)
 assert.equal(await plain.locator('.watch').getAttribute('href'),'https://www.youtube.com/watch?v=BQ773pWb5yk')
 for(const [old,now] of [['visual-brand-intelligence','brand-image-system/'],['image-generation','brand-image-system/'],['knowledge-agent',''],['medical-consultation',''],['reddit-youtube','']])
  assert.equal((await fetch(base+'/case-studies/'+old+'/')).url,base+'/case-studies/'+now)
 console.log('One-screen sections, films, script fallback and old case study addresses passed')
}finally{await b.close()}
