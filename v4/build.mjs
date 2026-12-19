import {serviceGuide} from './services.mjs'
import {homeArt} from './studio.mjs'
import {solutions,callScene,flyout,sectors} from './solutions.mjs'
import {peopleAssets,peopleArt,about,chooser,route,closing} from './people.mjs'
import {scenario,flow,checklist,scene,hero} from './pages.mjs'
import {missedCalls} from './missed-calls.mjs'
import {reporting} from './reporting.mjs'
import {claude} from './claude.mjs'
import { build } from 'vite'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import {dirname} from 'node:path'
import {offers,services,industries,guides} from './content.mjs'
import {workflows} from './workflows.mjs'

const out='dist-v4', domain='https://a2b.services'
const read=p=>readFileSync(p,'utf8')
function put(file,body){
 const path=out+'/'+file
 mkdirSync(dirname(path),{recursive:true})
 writeFileSync(path,body)
}
const home=homeArt(read('v4/home.html'))
const style=['hero','homepage','classic-theme','classic','integrations','direction']
const assets=['home/scrollcraft.css','home/scrollcraft.js',...['inter-latin-wght-normal.woff2','urbanist-latin-wght-normal.woff2','script.woff2','script-LICENSE.txt','inter-LICENSE.txt','urbanist-LICENSE.txt'].map(f=>'home/'+f),
 ...style.map(f=>'studio/'+f+'.css'), ...['three.min.js','three-LICENSE.txt','precision.js',...['discover','gears','plan','connect','run'].map(n=>'b-'+n+'.png')].map(f=>'studio/'+f)]
// Keep V4 review output isolated from the legacy release and blog generator.
await build({configFile:false,appType:'mpa',build:{outDir:out,copyPublicDir:false,rollupOptions:{input:['admin/index.html','a2b/index.html']}}})
// Only ship marks used by this version. Legacy case media stays in the source repo.
const marks=new Set(['assets/favicon.ico','assets/logos/primarylogo-black.png','assets/logos/primarylogo-white.png','assets/logos/previewlogo-black.jpg','assets/logos/newlogo-black.png','googlefcf4923191a2f583.html'])
for(const [,src] of home.matchAll(/src="\/(assets\/[^"]+)"/g))marks.add(decodeURIComponent(src))
for(const photo of peopleAssets)marks.add(decodeURIComponent(photo.slice(1)))
for(const file of marks)put(file,readFileSync('public/'+file))
for(const file of assets){
 const source='scrollcraft/builds/'+file
 // The original hero reset stripped structural SVG transforms in reduced motion.
 put(file,file==='studio/hero.css'?read(source).replace('animation:none!important;transform:none!important','animation:none!important'):readFileSync(source))
}
for(const file of ['studio.css','solutions.css','mobile.css','pages.css','pages.js','site.css','site.js','home.js','assessment.js','claude.css','claude.js','reporting.css','reporting.js','missed-calls.css','missed-calls.js'])put(file,read('v4/'+file))
for(const w of workflows)put('downloads/'+w.file,JSON.stringify(w.data,null,2))
const links=[['Solutions','/solutions/'],['Services','/services/'],['Industries','/industries/'],['Work','/case-studies/'],['Free templates','/workflows/']]
const extra=[['Assessment','/assessment/'],['Guides','/guides/'],['Resources','/resources/'],['About','/about/'],['Contact','/contact/'],['FAQ','/faq/'],['Company','/company/'],['Privacy','/legal/privacy/'],['Terms','/legal/terms/'],['Cookies','/legal/cookies/']]
const cal='https://cal.id/a2b/'
const seo='/case-studies/seo-reporting/'
const logo='<a class="brand" href="/"><img src="/assets/logos/primarylogo-white.png" alt="A2B AI Technologies"></a>'
const anchors=items=>items.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')
const action=(url,text,attrs='')=>`<a class="btn-arrow" href="${url}" ${attrs}><span class="btn-label">${text}</span><span class="btn-icon" aria-hidden="true">${attrs.includes('download')?'↓':'→'}</span></a>`
const header=`<header class="wrap topbar">${logo}<nav aria-label="Main">${flyout}${anchors(links.slice(1))}</nav>
${action(cal,'Talk to our team','target="_blank" rel="noopener"').replace('class="btn-arrow"','class="talk btn-arrow"')}
<button class="open-nav" aria-label="Open menu" aria-controls="drawer">☰</button></header>`
const footer=`<dialog id="drawer" aria-label="Explore A2B"><form method="dialog"><button aria-label="Close menu">×</button></form>${anchors(links.slice(0,1))}<details><summary>Find your industry</summary>${sectors}</details>${anchors([...links.slice(1),...extra.slice(0,6)])}</dialog>
<footer class="end"><div class="wrap">${logo}<div>${anchors(links)}</div><div>${anchors(extra.slice(0,6))}</div><div>${anchors(extra.slice(6))}<a href="#top">Back to top ↑</a></div></div></footer>`
const urls=[]
const esc=t=>t.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')

