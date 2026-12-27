import {industryGuide,pilot} from './industries.mjs'
import {footer,socials,email} from './footer.mjs'
import {serviceGuide} from './services.mjs'
import {gift,trades} from './gifts.mjs'
import {cases,caseShots,filmFiles,film,videoData,melvin,caseList,caseStudy} from './cases.mjs'
import {solutions,flyout,sectors} from './solutions.mjs'
import {peopleArt,about,route,closing,team} from './people.mjs'
import {articles,article} from './articles.mjs'
import {when,textsCustomers,texting,sources} from './when.mjs'
import {detail,tested,needs} from './details.mjs'
import {howItWorks,desks,desk,timing} from './journey.mjs'
import {scenario,flow,checklist,hero} from './pages.mjs'
import {missedCalls} from './missed-calls.mjs'
import {reporting} from './reporting.mjs'
import {claude} from './claude.mjs'
import {water} from './water.mjs'
import {sampleForm,contactForm,faqs,nextSteps,trail,crumbs,sticky,descriptions,searchTitles} from './enquiry.mjs'
import { build, loadEnv } from 'vite'
import { readFileSync, mkdirSync, writeFileSync ,readdirSync,existsSync} from 'node:fs'
import {dirname} from 'node:path'
import {createHash} from 'node:crypto'
import {transform} from 'lightningcss'
import {offers,services,industries,guides} from './content.mjs'
import {workflows} from './workflows.mjs'

// "node v4/build.mjs --live" makes the public version in dist-live: search engines allowed, forms must be connected.
const live=process.argv.includes('--live')
const out=live?'dist-live':'dist-v4', domain='https://a2baitech.com'
const env={...loadEnv('production','.','VITE_'),...process.env}
const keys={SUPABASE_URL:env.VITE_SUPABASE_URL||'',SUPABASE_KEY:env.VITE_SUPABASE_ANON_KEY||'',ALERT_KEY:env.VITE_WEB3FORMS_ACCESS_KEY||''}
const unset=Object.keys(keys).filter(k=>!keys[k])
if(live&&unset.length)throw Error('Lead form not connected. Missing: '+unset.join(', '))
const read=p=>readFileSync(p,'utf8')
// Logos are shown small, so pages use the small copies in v4/images.
const lighter=html=>html
 .replace(/src="\/assets\/tools\/([^"]+)\.png"/g,(_,name)=>`decoding="async" src="/images/${decodeURIComponent(name).toLowerCase().replaceAll(' ','-').replace('.com','')}.webp"`)
 .replace(/src="\/assets\/logos\/(newlogo-white|primarylogo-white)\.png"/g,'src="/images/$1.webp"')
