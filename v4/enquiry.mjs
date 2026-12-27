import {timing} from './journey.mjs'

const field=(label,name,attrs,hint='')=>`<label>${label}${hint?`<small>${hint}</small>`:''}<input name="${name}" required maxlength="160" ${attrs}></label>`
const area=(label,name,hint,placeholder,required=true)=>`<label class="wide">${label}<small>${hint}</small><textarea name="${name}" ${required?'required':''} maxlength="12000" rows="${required?7:3}" placeholder="${placeholder}"></textarea></label>`
// Field names match the old contact form, so the admin page lists these leads without changes.
const form=(kind,areas,button,note)=>`<form class="enquiry" data-kind="${kind}" hidden>${areas}
 ${field('Your name','first_name','autocomplete="name"')}${field('Business','company_name','autocomplete="organization"')}
 ${field('Email','email','type="email" autocomplete="email"')}
 <label class="trap" aria-hidden="true">Leave this empty<input name="company_fax" tabindex="-1" autocomplete="off"></label>
 <div class="send"><button class="btn-arrow" type="submit"><span class="btn-label">${button}</span><span class="btn-icon" aria-hidden="true">→</span></button><p>${note}</p></div>
 <p class="form-status" role="status"></p></form>`
const rule='Remove names, addresses and phone numbers first.'
const samples={
 'property-managers':form('Free sample: property manager',area('Your maintenance messages','message','Paste up to 20 from last week. '+rule,'Water is coming through the kitchen ceiling…'),'Send my messages','Back within 24 hours. Free, and no call needed.'),
 'wedding-venues':form('Free sample: wedding venue',area('Your enquiries','message','Paste up to five recent ones. '+rule,'Hi! Is the last Saturday in June still free?')+area('Your prices and tour times','prices','Optional. Without them, we leave a gap for you to fill.','Garden package, up to 80 guests…',false),'Send my enquiries','Back within 24 hours. Free, and no call needed.')
}
export const sampleForm=slug=>samples[slug]
// The form is the first thing on the contact page. Keep headings, pictures and questions out of its way.
export const contactForm=(cal,email)=>`<section class="talk-form" id="write"><p id="context"></p>
 <noscript><p>This form needs JavaScript. Please email ${email}.</p></noscript>
 ${form('One job',area('What’s the job?','message','Two lines is plenty. Leave out customer details and passwords.','Every Monday, Asha copies last week’s figures into a report…'),'Tell me what you’d build','Free. A founder reads every one.')}
 <p class="instead">Rather talk? <a href="${cal}" target="_blank" rel="noopener">Book a call</a> or <a href="mailto:${email}">email us</a>.</p></section>`

export const faqs=more=>[
 ['Do I need to choose a tool?','No. Show us a task and what your team uses today. We check what those tools can share before suggesting a change.'],
 ['How long does it take?','Usually '+timing.total+' for one job: '+timing.map+' to plan it, then '+timing.build+' to build and test it. '+more('/how-it-works/','See each step')],
 ['Can you work with a team in the US or UK?','Yes. We’re based in India and work remotely, so the calls, the build and the handover all happen online.'],
 ['What determines the price?','The number of systems, data quality, approval steps and support needs shape the scope. We agree a price and schedule with you before implementation.'],
 ['Can we test first?','Yes. Pick a small example, include an exception and compare the output with the manual process before switching over.'],
 ['Can you maintain an existing build?','Yes. Bring a recent failed run and the last step that worked. '+more('/services/maintenance/','Maintenance and monitoring')]
]
export const nextSteps=more=>`<section class="after"><h2>What happens <em>next</em></h2><ol>
 <li><h3>A founder reads it</h3><p>Four people run A2B. One of us reads what you sent.</p></li>
 <li><h3>You hear back within 24 hours</h3><p>If you asked for a free sample, it comes back in that reply.</p></li>
 <li><h3>You decide</h3><p>If it isn’t useful, tell us and we’ll leave it there.</p></li></ol>
 <p>While you wait: ${more('/case-studies/seo-reporting/','See what we built for Melvin')} ${more('/workflows/','Take a free workflow')}</p></section>`

const parent={solutions:'Solutions',services:'Services',industries:'Industries','case-studies':'Case studies',guides:'Guides',workflows:'Free library'}
const own={assessment:'Assessment',resources:'Resources',contact:'Contact','how-it-works':'How it works',about:'About',company:'Company details',faq:'FAQ',privacy:'Privacy',cookies:'Cookies',terms:'Terms','thank-you':'Thank you'}
export function trail(path,title){
 const parts=path.split('/').filter(Boolean)
 if(parts.length===1)return [['Home','/'],[parent[parts[0]]||own[parts[0]]||title,path]]
 return [['Home','/'],...(parent[parts[0]]?[[parent[parts[0]],'/'+parts[0]+'/']]:[]),[own[parts[1]]||title,path]]
}
export const crumbs=items=>`<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([name,url],i)=>`<li>${i===items.length-1?`<span aria-current="page">${name}</span>`:`<a href="${url}">${name}</a>`}</li>`).join('')}</ol></nav>`