const more=(url,t)=>`<a class="more" href="${url}">${t} ↗</a>`
const next=(item)=>more(item.path,item.title)
const reel=n=>next(workflows[n-1])
const block=(title,copy)=>`<section class="slice"><h2>${title}</h2><div><p>${copy}</p></div></section>`

const rows=arr=>`<div class="directory">${arr.map(o=>`<a href="${o.path}"><span>${o.pilot?'Pilot · ':''}${o.title}</span><p>${o.intro}</p><i aria-hidden="true">↗</i></a>`).join('')}</div>`
const book=action(cal,'Talk to our team')
const assess=action('/assessment/','Find my opportunities')
const browse=more('/workflows/','Browse free templates')
const places=home.match(/<svg class="places".*?<\/svg>/s)[0]
function page(path,title,intro,body='',opts={}){
 const front=path==='/', missing=path==='404.html'
 if(!missing)urls.push(path)
 const {art,visual,cta=assess,category,guide,solution}=opts
 const solutionFiles=solution?'<link rel="stylesheet" href="/claude.css">'+(solution==='claude'?'':'<link rel="stylesheet" href="/'+solution+'.css">')+'<script defer src="/'+solution+'.js"></script>':''
 const details=guide?'A2B team · 19 December 2026':path.startsWith('/legal/')?'Draft for review · 19 December 2026':''
 const canonical=domain+path
 const org={'@type':'Organization',name:'A2B AI Technologies',url:domain+'/',logo:domain+'/assets/logos/primarylogo-black.png'}
 const items=[['Home','/'],...(category?[category]:[]),[title,path]]
 const schema={'@context':'https://schema.org','@graph':[org,...(front?[]:[{'@type':'BreadcrumbList',itemListElement:items.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:domain+url}))}]),...(guide?[{'@type':'Article',headline:title,author:org,dateModified:'2026-12-19',mainEntityOfPage:canonical}]:[])]}
 const docTitle=esc(title+' | A2B AI Technologies')
 put(missing?path:path.slice(1)+'index.html',`<!doctype html><html lang="en" data-theme="light" id="top"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${docTitle}</title>
<meta name="description" content="${esc(intro)}"><meta property="og:title" content="${docTitle}"><meta property="og:description" content="${esc(intro)}"><meta property="og:image" content="${domain}/assets/logos/previewlogo-black.jpg">
${missing?'':`<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}"><script type="application/ld+json">${JSON.stringify(schema)}</script>`}
<link rel="icon" href="/assets/logos/newlogo-black.png">
<meta name="color-scheme" content="light">
${front?['/home/scrollcraft.css',...style.map(x=>'/studio/'+x+'.css')].map(src=>'<link rel="stylesheet" href="'+src+'">').join(''):'<link rel="stylesheet" href="/studio/classic-theme.css">'}
<link rel="stylesheet" href="/site.css">${solutionFiles}${front||solution?'':'<link rel="stylesheet" href="/pages.css"><script defer src="/pages.js"></script>'}<link rel="stylesheet" href="/mobile.css"><link rel="stylesheet" href="/solutions.css"><link rel="stylesheet" href="/studio.css"><noscript><style>
.topbar button,.steps,.walk-head,#fields,.story-track,.chapters{display:none!important}
.topbar .talk{margin-left:auto}
.still-copy{display:block!important}
#examples,#examples .sc-stage{height:auto!important;position:relative;padding-block:25px}
[data-sc-in]{opacity:1!important}
.belt{animation:none;width:max-content}.ribbons{overflow:auto}
</style></noscript></head><body class="${front?'journey':'inside'}">
<a class="skip" href="#content">Skip to content</a>
${solution?body:front?home.replace('{{header}}',header).replace('class="wrap hero"','class="wrap hero" id="content"'):`
<main class="edition"><div class="opening">${header}<div id="content"><div class="wrap lead"><div>
<h1>${hero(path,title)}</h1><p>${intro}</p>${cta}</div>${visual||scene(path,art,opts.reel)}</div>
</div></div><div class="paper"><div class="wrap reading">${body}${details?'<p class="byline">'+details+'</p>':''}</div></div>
</main>`}
<button type="button" class="motion-toggle" aria-label="Pause animations" hidden>Ⅱ</button>
${front||solution?footer:footer.replace('<footer class="end">','<footer class="end">'+closing(path,opts,action))}<script defer src="/site.js"></script>
${front?['home/scrollcraft.js','home.js'].map(s=>'<script defer src="/'+s+'"></script>').join(''):''}
</body></html>`)
}
page('/','Where does AI actually pay off in your business?','We find what slows your team down and build AI systems to handle it. Explore real tasks, get recommendations or talk to A2B.')
page('/solutions/','AI solutions for everyday business tasks','Compare five ways to handle missed calls, open quotes, cancellations, weekly reports and routine staff questions. See what your team still controls.',solutions(more,seo),{visual:callScene,cta:action('#choose','Find my solution')})
page(offers[0].path,'Claude team setup','Set up Claude for three weekly tasks with approved documents, live training, a playbook and a day-14 check-in.',claude({header,action,cal,illustration:read('v4/claude-stack.svg')}),{solution:'claude',category:links[0]})
page(offers[1].path,'Automated client reporting','Turn Search Console and GA4 figures into a scheduled draft for your analyst. Inspect a sample week and see what happens when data is missing.',reporting({header,action,cal,illustration:read('v4/report-envelope.svg')}),{solution:'reporting',category:links[0]})
page(offers[2].path,'Missed call recovery','See how a missed call becomes one assigned callback. Try repeat calls, answered calls and opt-outs in a one-line pilot for dispatch teams.',missedCalls({header,action,cal,illustration:read('v4/callback-phone.svg'),workflows}),{solution:'missed-calls',category:links[0]})
for(const o of offers.slice(3)){
 const appointment=o===offers[4]
 const intro=appointment?'A cancellation opens up an hour. See how reception can offer it to the waitlist and confirm one booking.':'Which quotes still deserve a follow-up? Give sales a short list and stop reminders as soon as someone replies.'
 const note=appointment?'This separate template uses the first yes. The pilot adds a calendar check and staff approval.':'This seasonal HVAC example needs your own exclusions and stop rules before use.'
 page(o.path,o.title,intro,scenario(o)+block('When it fits',o.fit)+block('What we build',o.scope)+
  block('What you’ll need',o.needs+'. '+o.review)+block('How we test it',o.test)+
  block('Try a related example',reel(o.reel)+'<br>'+note),
  {category:links[0],pilot:o,cta:action('#try','Try the example')})
}
page('/services/','AI services for business operations','Choose a task your team struggles with. See what we can build, what you’ll receive and when a simpler fix will do.',serviceGuide(more,seo),{art:'gears',cta:action('#choose','Find the right service')})
for(const s of services)page(s.path,s.title,s.intro,scenario(s)+route(s)+block('How it works',s.process)+block('What you get',s.delivery)+block('Go further',s===services[4]?next(guides[0]):next(offers[s.offer])),{category:links[1],art:s.art,cta:action('#try','Try an example')})
page('/industries/','Where does the work slow down?','See who picks up the next step when a call, appointment or report needs attention.',chooser(industries,more)+rows(industries),{art:'connect',cta:action('#choose','Explore industries')})
industries.forEach((o,i)=>{
 let j=0
 const visual=places.replace(/class="place( active)?"/g,()=>j++===i?'class="place active"':'class="place"')
 page(o.path,o.title,o.intro,scenario(o)+block('What connects',o.tools)+block('Related solution',o===industries[2]?next(services[1]):next(offers[o.offer]))+block(o.reels.length?'Free examples':'Reporting checklist',o.reels.length?o.reels.map(reel).join('<br>'):next(guides[1])+'<br>'+more(seo,'Read the reporting case')),{category:links[2],visual,cta:action('/assessment/?industry='+o.slug,'Find my opportunities')})
})
const story={path:seo,title:'A reporting draft in under 30 seconds',intro:'One analyst spent two to three working days preparing a report by hand. We connected the two sources and timed the journey from trigger to inbox.'}
page('/case-studies/','Client work','See how a reporting workflow changed the work an analyst did before a client review.',rows([story])+block('See the draft',next(offers[1]))+block('Check your own process',next(guides[1])),{art:'run',cta:more(seo,'Read the reporting case')})
page(seo,story.title,story.intro,scenario({path:seo})+block('What changed','An n8n workflow collected figures from Search Console and Google Analytics 4, prepared a draft and sent it to the analyst’s inbox.')+block('How to time your own report','Record when the workflow starts and when the draft arrives. Then measure the analyst’s review separately. Include corrections and missing data in that second figure.')+block('Try the same check',next(guides[1])+'<br>'+next(offers[1])),{category:links[3],art:'connect',cta:action('#try','Explore the timing')})
page('/guides/','Practical guides','Use a recent example to check a workflow before you put it into use.',rows(guides),{art:'plan',cta:browse})
for(const g of guides)page(g.path,g.title,g.intro,checklist(g.sections)+block('Next steps',next(offers[g.offer])+'<br>'+(g.reel?reel(g.reel):more(seo,'Read the reporting case'))),{guide:true,category:['Guides','/guides/'],cta:action('#checks','Use the checklist'),art:'plan'})
page('/resources/','Try a workflow','Start with a guide, download a template or check which task fits your team.',rows([{path:'/workflows/',title:'Free templates',intro:'Search 38 n8n workflows by task, trade or reel.'},{path:'/guides/',title:'Guides',intro:'Work through dates, duplicate calls and task selection.'},{path:'/assessment/',title:'Assessment',intro:'Get three suggestions without sharing contact details.'}]),{art:'discover',cta:browse})
const filters=[...new Set(workflows.map(w=>w.keyword))]
const library=`<div id="catalog"></div><div class="lookup" hidden><label for="find">Search by task, trade, keyword or reel number</label><input id="find" type="search" placeholder="Try CALLBACK, roofer or 21"><select id="kind" aria-label="Filter by keyword"><option value="">All keywords</option>${filters.map(f=>`<option>${f}</option>`).join('')}</select><button id="clear" type="button">Clear filters</button><div role="status"></div></div>
<div class="directory library">${workflows.map(w=>`<a href="${w.path}" data-id="${w.id}" data-kind="${w.keyword}" data-tags="${w.trade} ${w.tools}"><span>${w.id} / ${w.keyword}<small>${w.trade==='hvac'?'HVAC':w.trade}</small></span><p>${w.title}</p><i aria-hidden="true">↗</i></a>`).join('')}</div>`
page('/workflows/','Free n8n templates','Find the task you saw in a reel or browse all 38 examples. Each download includes setup notes. No signup needed.',library,{art:'connect',cta:more('#catalog','Find a template')})
for(const w of workflows)page(w.path,w.title,w.intro,
 flow(w)+block('What you’ll need','Use n8n with '+w.tools+'. Read the Setup note inside the file for required fields, permissions and sample values.')+
 block('Set up a safe test','Import the file into a test workspace and keep it inactive. Use fictional records, replace sample links and point messages only to accounts you control. Check contact permissions before any live use.')+
 block('What to check',w.test)+block('Testing limits','Imported inactive in n8n 2.50.8 on 17 December 2026. Live connections and delivery still need testing in your environment.')+
 block('Keep exploring',workflows.filter(x=>x!==w&&(x.keyword===w.keyword||x.trade===w.trade)).slice(0,3).map(next).concat(browse).join('<br>')),
 {category:links[4],reel:w,art:'connect',cta:action('/downloads/'+w.file,'Get the n8n template','download="'+w.file+'"')})
const recommendations=offers.map(({title,scope,review,needs,complexity,path,reel,pilot})=>({title,scope,review,needs,complexity,path,pilot,example:reel?workflows[reel-1].path:null}))
page('/assessment/','Find my opportunities','Answer four questions for three suggestions you can save. No email required.',
 `<div id="questions"><p>Enable JavaScript for personalised suggestions or browse the solutions below.</p>${rows(offers)}</div>
 <script type="application/json" id="options">${JSON.stringify(recommendations)}</script><script defer src="/assessment.js"></script>`,
 {cta:action('#questions','See my questions'),art:'discover'})
const faq=(q,a)=>`<details class="faq"><summary>${q}</summary><p>${a}</p></details>`
const mail=more('mailto:info@a2b.services','info@a2b.services')
page('/contact/','What does your team keep doing by hand?','Bring one recent example. We’ll trace where it slowed down and decide whether a small test makes sense.',
 `<div id="context"></div><section class="brief" hidden><h2>Prepare a short email</h2><p>Use a fictional example. You can review the draft here before opening your email app. Only you can send it.</p>
