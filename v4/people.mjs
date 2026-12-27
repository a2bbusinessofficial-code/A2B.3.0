import {services,industries} from './content.mjs'
import {desks} from './journey.mjs'
export const team=[
 ['Rahul V K','team-rahul','Co-founder &amp; CEO','https://www.linkedin.com/in/rahul-v-k/'],
 ['Aman Xavier','team-aman','Co-founder &amp; COO','https://www.linkedin.com/in/aman-xavier/'],
 ['Dany Stephen','team-dany','Co-founder &amp; CTO','https://www.linkedin.com/in/dany-stephen/'],
 ['Akhil M S','team-akhil','Co-founder &amp; CMO','https://www.linkedin.com/in/akhil-ams/']
]
// Results checked against the iLEAD and Infosys drafts in Company Knowledge. Infosys was a state win and a top-33 national finish.
// [file, shape, title, detail, alt]. Rahul confirmed the ksum name on 23 December.
const record=[
 ['ilead','big','iLEAD 2026','Winners among nearly 300 teams. The final came down to eight seconds.','Five teammates holding the iLEAD 2026 winners’ cheque'],
 ['ksum','wide','With Anoop P Ambika','Former CEO, Kerala Startup Mission','Two A2B founders with Anoop P Ambika at an event'],
 ['infosys','','Infosys Global Hackathon','Won Kerala, then top 33 in India','Rahul V K speaking at the Infosys Global Hackathon'],
 ['speaking','','Speaking','Sharing what we’ve learned','An A2B founder speaking with a microphone'],
 ['huddle','wide','Huddle Global','Kerala Startup Mission’s event for founders and investors','Three A2B founders in the audience at Huddle Global'],
 ['dawn','','Hack Till Dawn','Receiving our certificate','Three A2B founders receiving a certificate'],
 ['summit','','Startup Summit 2026','With friends from the community','A2B founders with friends at Startup Summit 2026']
]
export const peopleArt=`<figure class="our-photo"><img src="/images/about-working.webp" alt="The four A2B founders working around their laptops" width="960" height="700" fetchpriority="high"></figure>`
export function about(more,seo){
 return `<section class="people" id="people"><h2>Meet the <em>founders</em></h2>
 <div>${team.map(([name,file,role,profile])=>`<article><img src="/images/${file}.webp" alt="${name}" width="360" height="450" loading="lazy"><h3>${name}</h3><strong>${role}</strong><p><a class="more" href="${profile}" target="_blank" rel="noopener" aria-label="${name} on LinkedIn (opens in a new tab)">LinkedIn ↗</a></p></article>`).join('')}</div></section>
 <section class="origin"><div><img src="/images/about-kerala.webp" alt="The four founders in front of a Kerala state bus" width="1200" height="852" loading="lazy"></div>
 <div><h2>Founded in <em>Kerala</em></h2><p>We were a team before we were a company. We spent 2025 building together at hackathons, founded A2B on 5 November 2025 and registered it on 27 February 2026.</p>
 <p>We kept seeing capable people spend their week copying, chasing and retyping. A2B builds the systems that do that work, so a business can put its people where judgement matters.</p>
 <p>A2B AI Technologies moved from a2b.services to a2baitech.com in December 2026.</p></div></section>
 <section class="honours"><h2>Beyond <em>client work</em></h2><div class="photo-wall">${record.map(([file,shape,title,text,alt])=>`<figure class="${shape}"><img src="/images/about-${file}.webp" alt="${alt}" loading="lazy"><figcaption><strong>${title}</strong><span>${text}</span></figcaption></figure>`).join('')}</div></section>
 <section class="honest"><h2>What you may be <em>wondering</em></h2><div><div>
 <article><h3>“You’re a young company. Why should I trust you?”</h3><p>You don’t have to yet. We started in November 2025, so we begin with one job and a price agreed in writing. See how we do with that, then decide.</p></article>
 <article><h3>“What if I don’t need AI for this?”</h3><p>We’ll say so on the first call. Sometimes a shared list, or one person in charge of the inbox, fixes the problem for free.</p></article>
 <article><h3>“What happens when it breaks?”</h3><p>At some point, something will. Before we hand over, your team learns what to check, and we agree who fixes what.</p></article></div>
 <figure><figcaption>“Will you keep me in the loop?” We’ll let Melvin answer that.</figcaption><blockquote>“Rahul understood the project immediately, started work right away, and kept me updated with daily progress.”</blockquote><p><strong>Melvin C V</strong>Freelance SEO consultant, Kochi</p>${more(seo,'See what we built for him')}</figure></div></section>`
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
 const desk=desks[path.match(/^\/industries\/([^/]+)/)?.[1]]
 let [heading,em,href,label]=path==='/'?['What does your team','keep doing by hand?','/contact/','Tell us about the task']:
 path==='/about/'?['Discuss a project','with us','/contact/','Get in touch']:
 path==='/water/'?['Want us to','set it up?','/contact/','Show us your AI']:
 path==='/how-it-works/'?['Which job would you','start with?','/contact/','Tell us about it']:
 desk?[...desk.close,'#sample','Get a free sample']:
 opts.reel?['Want us to','set it up?','/contact/?reel='+opts.reel.id,'Set up workflow '+opts.reel.id]:
 opts.pilot?['Plan a','small pilot','/contact/?topic='+opts.pilot.slug,'Discuss this pilot']:
 path==='/assessment/'?['Talk through','your shortlist','/contact/','Get in touch']:
 industries.some(o=>o.path===path)?['What would help','your team?', '/assessment/?industry='+industries.find(o=>o.path===path).slug,'Find my opportunities']:
 path==='/industries/'||path==='/solutions/'?['Which task is','worth changing?','/assessment/','Find my opportunities']:
 path.startsWith('/services/')?['Walk us through','your workflow','/contact/','Discuss your project']:
 ['Where does your team','lose time?','/contact/','Talk to our team']
 if(path==='/contact/'||path==='/thank-you/'||path.startsWith('/legal/')||path==='404.html')return ''
 return `<section class="invitation"><h2>${heading} <em>${em}</em></h2><div>${action(href,label)}<a href="${cal}">Book a call <span aria-hidden="true">↗</span></a></div></section>`
}
