import {services,industries} from './content.mjs'
const team=[
 ['Rahul V K','rahul1','Client conversations','Rahul works with you to identify where time goes and what would make a project worth doing.'],
 ['Aman Xavier','aman1','Project delivery','Aman turns the agreed scope into a delivery plan and keeps the team working to it.'],
 ['Akhil M S','AKHIL1','Design and interfaces','Akhil designs the screens your team uses to check a result, correct it and move on.'],
 ['Dany Stephen','dany1','Systems and integrations','Dany builds the logic behind those screens and connects the tools that share the work.']
]
const group='/assets/about/TEAM%20PIC3.webp'
export const peopleAssets=[group,'/assets/about/TEAME_PIC4.webp','/assets/about/team2.webp',...team.map(t=>'/assets/team/'+t[1]+'.webp')]
export const peopleArt=`<figure class="our-photo"><img src="${group}" alt="The A2B team working together around a table with laptops" fetchpriority="high"></figure>`
export function about(more,seo){
 return `<section class="people" id="people"><h2>Who you’ll <em>work with</em></h2>
 <div>${team.map(([name,file,role,text])=>`<article><img src="/assets/team/${file}.webp" alt="${name}" width="360" height="380" loading="lazy"><h3>${name}</h3><strong>${role}</strong><p>${text}</p></article>`).join('')}</div></section>
 <section class="origin"><div><img src="/assets/about/TEAME_PIC4.webp" alt="The four A2B founders together at an event"><img src="/assets/about/team2.webp" alt="Two teammates reviewing work on a laptop"></div>
 <div><h2>Why we started <em>A2B</em></h2><p>As engineering students in Kerala, we kept seeing people do the same job twice. Someone would read an enquiry, copy it into another tool and then chase a colleague to find out what happened.</p>
 <p>In February 2026, the four of us started A2B in Thiruvananthapuram. We still begin by asking someone to walk us through the last time they did the job.</p></div></section>
 <section class="proof"><h2>What stays with <em>your team?</em></h2><div><p>Take a weekly client report. One analyst spent two to three working days collecting figures and preparing the report by hand.</p><p>We connected Search Console and Google Analytics 4. In that project, the draft reached the analyst’s inbox less than 30 seconds after the workflow started. The analyst still had to check the numbers and explain what changed.</p>${more(seo,'Read the reporting case')}</div></section>`
}

const routes=[
 ['Follow a quote','Check who owns it','Test a reminder','Did the next three quotes get a reply?'],
 ['Read the enquiry','Match the CRM record','Assign one owner','Does a repeated email create a second task?'],
 ['Find the policy','Cite the passage','Ask for approval','Does a missing policy stop the answer?'],
 ['Select a role','Open the current guide','Verify the draft','Can a new starter find the approved version?'],
 ['Read both quantities','Flag the difference','Wait for dispatch','Can a manager trace the decision back to the order?'],
 ['Detect a missed run','Check the last step','Resume once','Can the owner recover without sending a duplicate?']
]
export function route(s){
 const [a,b,c,question]=routes[services.indexOf(s)]
 return `<section class="route"><h2>What we’d <em>test first</em></h2><ol>${[a,b,c].map(x=>`<li>${x}</li>`).join('')}</ol><p>${question}</p></section>`
}
export function closing(path,opts,action,cal){
 let [heading,em,href,label]=path==='/'?['What does your team','keep doing by hand?','/contact/','Tell us about the task']:
 path==='/about/'?['Talk to','our team','/contact/','Get in touch']:
 opts.reel?['Need help','setting it up?','/contact/?reel='+opts.reel.id,'Discuss template '+opts.reel.id]:
 opts.pilot?['Plan a','small pilot','/contact/?topic='+opts.pilot.slug,'Discuss this pilot']:
 path==='/assessment/'?['Talk through','your shortlist','/contact/','Get in touch']:
 industries.some(o=>o.path===path)?['What would help','your team?', '/assessment/?industry='+industries.find(o=>o.path===path).slug,'Find my opportunities']:
 path==='/industries/'||path==='/solutions/'?['Which task is','worth changing?','/assessment/','Find my opportunities']:
 path.startsWith('/services/')?['Walk us through','your workflow','/contact/','Discuss your project']:
 ['Where does your team','lose time?','/contact/','Talk to our team']
 if(path==='/contact/'||path.startsWith('/legal/')||path==='404.html')return ''
 return `<section class="invitation"><h2>${heading} <em>${em}</em></h2><div>${action(href,label)}<a href="${cal}">Book a call <span aria-hidden="true">↗</span></a></div></section>`
}
