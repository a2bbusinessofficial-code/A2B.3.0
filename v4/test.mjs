import {email} from './footer.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {workflows} from './workflows.mjs'
import {socials} from './footer.mjs'
const base='http://127.0.0.1:4174'
const paths=[...readFileSync('dist-v4/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]).pathname)
const titles=new Set(),descriptions=new Set(),issues=[]
for(const path of paths){
 const res=await fetch(base+path)
 assert.equal(res.status,200,path)
 const html=await res.text()
 assert.doesNotMatch(html, /class="[^"]*\b(?:eyebrow|home-svc-label|small-label)\b/,path)
 assert.doesNotMatch(html,/street-van|class="call-flow"/,path)
 if(path!=='/'&&!/^\/case-studies\/./.test(path))assert.doesNotMatch(html,/<video/,path)
 assert.doesNotMatch(html,/<video[^>]*autoplay/,path)
 if(path!=='/')assert.doesNotMatch(html,/data-motion=|<canvas/,path)
 assert.equal(html.match(/<h1\b/g)?.length,1,path)
 const footer=html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1]
 assert.ok(footer?.includes('href="mailto:'+email+'"'),path)
 for(const [name,url] of socials){
  assert.ok(footer.includes(`href="${url}"`)&&footer.includes(`aria-label="A2B on ${name} (`),path+' '+name)
 }
 assert.ok(html.includes('rel="canonical" href="https://a2baitech.com'+path+'"'),path)
 for(const [set,re] of [[titles,/<title>(.*?)<\/title>/],[descriptions,/name="description" content="([^"]+)"/]]){
  const value=html.match(re)[1]
  if(set.has(value))issues.push('duplicate '+value)
  set.add(value)
 }
 for(const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(ref.startsWith('#')&&!html.includes('id="'+ref.slice(1)+'"'))issues.push([path,ref])
  if(!ref.startsWith('/'))continue
  const url=decodeURI(new URL(ref,base).pathname)
  if(!paths.includes(url)&&!existsSync('dist-v4'+url))issues.push([path,ref])
 }
}
for(const w of workflows){
 const res=await fetch(base+'/downloads/'+w.file)
 assert.match(res.headers.get('content-type'),/json/)
 assert.deepEqual(await res.json(),w.data)
}
assert.equal((await fetch(base+'/unknown/')).status,404)
for(const [old,path] of [['/service.html','/services/'],['/clinic-booking-recovery','/industries/clinics/']]){
 const res=await fetch(base+old+'?utm_source=test')
 assert.equal(res.url,base+path+'?utm_source=test')
}
console.log('Crawled',paths.length,'pages, 38 files, redirects and 404',issues.slice(0,8))
const b=await chromium.launch({channel:'chrome',args:['--disable-webgl']})
try{
 const t=await b.newPage({reducedMotion:'reduce'})
 t.on('pageerror',e=>issues.push(String(e)))
 t.on('response',r=>{if(r.status()>=400)issues.push(r.url())})
 const go=path=>t.goto(base+path)
 const click=s=>t.locator(s).first().click({timeout:4000})
 const at=async w=>{
  await t.setViewportSize({width:w,height:w<500?780:920})
  await t.evaluate(()=>document.fonts.ready)
  const groups=t.locator('.foot-grid .fold-title')
  // The page rearranges on the frame after a resize.
  await t.waitForFunction(n=>document.querySelectorAll('.foot-grid .fold-title').length===n,w<=760?4:0,{timeout:5000})
  // Groups start folded at the first phone width and stay as the visitor left them at the next.
  if(w===320)assert.equal(await t.locator('.foot-grid>nav a:visible').count(),0,t.url()+' folded footer at '+w)
  for(const g of await groups.all())if(await g.getAttribute('aria-expanded')==='false')await g.click()
  assert.equal(await t.locator('.foot-grid>nav a:visible').count(),19,t.url()+' footer at '+w)
  assert.ok(await t.locator('.profiles a').evaluateAll(links=>links.length===5&&links.every(a=>
   a.offsetWidth>=44&&a.offsetHeight>=44&&a.target==='_blank'&&a.relList.contains('noopener')
  )),t.url()+' social links at '+w)
  const over=await t.evaluate(()=>[...document.querySelectorAll('header a,header button,h1,h2,h3,.lead p,.btn-arrow,.slice,.directory a,.walk,footer a')].filter(el=>el.offsetWidth&&el.getBoundingClientRect().right>innerWidth+2).map(el=>el.innerText.slice(0,40)))
  if(over.length||await t.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))issues.push([t.url(),w,...over])
 }
 for(const path of ['/','/industries/clinics/','/workflows/','/workflows/03-fast-real-estate-agent/','/guides/reporting-periods/','/solutions/appointment-recovery/','/assessment/']){
  await go(path)
  for(const w of [320,390,768,1024,1181,1280,1440])await at(w)
 }
 console.log('Responsive sample',issues.slice(0,10))
 await go('/industries/')
 await t.locator('.foot-base a[href="#top"]').press('Enter')
 await t.waitForFunction(()=>location.hash==='#top'&&scrollY===0)
 await t.locator('.foot-grid a[href="/industries/clinics/"]').press('Enter')
 await t.waitForURL('**/industries/clinics/')
 assert.equal(await t.locator('.foot-grid a[aria-current="page"]').getAttribute('href'),'/industries/clinics/')
 await go('/')
 await at(390)
 await click('.open-nav')
 await t.keyboard.press('Escape')
 assert.ok(await t.locator('.open-nav').evaluate(el=>el===document.activeElement))
 assert.equal(await t.locator('main canvas:visible,.walk,.visual,.places,[data-choice],[data-step]').count(),0)
 assert.equal(await t.locator('.choice [aria-pressed]:visible').count(),3)
 assert.equal(await t.locator('.belt').evaluate(el=>getComputedStyle(el).animationName),'none')
 assert.ok(await t.locator('.still-copy').isVisible())
 assert.equal(await t.locator('.theme').count(),0)
 const theme=await t.getAttribute('html','data-theme')
 await go('/industries/')
 await click('.field-links a[href="/industries/clinics/"]')
 await click('.lead a[href="/assessment/?industry=clinics"]')
 await t.waitForURL('**/assessment/**')
 assert.equal(await t.getAttribute('html','data-theme'),theme)
 assert.equal(await t.innerText('#questions [aria-pressed=true]'),'Clinic')
 for(const n of [1,4,5,2])await t.locator('#questions button').nth(n).click()
 assert.equal(await t.locator('#questions h3').count(),3)
 assert.match(await t.innerText('#questions h3:first-of-type'),/Appointment/)
 await t.reload()
 assert.equal(await t.getAttribute('html','data-theme'),'light')
 const download=t.waitForEvent('download')
 await click('#questions button')
 assert.equal((await download).suggestedFilename(),'A2B-opportunities.txt')
 await t.getByText('← Back',{exact:true}).click()
 await t.getByText('Start again',{exact:true}).click()
 for(const n of [4,5,5,3])await t.locator('#questions button').nth(n).click()
 assert.match(await t.innerText('#questions'),/Review a recent task/)
 await go('/workflows/')
 await t.fill('#find','callback')
 assert.equal(await t.locator('.library a:visible').count(),3)
 await t.fill('#find','CALLBACK 21')
 assert.equal(await t.locator('.library a:visible').count(),1)
 await click('.library a:visible')
 const file=t.waitForEvent('download')
 await click('[download]')
 assert.match((await file).suggestedFilename(),/^21-/)
 console.log('Menu, keyboard, theme, assessment, report and template interactions passed')
 await go('/assessment/')
 const combinations=await t.evaluate(()=>{
  const panel=document.querySelector('#questions')
  const offers=JSON.parse(document.querySelector('#options').textContent)
  let count=0
  panel.querySelector('button:last-child').click()
  for(let sector=0;sector<5;sector++)for(let task=0;task<6;task++)for(let tool=0;tool<6;tool++)for(let goal=0;goal<4;goal++){
   for(const id of [sector,task,tool,goal])panel.querySelectorAll('button')[id].click()
   const results=[...panel.querySelectorAll('h3')].map(el=>el.textContent.slice(3))
   if(new Set(results).size!==3||task<5&&!results[0].startsWith(offers[task].title)||panel.textContent.includes('undefined'))throw Error('Invalid results '+[sector,task,tool,goal])
   count++
   panel.querySelector('button:last-child').click()
  }
  return count
 })
 assert.equal(combinations,720)
 console.log('720 assessment paths passed')
 await t.emulateMedia({reducedMotion:'no-preference',colorScheme:'dark'})
 await t.setViewportSize({width:1440,height:900})
 await go('/')
 await t.evaluate(()=>localStorage.setItem('a2b-theme','dark'))
 await t.reload()
 assert.equal(await t.getAttribute('html','data-theme'),'light')
 const belt=t.locator('.belt')
 assert.equal(await belt.locator('ul').count(),2)
 const position=()=>belt.evaluate(el=>getComputedStyle(el).transform)
 // Off screen the strip rests; in view it moves.
 await t.evaluate(()=>scrollTo({top:document.body.scrollHeight,behavior:'instant'}))
 await t.locator('.belt.away').waitFor({state:'attached'})
 assert.equal(await belt.evaluate(el=>getComputedStyle(el).animationPlayState),'paused')
 await t.locator('.ribbons').scrollIntoViewIfNeeded()
 await t.locator('.belt:not(.away)').waitFor()
 const start=await position()
 await t.waitForTimeout(250)
 assert.notEqual(await position(),start)
 await t.locator('.ribbons').hover()
 assert.equal(await belt.evaluate(el=>getComputedStyle(el).animationPlayState),'paused')
 await t.mouse.move(0,0)
 await t.locator('.ribbons').focus()
 assert.equal(await belt.evaluate(el=>getComputedStyle(el).animationPlayState),'paused')
 await t.locator('.ribbons').blur()
 for(const f of [.05,.5,.96,.5,.05]){
  await t.evaluate(f=>{
   const el=document.querySelector('#examples')
   window.scrollTo({top:el.getBoundingClientRect().top+scrollY+f*(el.offsetHeight-innerHeight),behavior:'instant'})
  },f)
  await t.waitForTimeout(600)
  const states=await t.locator('.chapters>div').evaluateAll(nodes=>nodes.map(n=>Number(getComputedStyle(n).opacity)))
  assert.ok(states[f===.05?0:f===.5?1:2]>.9,String(states))
 }
 const blocked=await b.newPage({javaScriptEnabled:false,viewport:{width:320,height:650}})
 await blocked.goto(base+'/')
 assert.ok(await blocked.locator('.choice').isHidden())
 assert.match(await blocked.innerText('#example'),/Shall I book you in/)
 assert.ok(await blocked.locator('.still-copy').isVisible())
 assert.equal(await blocked.locator('.passes a[href^="/workflows/"]').count(),3)
 const noStorage=await b.newPage()
 await noStorage.addInitScript(()=>{for(const key of ['localStorage','sessionStorage'])Object.defineProperty(window,key,{get(){throw Error('storage unavailable')}})})
 await noStorage.goto(base+'/assessment/')
 for(const n of [0,1,1,2])await noStorage.locator('#questions button').nth(n).click({timeout:4000})
 assert.equal(await noStorage.locator('#questions h3').count(),3)
 console.log('Logo motion, reporting scroll in both directions, disabled scripts and unavailable storage passed')
 assert.deepEqual(issues,[])
}finally{await b.close()}