<form>${['What starts the task?','Where does it stall?','Who checks the result?'].map((t,i)=>`<label>${t}<input required pattern=".*\\S.*" maxlength="160" autocomplete="off" placeholder="${['A quote reaches its follow-up date','Two people contact the same customer','The sales lead'][i]}"></label>`).join('')}<button>Preview email</button></form><div id="draft" hidden><p></p><a class="more">Open in email app ↗</a></div></section>`+block('Before the call','Bring the names of the tools you use, who handles the next step and what a good outcome looks like. Leave out customer names, patient details, passwords and private files.')+
 block('Prefer email?',mail+'<br>Tell us what starts the task, where it gets stuck and who checks the result.')+block('Still choosing?',assess),{art:'plan',cta:action(cal,'Choose a meeting time')})
page('/about/','The team behind A2B','Four engineers in Kerala, India. We build tools that help your team follow up on enquiries, prepare reports and keep track of who needs to act next.',about(more,seo),{visual:peopleArt,cta:action('#people','Meet the founders')})
page('/company/','A2B AI Technologies','We build and maintain AI tools and workflows in Thiruvananthapuram, Kerala, India.',block('Business enquiries',mail)+block('Our work',more('/about/','Meet the team')+'<br>'+more('/services/','Explore our services'))+block('Working with A2B',more('/faq/','Project questions')+more('/legal/privacy/','How we handle information')),{art:'connect',cta:book})
page('/faq/','Questions before a call','What to bring, how we scope a project and what happens after delivery.',
 faq('Do I need to choose a tool?','No. Show us a task and what your team uses today. We check what those tools can share before suggesting a change.')+faq('What determines the price?','The number of systems, data quality, approval steps and support needs shape the scope. We agree a price and schedule with you before implementation.')+faq('Can we test first?','Yes. Pick a small example, include an exception and compare the output with the manual process before switching over.')+faq('Can you maintain an existing build?','Yes. Bring a recent failed run and the last step that worked. '+next(services[5])),{cta:book,art:'discover'})
for(const [slug,title,intro,sections] of [
 ['privacy','Privacy','How this preview handles your information.',[['Assessment','Your choices stay in this browser tab where storage is available. Start again clears your answers. A saved report is a file on your device.'],['Contact','Booking opens Cal.id. Information you provide there is handled by that service. Email goes to the A2B team. Leave out sensitive records.'],['Questions or removal requests',mail]]],
 ['cookies','Cookies and browser storage','This tab remembers your assessment answers and whether you paused animations.',[['Session','The assessment can resume in the same tab. You can still use it when browser storage is disabled.'],['Other sites','This preview does not load marketing trackers on these pages. External booking pages have their own settings.']]],
 ['terms','Terms of use','What to check before using a template or commissioning work.',[['Templates','Examples require configuration and testing. Check permissions, account costs and messaging rules before connecting real services.'],['Projects','Assessment results are suggestions. Scope, fees, support and acceptance tests are agreed separately in writing.'],['Results','The reporting case describes one implementation. Your data, tools and review requirements affect delivery time.']]]
])page('/legal/'+slug+'/',title,intro,sections.map(x=>block(...x)).join(''),{cta:mail,art:'plan'})
page('404.html','We couldn’t find that page.','Check the address or choose a destination below.',rows(links.map(([title,path])=>({title,path,intro:'Explore '+title.toLowerCase()}))),{art:'discover',cta:action('/','Back to home')})
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+domain+path+'</loc></url>').join('\n')+'</urlset>')
put('robots.txt','User-agent: *\nDisallow: /\n')
put('_headers',read('public/_headers')+'\n/*\n  X-Robots-Tag: noindex, nofollow\n/downloads/*\n  Content-Disposition: attachment\n')
const redirects=read('public/_redirects').split(/\r?\n/).filter(line=>line.startsWith('/a2b/')||urls.includes(line.split(/\s+/)[1]+'/')&&!line.startsWith('/resources ')).join('\n')
put('_redirects',redirects+`
/service.html /services/ 301
/services/dormant-lead-recovery /solutions/lead-reactivation/ 301
/dormant-lead-recovery /solutions/lead-reactivation/ 301
/clinic-booking-recovery /industries/clinics/ 301
/find-us /contact/ 301
/blog/post/seo-reporting-3-days-to-30-seconds /case-studies/seo-reporting/ 301
`)
console.log('Built '+urls.length+' review pages and '+workflows.length+' downloads')