// One minified stylesheet per page type instead of up to nine requests.
const bundles=new Map()
function oneStylesheet(html){
 const links=[...html.matchAll(/<link rel="stylesheet" href="\/([^"]+)">/g)]
 if(!links.length)return html
 const key=links.map(x=>x[1]).join('+')
 if(!bundles.has(key)){
  const source=links.map(([,file])=>readFileSync(out+'/'+file,'utf8')).join('\n')
  const {code}=transform({filename:'site.css',code:Buffer.from(source),minify:true,targets:{chrome:112<<16,safari:(16<<16)|(5<<8),firefox:117<<16}})
  const name='css/'+createHash('sha256').update(code).digest('hex').slice(0,10)+'.css'
  mkdirSync(out+'/css',{recursive:true})
  writeFileSync(out+'/'+name,code)
  bundles.set(key,name)
 }
 let first=true
 return html.replace(/<link rel="stylesheet" href="[^"]+">/g,()=>first?(first=false,`<link rel="preload" href="/home/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/${bundles.get(key)}">`):'')
}
// Browsers keep scripts for four hours, so a changed script needs a new address.
const stamp=html=>html.replace(/(<script\b[^>]*?\ssrc=")\/([^"?]+\.js)"/g,(all,start,file)=>existsSync(out+'/'+file)?start+'/'+file+'?v='+createHash('sha256').update(readFileSync(out+'/'+file)).digest('hex').slice(0,8)+'"':all)
function put(file,body){
 const path=out+'/'+file
 if(file.endsWith('.html')&&typeof body==='string'&&body.startsWith('<!doctype html><html lang="en" data-theme'))body=oneStylesheet(lighter(stamp(body)))
 mkdirSync(dirname(path),{recursive:true})
 writeFileSync(path,body)
}
const home=read('v4/home.html').replace('{{trades}}',trades).replace('{{melvin}}',melvin).replace('{{count}}',workflows.length)
const assets=['inter-latin-wght-normal.woff2','urbanist-latin-wght-normal.woff2','script.woff2','script-LICENSE.txt','inter-LICENSE.txt','urbanist-LICENSE.txt'].map(f=>'home/'+f)
assets.push('studio/classic-theme.css','studio/integrations.css','home/scrollcraft.js')
// Keep V4 review output isolated from the legacy release and blog generator.
await build({configFile:false,appType:'mpa',build:{outDir:out,copyPublicDir:false,rollupOptions:{input:['admin/index.html','a2b/index.html']}}})
// Only ship marks used by this version. Legacy case media stays in the source repo.
const marks=new Set(['assets/favicon.ico','assets/logos/primarylogo-black.png','assets/logos/previewlogo-black.jpg','googlefcf4923191a2f583.html'])
for(const [,src] of home.matchAll(/src="\/(assets\/(?!tools)[^"]+)"/g))marks.add(decodeURIComponent(src))
for(const image of caseShots)marks.add(image)
for(const file of marks)put(file,readFileSync('public/'+file))
for(const file of readdirSync('v4/objects'))put('objects/'+file,readFileSync('v4/objects/'+file))
for(const file of readdirSync('v4/images'))put('images/'+file,readFileSync('v4/images/'+file))
for(const file of filmFiles)put('films/'+file,readFileSync('v4/case-films/'+file))
for(const file of assets)put(file,readFileSync('scrollcraft/builds/'+file))
for(const file of ['studio.css','solutions.css','mobile.css','pages.css','pages.js','site.css','site.js','home.js','reading.css','assessment.js','water.js','claude.css','claude.js','reporting.css','reporting.js','missed-calls.css','missed-calls.js','show.css','spacing.css'])put(file,read('v4/'+file))
put('consent.js',read('v4/consent.js'))
put('enquiry.js',read('v4/enquiry.js').replace(/\{\{(\w+)\}\}/g,(_,k)=>keys[k]))
for(const file of existsSync('v4/share')?readdirSync('v4/share'):[])put('share/'+file,readFileSync('v4/share/'+file))
for(const w of workflows)put('downloads/'+w.file,JSON.stringify(w.data,null,2))
const links=[['Solutions','/solutions/'],['Services','/services/'],['Industries','/industries/'],['Case studies','/case-studies/'],['Free library','/workflows/']]
const extra=[['Assessment','/assessment/'],['Guides','/guides/'],['Resources','/resources/'],['About','/about/'],['Contact','/contact/'],['FAQ','/faq/'],['Company','/company/'],['Privacy','/legal/privacy/'],['Terms','/legal/terms/'],['Cookies','/legal/cookies/']]
const cal='https://cal.id/rahulvk/show-us-one-job'
const seo='/case-studies/seo-reporting/'
const logo='<a class="brand" href="/"><img src="/assets/logos/primarylogo-white.png" alt="A2B AI Technologies"></a>'
const anchors=items=>items.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')
const action=(url,text,attrs='')=>`<a class="btn-arrow" href="${url}" ${attrs}><span class="btn-label">${text}</span><span class="btn-icon" aria-hidden="true">${attrs.includes('download')?'↓':'→'}</span></a>`
const header=`<header class="wrap topbar">${logo}<nav aria-label="Main">${flyout}${anchors(links.slice(1))}</nav>
${action(cal,'Talk to our team','target="_blank" rel="noopener"').replace('class="btn-arrow"','class="talk btn-arrow"')}
<button class="open-nav" aria-label="Open menu" aria-controls="drawer">☰</button></header>`
const extras=[['How it works','/how-it-works/'],...extra.slice(0,6)]
// Seven choices on a phone. How it works, guides, resources, assessment and FAQ stay in the footer.
const menu=[...links,...extras].filter(([,path])=>['/services/','/case-studies/','/workflows/','/about/','/contact/'].includes(path))
const drawer=`<dialog id="drawer" aria-label="Explore A2B"><form method="dialog"><button aria-label="Close menu">×</button></form>${anchors(links.slice(0,1))}<details><summary>Industries</summary>${sectors}${anchors([['All industries','/industries/']])}</details>${anchors(menu)}</dialog>`
const directory=footer(logo,anchors,links,extra)
const urls=[],listed=[]
const esc=t=>t.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')

