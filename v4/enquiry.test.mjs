import {email} from './footer.mjs'
// Forms, thank-you page, consent, phone button and launch build. Every outside request is faked: nothing is sent or saved.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync,existsSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='http://127.0.0.1:4174'
const browser=await chromium.launch({channel:'chrome'})
const sent=[];let fail=false
async function open(width=1280,connected=true){
 const context=await browser.newContext({viewport:{width,height:800},baseURL:base,isMobile:width<760,hasTouch:width<760})
 await context.route(url=>url.origin!==base,route=>{
  const r=route.request(),url=r.url()
  if(r.method()==='POST')sent.push([url,r.postDataJSON()])
  if(r.method()==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}})
  if(url.includes('fake.supabase'))return route.fulfill({status:fail?500:201,headers:{'access-control-allow-origin':'*'},body:''})
  if(url.includes('web3forms'))return route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},json:{success:true}})
  return route.abort()
 })
 const js=readFileSync('dist-v4/enquiry.js','utf8').replace(/const base='[^']*',key='[^']*',alertKey='[^']*'/,connected?"const base='https://fake.supabase.co',key='k',alertKey='a'":"const base='',key='',alertKey=''")
 await context.route('**/enquiry.js*',r=>r.fulfill({contentType:'text/javascript',body:js}))
 return context.newPage()
}
const fill=async(p,message)=>{
 await p.fill('[name=message]',message);await p.fill('[name=first_name]','Test');await p.fill('[name=company_name]','Test Lets');await p.fill('[name=email]','test@example.com')
}
let p=await open()
for(const [path,service] of [['/industries/property-managers/','Free sample: property manager'],['/industries/wedding-venues/','Free sample: wedding venue'],['/contact/?topic=missed-call-recovery',/^One job \(missed calls\)/i]]){
 sent.length=0
 await p.goto(path)
 await fill(p,'The tap drips.')
 if(path.includes('wedding'))await p.fill('[name=prices]','From 100')
 await p.click('.enquiry button')
 await p.waitForURL('**/thank-you/')
 const [save,alert]=sent
 assert.equal(save[0],'https://fake.supabase.co/rest/v1/form_submissions')
 assert.equal(save[1].source,'contact_form')
 assert.match(save[1].data.service,service instanceof RegExp?service:new RegExp(service))
 assert.match(save[1].data.message,/The tap drips/)
 if(path.includes('wedding'))assert.match(save[1].data.message,/From 100/)
 assert.ok(!('company_fax' in save[1].data))
 assert.match(alert[0],/web3forms/);assert.doesNotMatch(JSON.stringify(alert[1]),/tap drips/)
}
// Contact: the whole form, button included, sits on the first screen. Nothing to scroll past.
for(const [w,h] of [[390,760],[360,640],[1366,768]]){
 const c=await open(w);await c.setViewportSize({width:w,height:h});await c.goto('/contact/?topic=missed-call-recovery')
 const box=await c.locator('.enquiry button').boundingBox();assert.ok(box.y+box.height<=h,w+' contact button at '+box.y)
 assert.equal(await c.locator('.paper').count(),0);assert.doesNotMatch(await c.innerText('body'),/24 hours/)
}
// A failed send keeps the text and lets them try again.
fail=true;await p.goto('/contact/');await fill(p,'Keep this');await p.click('.enquiry button')
await p.waitForFunction(()=>document.querySelector('.form-status').textContent.includes('didn’t send'))
assert.equal(await p.inputValue('[name=message]'),'Keep this');assert.ok(await p.isEnabled('.enquiry button'));assert.ok(p.url().endsWith('/contact/'))
// Empty and robot entries send nothing.
fail=false;sent.length=0;await p.reload();await p.click('.enquiry button');await fill(p,'x');await p.evaluate(()=>document.querySelector('[name=company_fax]').value='bot');await p.click('.enquiry button');await p.waitForTimeout(300)
assert.equal(sent.length,0)
p=await open(1280,false);await p.goto('/contact/');await fill(p,'x');await p.click('.enquiry button')
assert.ok((await p.innerText('.form-status')).includes(email))
// Consent: silent here by default, asks on request, and never loads Google on this computer.
await p.goto('/');assert.equal(await p.locator('.consent').count(),0)
await p.goto('/?consent=1');await p.waitForSelector('.consent');await p.click('.consent [value=no]');await p.reload();assert.equal(await p.locator('.consent').count(),0)
await p.goto('/legal/cookies/');await p.click('[data-consent]');await p.click('.consent [value=yes]');assert.equal(await p.locator('script[src*=googletagmanager]').count(),0)
// Where Essential only is on the first screen it looks the same as Accept all, and phones see the page before the question.
p=await open(1280);await p.goto('/?consent=gb')
await p.waitForSelector('.consent');const looks=await p.locator('.consent div button').evaluateAll(all=>all.map(b=>{const c=getComputedStyle(b),r=b.getBoundingClientRect();return [c.backgroundColor,c.color,c.font,Math.round(r.width),Math.round(r.height)].join()}))
assert.equal(looks.length,2);assert.equal(looks[0],looks[1])
// US and India: Decline sits under More options, and nothing loads from Google until someone accepts.
p=await open(1280);await p.goto('/?consent=us');await p.waitForSelector('.consent')
assert.deepEqual(await p.locator('.consent button').allInnerTexts(),['Accept all','More options'])
await p.click('.consent [value=options]');assert.deepEqual(await p.locator('.consent button').allInnerTexts(),['Accept all','Decline optional'])
await p.click('.consent [value=no]');await p.goto('/?consent=us');await p.waitForTimeout(300);assert.equal(await p.locator('.consent').count(),0)
p=await open(390);await p.goto('/?consent=1');assert.equal(await p.locator('.consent').count(),0)
await p.evaluate(()=>scrollTo(0,300));await p.waitForSelector('.consent');await p.click('.consent [value=no]')
await p.goto('/?consent=1');await p.waitForTimeout(5400);assert.equal(await p.locator('.consent').count(),0)
// Phone button: hidden at the top, shown after the first screen, gone beside the form and the footer.
p=await open(390)
for(const path of ['/','/services/','/solutions/missed-call-recovery/','/industries/wedding-venues/']){
 await p.goto(path);const on=()=>p.locator('.stick.on').count()
 assert.equal(await on(),0,path+' top')
 await p.evaluate(()=>scrollTo(0,document.querySelector('h1').getBoundingClientRect().bottom+500));await p.waitForSelector('.stick.on')
 await p.evaluate(()=>document.querySelector('.end').scrollIntoView());await p.waitForSelector('.stick:not(.on)',{state:'attached'})
 if(path.includes('wedding')){await p.evaluate(()=>document.querySelector('.enquiry').scrollIntoView());await p.waitForTimeout(200);assert.equal(await on(),0)}
}
// Every page: breadcrumb, own share picture, business details, sensible lengths.
for(const [,url] of readFileSync('dist-v4/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)){
 const path=new URL(url).pathname,html=readFileSync('dist-v4'+path+'index.html','utf8')
 if(path!=='/')assert.equal(html.match(/class="crumbs"/g)?.length,1,path)
 const share=html.match(/og:image" content="https:\/\/a2baitech.com([^"?]+)/)[1]
 assert.ok(existsSync('dist-v4'+share),share);if(!path.startsWith('/legal/')&&path!=='/')assert.notEqual(share,'/share/home.jpg',path)
 assert.match(html,/"@type":"ProfessionalService"/)
 const sites=JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])['@graph'].filter(x=>x['@type']==='WebSite').map(x=>x.name+' '+x.url)
 assert.deepEqual(sites,path==='/'?['A2B AI Technologies https://a2baitech.com/']:[],path+' site name')
 assert.ok(html.match(/<title>(.*?)</)[1].length<=66,path+' title');const d=html.match(/name="description" content="([^"]*)/)[1].length;assert.ok(d>=50&&d<=165,path+' description '+d)
}
assert.ok(!readFileSync('dist-v4/sitemap.xml','utf8').includes('thank-you'))
if(existsSync('dist-live')){
 const live=f=>readFileSync('dist-live/'+f,'utf8')
 assert.match(live('robots.txt'),/Sitemap: https:\/\/a2baitech\.com\/sitemap\.xml/);assert.doesNotMatch(live('robots.txt'),/Disallow: \/\n/)
 assert.doesNotMatch(live('index.html'),/noindex/);assert.match(live('thank-you/index.html'),/noindex/);assert.match(live('404.html'),/noindex/)
 assert.doesNotMatch(live('_headers'),/\n\/\*\n  X-Robots/);assert.doesNotMatch(live('legal/privacy/index.html'),/Draft for review/);assert.ok(!live('enquiry.js').includes('{{'))
}
await browser.close()
console.log('Forms, thank-you, consent, phone button, share pictures and launch build pass')