export function sticky(path,opts){
 if(/^\/(contact|thank-you|assessment|legal)\//.test(path)||path==='404.html')return ''
 const desk=/^\/industries\/(property-managers|wedding-venues)\//.test(path)
 const href=desk?'#sample':'/contact/'+(opts.reel?'?reel='+opts.reel.id:path.startsWith('/solutions/')&&path!=='/solutions/'?'?topic='+path.split('/')[2]:'')
 return `<div class="stick" inert><a href="${href}"><strong>${desk?'Get a free sample':'Give us the job you hate'}</strong><span>${desk?'No call needed':'Free, and it takes a minute'}</span><i aria-hidden="true">→</i></a></div>`
}
// Descriptions for search results where the line on the page is too short.
export const descriptions={
 '404.html':'This page doesn’t exist or has moved. Go back to the A2B homepage or choose where to go next.',
 '/guides/':'Short guides for small teams: pick the first task to automate, compare GA4 with Search Console and handle repeat missed calls.',
 '/guides/first-recurring-task/':'How to choose the first task to automate: follow three recent examples, separate the rule from the decision, then run a one-week comparison.',
 '/guides/repeat-missed-calls/':'What to do when one customer rings three times: keep one open callback per job, spot repeat events and test opt-outs.',
 '/industries/real-estate/':'How an estate agent gets the area, budget and viewing time from a new buyer in one brief, and checks the listing before confirming.',
 '/guides/reporting-periods/':'How to compare the same week in Search Console and Google Analytics, so your client report doesn’t show a drop that never happened.',
 '/industries/clinics/':'How a clinic can fill a cancelled appointment without promising the same time twice, with reception in control.',
 '/industries/home-services/':'How a home services team turns missed calls and repeat messages into one clear callback for dispatch.',
 '/industries/marketing-agencies/':'How a marketing agency gets client report drafts ready to check, with the figures already filled in.',
 '/legal/privacy/':'What A2B collects on this website, why we collect it, where it is stored and how to have it removed.'
}
// Titles for search results, where the heading on the page is too short to say what the page is about. Keep each under 67 characters.
export const searchTitles={
 '/':'A2B AI Technologies | AI automation for small teams',
 '/solutions/claude-team-setup/':'Claude setup and training for teams | A2B AI Technologies',
 '/solutions/automated-client-reporting/':'Automated client reporting: GA4 and Search Console | A2B',
 '/solutions/missed-call-recovery/':'Missed call recovery for home service teams | A2B',
 '/solutions/lead-reactivation/':'Lead reactivation for old quotes and enquiries | A2B',
 '/solutions/appointment-recovery/':'Fill cancelled appointments from your waitlist | A2B',
 '/services/':'AI automation services for small businesses | A2B',
 '/services/ai-automation/':'Workflow automation services | A2B AI Technologies',
 '/services/ai-agents/':'AI agents that answer from your documents | A2B',
 '/services/workspace/':'Shared AI workspace setup for teams | A2B',
 '/services/custom-ai/':'Custom AI development for small teams | A2B',
 '/services/maintenance/':'Automation repair, maintenance and monitoring | A2B',
 '/industries/home-services/':'AI automation for home service businesses | A2B',
 '/industries/clinics/':'AI automation for clinics: fill cancelled slots | A2B',
 '/industries/real-estate/':'AI automation for real estate agents | A2B',
 '/industries/marketing-agencies/':'AI client reporting for marketing agencies | A2B',
 '/industries/property-managers/':'AI for property managers: tenant messages sorted | A2B',
 '/industries/wedding-venues/':'AI enquiry replies for wedding venues | A2B',
 '/case-studies/':'AI automation case studies | A2B AI Technologies',
 '/case-studies/seo-reporting/':'SEO reporting automation case study | A2B AI Technologies',
 '/guides/':'AI and automation guides for small teams | A2B',
 '/resources/':'Free AI workflows, guides and assessment | A2B',
 '/assessment/':'Free AI opportunity assessment for your business | A2B',
 '/how-it-works/':'How an AI automation project works, step by step | A2B',
 '/about/':'About A2B AI Technologies | Thiruvananthapuram, Kerala',
 '/company/':'Company details | A2B AI Technologies',
 '/contact/':'Contact A2B | Give us the job your team hates',
 '/faq/':'AI automation project questions answered | A2B'
}