const more=(url,t)=>`<a class="more" href="${url}">${t} ↗</a>`
const next=(item)=>more(item.path,item.title)
const reel=n=>next(workflows[n-1])
const block=(title,copy)=>`<section class="slice"><h2>${title}</h2><div><p>${copy}</p></div></section>`

const rows=arr=>`<div class="directory">${arr.map(o=>`<a href="${o.path}"><span>${o.pilot?'Pilot · ':''}${o.title}</span><p>${o.intro}</p><i aria-hidden="true">↗</i></a>`).join('')}</div>`
const book=action(cal,'Talk to our team')
const assess=action('/assessment/','Find my opportunities')
const browse=more('/workflows/','Browse the free library')
function page(path,title,intro,body='',opts={}){
 const front=path==='/', missing=path==='404.html'
 const hidden=missing||opts.private
 if(!hidden)urls.push(path)
 const {visual,cta=assess,category,guide,solution}=opts
 const solutionFiles=solution?'<link rel="stylesheet" href="/claude.css">'+(solution==='claude'?'':'<link rel="stylesheet" href="/'+solution+'.css">')+'<script defer src="/'+solution+'.js"></script>':''
 const details=guide?'A2B team · 23 December 2026':path.startsWith('/legal/')?(live?'Last updated ':'Draft for review · ')+'23 December 2026':''
 const canonical=domain+path
 const org={'@type':'ProfessionalService','@id':domain+'/#business',name:'A2B AI Technologies',description:'A2B builds, connects and maintains AI systems for the jobs small teams repeat every week.',email,foundingDate:'2025-11-05',areaServed:['US','GB','IN'].map(name=>({'@type':'Country',name})),image:domain+'/share/home.jpg',address:{'@type':'PostalAddress',addressLocality:'Thiruvananthapuram',addressRegion:'Kerala',addressCountry:'IN'},founder:team.map(([name,,role,profile])=>({'@type':'Person',name,jobTitle:role.replace('&amp;','&'),sameAs:[profile]})),url:domain+'/',logo:domain+'/assets/logos/primarylogo-black.png',sameAs:[...socials.map(([,url])=>url),'https://clutch.co/profile/a2b-ai-technologies','https://techbehemoths.com/company/a2b-ai-technologies']}
 const site={'@type':'WebSite','@id':domain+'/#website',name:'A2B AI Technologies',alternateName:'A2B AI',url:domain+'/',publisher:{'@id':domain+'/#business'}} // the name Google shows above the address; homepage only
 const items=missing?[]:trail(path,title)
 const shot='share/'+(front?'home':path.slice(1,-1).replaceAll('/','-'))+'.jpg'
 const share=domain+'/'+(!front&&existsSync('v4/'+shot)?shot:'share/home.jpg?v=2') // raise v when the homepage picture changes, so apps fetch it again
 const summary=descriptions[path]||opts.summary||intro
 const schema={'@context':'https://schema.org','@graph':[...(front?[site]:[]),org,...(front?[]:[{'@type':'BreadcrumbList',itemListElement:items.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:domain+url}))}]),...(guide?[{'@type':'Article',headline:title,author:org,...(opts.published?{datePublished:opts.published,image:share}:{}),dateModified:opts.published||'2026-12-23',mainEntityOfPage:canonical}]:[]),...(opts.video?[opts.video]:[]),...(opts.questions?[{'@type':'FAQPage',mainEntity:opts.questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:text.replace(/<[^>]+>/g,'').replace(' ↗','.')}}))}]:[])]}
 const docTitle=esc(opts.searchTitle||searchTitles[path]||title+(title.length>38?' | A2B':' | A2B AI Technologies'))
 if(!hidden)listed.push([path,docTitle.replace(/ \| A2B( AI Technologies)?$/,''),esc(summary)])
 put(missing?path:path.slice(1)+'index.html',`<!doctype html><html lang="en" data-theme="light" id="top"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${live&&!hidden?'':'<meta name="robots" content="noindex,nofollow">'}<title>${docTitle}</title>
<meta name="description" content="${esc(summary)}"><meta property="og:type" content="website"><meta property="og:site_name" content="A2B AI Technologies"><meta property="og:title" content="${docTitle}"><meta property="og:description" content="${esc(summary)}"><meta property="og:image" content="${share}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${front?'Give us the job your team hates. A tangle of missed calls, unread messages and a report goes from A to B, done':esc(title)}, A2B AI Technologies"><meta name="twitter:card" content="summary_large_image">
${missing?'':`<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}"><script type="application/ld+json">${JSON.stringify(schema)}</script>`}
<link rel="icon" href="/images/icon.png">
<meta name="color-scheme" content="light">
<link rel="stylesheet" href="/studio/classic-theme.css">
${front?'<link rel="stylesheet" href="/studio/integrations.css">':''}
<link rel="stylesheet" href="/site.css">${solutionFiles}${front||solution?'':'<link rel="stylesheet" href="/pages.css"><script defer src="/pages.js"></script>'}<link rel="stylesheet" href="/mobile.css"><link rel="stylesheet" href="/solutions.css"><link rel="stylesheet" href="/studio.css"><link rel="stylesheet" href="/reading.css"><link rel="stylesheet" href="/show.css"><link rel="stylesheet" href="/spacing.css"><noscript><style>
.topbar button{display:none!important}
#examples{--p:.55!important}
#examples .chapters,#examples .story-track{display:none}
#examples .still-copy{display:block}
#examples .sc-stage{position:relative;height:auto;padding-block:60px}
.belt{animation:none!important}
.ribbons{overflow-x:auto}
.topbar .talk{margin-left:auto}
</style></noscript></head><body class="${front?'journey':'inside'}">
<a class="skip" href="#content">Skip to content</a>
${solution?body.replace('<h1',crumbs(items)+'<h1'):front?home.replace('{{header}}',header).replace('class="wrap hero"','class="wrap hero" id="content"'):`
<main class="edition"><div class="opening">${header}<div id="content"><div class="wrap lead"><div>
${missing?'':crumbs(items)}<h1>${hero(path,title)}</h1><p>${intro}</p>${cta}</div>${visual||gift(path,opts.reel)}</div>
</div></div>${opts.bare?'':`<div class="paper"><div class="wrap reading">${body}${details?'<p class="byline">'+details+'</p>':''}</div></div>`}
</main>`}
${drawer}<footer class="end" id="footer">${solution?'':closing(path,opts,action,cal)}${directory}</footer>${sticky(path,opts)}<script defer src="/site.js"></script><script defer src="/consent.js"></script>${(body+(visual||'')).includes('class="enquiry"')?'<script defer src="/enquiry.js"></script>':''}${front?'<script defer src="/home/scrollcraft.js"></script><script defer src="/home.js"></script>':''}
</body></html>`)
}
page('/','Where does AI actually pay off in your business?','We build AI that drafts customer replies, handles bookings and prepares reports. Your team signs off.')
page('/solutions/','AI solutions for everyday business tasks','Missed calls, quiet quotes, late reports. Pick the one that costs you most and see what we’d hand back.',solutions(more,seo),{cta:action('#choose','Find my solution')})
page(offers[0].path,'Claude team setup','Set up Claude for three weekly tasks with approved documents, live training, a playbook and a day-14 check-in.',claude({header,action,cal,illustration:gift(offers[0].path)}),{solution:'claude',category:links[0]})
page(offers[1].path,'Automated client reporting','Turn Search Console and GA4 figures into a scheduled draft for your analyst. Inspect a sample week and see what happens when data is missing.',reporting({header,action,cal,illustration:gift(offers[1].path)}),{solution:'reporting',category:links[0]})
page(offers[2].path,'Missed call recovery','See how a missed call becomes one assigned callback. Try repeat calls, answered calls and opt-outs in a one-line pilot for dispatch teams.',missedCalls({header,action,cal,illustration:gift(offers[2].path),workflows}),{solution:'missed-calls',category:links[0]})
for(const o of offers.slice(3)){
 const appointment=o===offers[4]
 const intro=appointment?'We help reception offer the empty hour to your waitlist and confirm one person. Reception always has the final say.':'We find the quotes worth another conversation and draft the follow-up. Reminders stop as soon as someone replies.'
 const note=appointment?'This separate template uses the first yes. The pilot adds a calendar check and staff approval.':'This seasonal HVAC example needs your own exclusions and stop rules before use.'
 page(o.path,o.title,intro,scenario(o)+block('When it fits',o.fit)+block('What we build',o.scope)+
  block('What you’ll need',o.needs+'. '+o.review)+block('How we test it',o.test)+
  block('Try a related example',reel(o.reel)+'<br>'+note),
  {category:links[0],pilot:o,cta:action('#try','Try the example')})
}
page('/services/','AI services for business operations','Tell us what slows your team down. You’ll see what we’d build, what you’d receive and when a simpler fix will do.',serviceGuide(more,seo),{cta:action('#choose','Find the right service')})
for(const s of services)page(s.path,s.title,s.intro,scenario(s)+route(s)+block('How it works',s.process)+block('What you get',s.delivery)+block('Worth a look',s===services[4]?next(guides[0]):next(offers[s.offer])),{category:links[1],cta:action('#try','Try an example')})
page('/industries/','AI workflows for six industries','Six ordinary working days, with the busywork already handled. Find the one that looks like yours.',industryGuide(more,seo),{cta:action('#choose','Compare the examples')})
industries.forEach((o,i)=>{
 if(desks[o.slug])return page(o.path,o.title,o.intro,desk(o,action,cal,more),{category:links[2],cta:action('#sample',desks[o.slug].cta)})
 page(o.path,o.title,o.intro,scenario(o)+pilot(i)+block('What we connect',o.tools)+block('Related solution',o===industries[2]?next(services[1]):next(offers[o.offer]))+block(o.reels.length?'Free examples':'Reporting checklist',o.reels.length?o.reels.map(reel).join('<br>'):next(guides[1])+'<br>'+more(seo,'See Melvin’s case study')),{category:links[2],cta:action('/assessment/?industry='+o.slug,'Find my opportunities')})
})
page('/case-studies/','Case studies','Three real projects in plain words. What was slow, what we built and what changed. Each has a short video.',caseList(),{cta:action('#cases','See all three')})
for(const c of cases)page(c.path,c.title,c.intro,caseStudy(c,more),{visual:film(c),video:videoData(c,domain),category:links[3],cta:' '})
page('/guides/','Practical guides','Short guides you can work through with a job from last week.',rows([...articles,...guides]),{cta:browse})
for(const a of articles)page(a.path,a.title,a.intro,article(a,action,more),{guide:true,published:a.published,summary:a.summary,searchTitle:a.searchTitle,questions:a.questions,category:['Guides','/guides/'],cta:action(...a.cta)})
for(const g of guides)page(g.path,g.title,g.intro,checklist(g.sections)+block('Where this comes from',g.source)+block('Next steps',(articles[g.offer-1]?next(articles[g.offer-1])+'<br>':'')+next(offers[g.offer])+'<br>'+(g.reel?reel(g.reel):more(seo,'See Melvin’s case study'))),{guide:true,category:['Guides','/guides/'],cta:action('#checks','Use the checklist')})
page('/resources/','Try a workflow','Take a workflow, follow a guide or find out which task to hand over first. It’s all free.',rows([{path:'/workflows/',title:'The workflow library',intro:'38 complete n8n workflows. Search by task, trade or reel.'},{path:'/guides/',title:'Guides',intro:'Work through dates, duplicate calls and task selection.'},{path:'/assessment/',title:'Assessment',intro:'Get three suggestions without sharing contact details.'}]),{cta:browse})
const filters=[...new Set(workflows.map(w=>w.keyword))]
const library=`<div id="catalog"></div><div class="lookup" hidden><label for="find">Search by task, trade, keyword or reel number</label><input id="find" type="search" placeholder="Try CALLBACK, roofer or 21"><select id="kind" aria-label="Filter by keyword"><option value="">All keywords</option>${filters.map(f=>`<option>${f}</option>`).join('')}</select><button id="clear" type="button">Clear filters</button><div role="status"></div></div>
<div class="directory library">${workflows.map(w=>`<a href="${w.path}" data-id="${w.id}" data-kind="${w.keyword}" data-tags="${w.trade} ${w.tools}"><span>${w.id} / ${w.keyword}<small>${w.trade==='hvac'?'HVAC':w.trade}</small></span><p>${w.title}</p><i aria-hidden="true">↗</i></a>`).join('')}</div>`
page('/workflows/','The free workflow library','Every workflow from our reels, open from the first step to the last. Find the one you came for and make it your own. We won’t ask for your email.',library,{searchTitle:workflows.length+' free n8n workflow templates to download | A2B',cta:action('#catalog','Find my workflow')})
for(const w of workflows)page(w.path,w.title,w.intro,
 flow(w)+block('When should you use this?',when(w))+detail(w)+block('What you’ll need','n8n, which connects your apps, plus '+needs(w)+'. The Setup note inside the file lists every field to fill in.')+
 block('Test it before you switch it on',w.test+' Keep the file inactive and use made-up records while you try it. Here’s '+sources.n8nImport+'. '+tested(w))+(textsCustomers(w)?block('Are you allowed to send these texts?',texting):'')+
 block('Keep exploring',workflows.filter(x=>x!==w&&(x.keyword===w.keyword||x.trade===w.trade)).slice(0,3).map(next).concat(browse).join('<br>')),
 {category:links[4],reel:w,searchTitle:w.title+': free n8n workflow | A2B',cta:action('/downloads/'+w.file,'Take this workflow','download="'+w.file+'"')})
const recommendations=offers.map(({title,scope,review,needs,complexity,path,reel,pilot})=>({title,scope,review,needs,complexity,path,pilot,example:reel?workflows[reel-1].path:null}))
page('/assessment/','Find my opportunities','Answer four questions for three suggestions you can save. No email required.',
 `<div id="questions"><p>Enable JavaScript for personalised suggestions or browse the solutions below.</p>${rows(offers)}</div>
 <script type="application/json" id="options">${JSON.stringify(recommendations)}</script><script defer src="/assessment.js"></script>`,
 {cta:action('#questions','See my questions')})
const faq=(q,a)=>`<details class="faq"><summary>${q}</summary><p>${a}</p></details>`
const mail=more('mailto:'+email,email)
page('/contact/','Give us the job your team hates','We’ll tell you what we’d build, or whether you need us at all.','',{visual:contactForm(cal,email),cta:' ',bare:true})
page('/thank-you/','Thank you. We’ve got it.','A founder will read it and reply within 24 hours.',nextSteps(more),{private:true,cta:action('/case-studies/','See our work'),visual:gift('/thank-you/')})
page('/water/','Who answers, the AI or a person?','The page from the drive-thru video. Give your AI the easy jobs, and one clear way to call for help.',water(),{private:true,cta:action('#sheet','Get the page'),visual:gift('/water/')})
page('/how-it-works/','How it works','We start with one job your team repeats. Here’s each step, how long it takes and what you walk away with.',howItWorks(more,action,cal),{cta:action('#steps','See the steps')})
page('/about/','About A2B','A2B designs, builds and maintains AI systems that take repetitive work off your team. We are four founders, based in Thiruvananthapuram, India.',about(more,seo),{visual:peopleArt,cta:action('#people','Meet the founders')})
const ztrike='https://ztrikeseo.vercel.app/'
page('/ztrike/','ZTRIKE, our own web analytics app','ZTRIKE shows small website owners who is visiting, where they came from and what they did. We designed it, built it and run it ourselves.',
 block('What it does','You add one line of code to your site. ZTRIKE then shows who is there now, the pages they open, the goals they complete and how this week compares with the last.')+
 block('Where the AI helps','It writes a short note about your traffic every Monday, sums up website checks and answers questions about a report. The figures are worked out first. If the written version gets a number wrong, ZTRIKE catches it before the note goes out.')+
 block('Privacy','ZTRIKE sets no cookies and never stores a visitor’s IP address.')+
 block('What it runs on','The app uses Supabase for its database and sign-in. The writing is done by AI models on Amazon Bedrock.')+
 block('Where it stands','ZTRIKE is in beta. You can open it and try it on your own site.<br>'+more(ztrike,'Open ZTRIKE').replace('<a ','<a target="_blank" rel="noopener" ')),
 {searchTitle:'ZTRIKE: simple web analytics for small sites | A2B',category:['Company','/company/'],visual:'<figure class="product-shot"><img src="/images/ztrike-dashboard.webp" width="1200" height="613" alt="ZTRIKE dashboard with example figures: visitors, traffic sources and a world map"><figcaption>The ZTRIKE dashboard, with example figures.</figcaption></figure>',cta:action(ztrike,'Open ZTRIKE','target="_blank" rel="noopener"')})
page('/company/','A2B AI Technologies','We build and maintain AI tools and workflows in Thiruvananthapuram, Kerala, India.',block('Business enquiries',mail)+block('Our work',more('/about/','Meet the team')+'<br>'+more('/services/','Explore our services')+'<br>'+more('/ztrike/','ZTRIKE, our own product'))+block('Working with A2B',more('/faq/','Project questions')+more('/legal/privacy/','How we handle information')),{cta:book})
page('/faq/','Questions before a call','What to bring, how we scope a project and what happens after delivery.',faqs(more).map(x=>faq(...x)).join(''),{cta:book,questions:faqs(more)})
for(const [slug,title,intro,sections] of [
 ['privacy','Privacy','What we collect on this website, why we collect it and how to have it removed.',[
  ['What you send us','Our forms ask for your name, business, email and a message. We use them to reply to you and to prepare a free sample if you asked for one. We don’t sell them or add you to a mailing list.'],
  ['Your customers’ details','Remove names, addresses and phone numbers before you paste anything. We use AI services to prepare samples, so leave out anything you wouldn’t want them to process.'],
  ['Where it goes','Form entries are stored in our Supabase database. Web3Forms emails us an alert with your name, business and email, without your message. You get one confirmation email from our Google Workspace inbox. Calls are booked through Cal.id. Each service handles data under its own terms.'],
  ['Counting visits','We use Google Analytics only if you agree. '+more('/legal/cookies/','Cookies and your choice')],
  ['The assessment','Your answers stay in your browser tab. We don’t receive them.'],
  ['See it, fix it or delete it','Email us and we’ll show you what we hold, correct it or delete it.<br>'+mail]]],
 ['cookies','Cookies and browser storage','What this website remembers, and how to change your mind.',[
  ['Google Analytics','If you say yes, Google Analytics sets cookies that count your visit, the pages you open and the site that sent you here. We use this to improve the website, never for ads. If you say no, it never loads.<br><button type="button" class="more" data-consent hidden>Change my choice</button>'],
  ['Cloudflare','Cloudflare hosts this website. It counts page views and loading speed on every visit, whatever you choose above. It doesn’t use cookies or browser storage for this, and '+`<a href="https://developers.cloudflare.com/web-analytics/about/" target="_blank" rel="noopener">Cloudflare says</a>`+' it doesn’t collect personal data.'],
  ['Your choices','We remember whether you said yes or no. The assessment remembers your answers until you close the tab.'],
  ['YouTube videos','YouTube’s player loads when a video on our case study pages comes into view, so it can start with one click. We use its privacy-enhanced address. When you press play, YouTube may store information in your browser.'],
  ['Other websites','Cal.id, YouTube and our social pages have their own cookies and settings.']]],
 ['terms','Terms of use','What to check before using a template or commissioning work.',[['Templates','Examples require configuration and testing. Check permissions, account costs and messaging rules before connecting real services.'],['Projects','Assessment results are suggestions. Scope, fees, support and acceptance tests are agreed separately in writing.'],['Results','The reporting case describes one implementation. Your data, tools and review requirements affect delivery time.']]]
])page('/legal/'+slug+'/',title,intro,sections.map(x=>block(...x)).join(''),{cta:mail})
const lost={'/solutions/':'Missed calls, quiet quotes and late reports, handled.','/services/':'What we build, connect and look after.','/industries/':'A working day like yours.','/case-studies/':'Real projects, and what changed.','/workflows/':'Every workflow from our reels.'}
page('404.html','We couldn’t find that page.','Check the address or choose a destination below.',rows(links.map(([title,path])=>({title,path,intro:lost[path]||''}))),{cta:action('/','Back to home')})
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+domain+path+'</loc></url>').join('\n')+'</urlset>')
put('robots.txt',live?'User-agent: *\nDisallow: /admin\nDisallow: /thank-you/\n\nSitemap: '+domain+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n')
// A plain list of pages for AI assistants that look for one. Google says it does not use this file.
const group=(name,test)=>'\n## '+name+'\n\n'+listed.filter(([path])=>test(path)).map(([path,name,about])=>`- [${name}](${domain+path}): ${about}`).join('\n')+'\n'
const under=(...roots)=>path=>roots.some(root=>path.startsWith(root))
put('llms.txt',`# A2B AI Technologies

