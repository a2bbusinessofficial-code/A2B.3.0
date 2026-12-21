import {industries} from './content.mjs'

const briefs=[
 ['16:05','A repair call goes unanswered','A technician is on a ladder. The caller rings again and leaves a postcode.','Dispatch gets one callback with the original call time and the new details. A dispatcher checks the route before promising a visit.','What if two jobs share a phone number?', 'Check the address before merging the calls. Dispatch can split the requests and keep urgent calls on the staffed line.','open callbacks per job','The first call time, postcode and job reference','Dispatch'],
 ['10:00','An 11 am booking falls through','Reception has an hour to fill the opening. Two people on the waitlist say yes.','Reception sees the replies in order, checks the calendar and confirms one booking. The other person stays on the list.','What if someone books by phone?', 'Pause the offer. Reception checks the diary again before replying. Keep the test to fictional scheduling details.','slots confirmed twice','A fictional time slot and opt-in preferences','Reception'],
 ['11:30','A buyer asks for a Saturday viewing','The agent is showing another home. A buyer asks about a two-bedroom property near the station.','The agent gets a short brief alongside the original message and listing. They check access before offering a time.','What if the listing has changed?', 'Flag the old listing. Hold the viewing until the agent checks availability with the owner.','enquiries waiting for an agent','A listing reference and a sample enquiry','The listing agent'],
 ['09:00','A client wants the weekly figures','The account manager needs to explain why search clicks rose while visits stayed flat.','The analyst receives a draft for the same dates from Search Console and GA4. They check tracking and add context before sharing.','What if Sunday’s figures are missing?', 'Hold the comparison and identify the missing source. A blank export could make it look as though traffic dropped to zero.','minutes spent preparing and checking each draft','A completed reporting week and the two source properties','The analyst']
]

export function district(places){
 const groups=Array.from(places.matchAll(/<g class="place(?: active)?">([\s\S]*?)<\/g>/g),m=>m[1].replace(/<use href="#(?:plant|tree|van)"[^>]*\/>/g,''))
 const blocks=[[ -52,104,.81],[254,72,.98],[463,2,1.36],[862,89,.89]]
 const lights=Array.from({length:5},(_,i)=>`<rect x="${808+i*21}" y="${133+(i%2)*21}" width="9" height="14" fill="#ceffe7" stroke="none" style="animation-delay:-${i*.9}s"/>`).join('')
 return `<svg viewBox="-24 -76 1340 495" class="district" role="img" aria-label="A service van travels past a house, a clinic, an apartment building and an agency." fill="none" stroke="#93e5c1" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">
 ${places.match(/<defs>[\s\S]*?<\/defs>/)[0]}
 <defs>
 <linearGradient id="reflection" x2="0" y2="1"><stop stop-color="#0fa675" stop-opacity=".24"/><stop offset="1" stop-color="#0fa675" stop-opacity="0"/></linearGradient>
 <radialGradient id="lamp-glow"><stop stop-color="#caffde" stop-opacity=".42"/><stop offset="1" stop-color="#ceffe7" stop-opacity="0"/></radialGradient>
 <g id="lamp"><path d="M0 264V156q0-14 14-14h22"/><circle cx="30" cy="145" r="46" fill="url(#lamp-glow)" stroke="none"/><path d="M21 144h18" stroke="#dbffe5" stroke-width="6"/></g>
 </defs>
 <circle cx="835" cy="137" r="199" fill="url(#sky)" stroke="none"/>
 <path d="M54 262h1172l70 135H0Z" fill="url(#reflection)" stroke="none"/>
 <g fill="#bcffe6" stroke="none">${[78,155,272,384,444,558,622,961,1085,1202].map((x,i)=>`<circle cx="${x}" cy="${(i*29)%112-38}" r="${i%2?3:2}"/>`).join('')}</g>
 <path d="M488 21q12-1 20 10q8-14 21-15m20-30q9 0 15 9q9-12 18-12"/>
 <g opacity=".55"><path d="M0 256h1280M29 144h173m68-84h93m15 0h29m720 13h88m-66 14h84M571 90h103M21 160h90"/>
 <path d="M135 255V108h70v147m116 0V96h77v159m144 0V128h65V89h71v166m301 0V84h79v171" fill="url(#windows)"/></g>
 ${groups.map((group,i)=>`<g class="building" transform="translate(${blocks[i][0]} ${blocks[i][1]}) scale(${blocks[i][2]})">${group}</g>`).join('')}
 <g class="lit">${lights}</g>
 <use href="#tree" x="42" y="256"/><use href="#tree" x="307" y="256"/><use href="#tree" x="690" y="256"/><use href="#tree" x="1004" y="256"/><use href="#tree" x="1270" y="256"/>
 <use href="#lamp" x="24"/><use href="#lamp" x="353"/><use href="#lamp" x="675"/><use href="#lamp" x="1029"/><path d="M8 264h1264M30 348h1220"/><path d="M0 316h1280" stroke-dasharray="27 24" opacity=".5"/>
 <g class="street-van"><g transform="translate(92 305) scale(1.36)"><path d="M119-14l65-9v21l-65-6" stroke="none" fill="#9effca" opacity=".23"/><use href="#van" stroke="#93ffce"/><rect x="33" y="-33" width="10" height="10" rx="5" fill="#00df81"/></g></g>
 </svg>`
}

export function industryGuide(more,seo){
 return `<section class="picker sectors" id="choose"><div><h2>What lands on <em>your desk?</em></h2><p>Choose your industry to follow a fictional request from the first message to the person who makes the decision.</p>
 <div class="choose-list" hidden>${industries.map(o=>`<button>${o.title}<span aria-hidden="true">→</span></button>`).join('')}</div></div>
 <div aria-live="polite">${industries.map((o,i)=>{
 const [time,title,story,answer,q,a]=briefs[i]
 return `<article><h3>${title}</h3><div class="record"><p><time>${time}</time> ${story}</p><p>${answer}</p></div>
 <details><summary>${q}</summary><p>${a}</p></details>
 ${more(o.path,'Explore '+o.title.toLowerCase())}</article>`
 }).join('')}</div></section>
 <section class="proof"><h2>What changed for <em>one analyst?</em></h2><div><p>Preparing a client report by hand took two to three working days. We connected Search Console and Google Analytics 4 to the analyst’s inbox.</p><p>In that project, the draft arrived in under 30 seconds from the start of the workflow. The analyst still checked the figures and explained the changes.</p>${more(seo,'Read the reporting case')}</div></section>
 <section class="proof"><h2>Work in <em>another field?</em></h2><div><p>Bring one recent example with names and private details removed. We’ll trace where the work waited, who picked it up and what they needed to decide.</p>${more('/services/','Compare services by task')}${more('/contact/','Discuss your workflow')}</div></section>`
}
export function pilot(i){
 const [,,,,,,metric,sample,owner]=briefs[i]
 return `<section class="route"><h2>Try it with <em>one example</em></h2><ol><li>${sample}</li><li>${owner} checks the result</li><li>Compare ${metric}</li></ol><p>Run the same example through your current process. Check any corrections before deciding whether to expand the test.</p></section>`
}