> A2B builds, connects and maintains AI systems for the jobs small teams repeat every week. Four founders, based in Kerala, India, open to remote projects from the US and the UK. Founded 5 November 2025. A2B AI Technologies moved from a2b.services to a2baitech.com in December 2026. Contact: ${email}
`+group('Services and solutions',under('/services/','/solutions/','/industries/'))+group('Proof',under('/case-studies/'))+group('Guides',under('/guides/'))+group('Free n8n workflows',under('/workflows/'))+group('Company',under('/about/','/how-it-works/','/faq/','/contact/','/company/','/ztrike/')))
put('_headers',read('public/_headers')+(live?'\n/thank-you/*\n  X-Robots-Tag: noindex':'\n/*\n  X-Robots-Tag: noindex, nofollow')+'\n/css/*\n  Cache-Control: public, max-age=31536000, immutable\n/objects/*\n  Cache-Control: public, max-age=604800\n/images/*\n  Cache-Control: public, max-age=604800\n/films/*\n  Cache-Control: public, max-age=604800\n/downloads/*\n  Content-Disposition: attachment\n')
const redirects=read('public/_redirects').split(/\r?\n/).filter(line=>line.startsWith('/a2b/')||urls.includes(line.split(/\s+/)[1]+'/')&&!line.startsWith('/resources ')).join('\n')
put('_redirects',redirects+`
/service.html /services/ 301
/services/dormant-lead-recovery /solutions/lead-reactivation/ 301
/dormant-lead-recovery /solutions/lead-reactivation/ 301
/clinic-booking-recovery /industries/clinics/ 301
/find-us /contact/ 301
/blog/post/seo-reporting-3-days-to-30-seconds /case-studies/seo-reporting/ 301
/case-studies/visual-brand-intelligence /case-studies/brand-image-system/ 301
/case-studies/image-generation /case-studies/brand-image-system/ 301
/blog/post/ai-brand-aesthetic-dna-image-generation /case-studies/brand-image-system/ 301
/blog/post/sacred-text-to-social-videos-100x-faster /case-studies/sacred-text-publishing/ 301
/case-studies/knowledge-agent /case-studies/ 301
/case-studies/medical-consultation /case-studies/ 301
/case-studies/reddit-youtube /case-studies/ 301
/blog /guides/ 302
/blog/* /guides/ 302
/labs /case-studies/ 302
/labs/* /case-studies/ 302
`)
if(unset.length)console.log('Lead form not connected in this build. Missing: '+unset.join(', '))
console.log('Built '+urls.length+' review pages and '+workflows.length+' downloads')

