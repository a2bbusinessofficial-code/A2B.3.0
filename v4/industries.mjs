import {industries} from './content.mjs'

const briefs=[
 ['16:05','A repair call goes unanswered','A technician is on a ladder. The caller rings again and leaves a postcode.','Dispatch gets one callback with the original call time and the new details. A dispatcher checks the route before promising a visit.','What if two jobs share a phone number?', 'Check the address before merging the calls. Dispatch can split the requests and keep urgent calls on the staffed line.','open callbacks per job','The first call time, postcode and job reference','Dispatch'],
 ['10:00','An 11 am booking falls through','Reception has an hour to fill the opening. Two people on the waitlist say yes.','Reception sees the replies in order, checks the calendar and confirms one booking. The other person stays on the list.','What if someone books by phone?', 'Pause the offer. Reception checks the diary again before replying. Keep the test to fictional scheduling details.','slots confirmed twice','A fictional time slot and opt-in preferences','Reception'],
 ['11:30','A buyer asks for a Saturday viewing','The agent is showing another home. A buyer asks about a two-bedroom property near the station.','The agent gets a short brief alongside the original message and listing. They check access before offering a time.','What if the listing has changed?', 'Flag the old listing. Hold the viewing until the agent checks availability with the owner.','enquiries waiting for an agent','A listing reference and a sample enquiry','The listing agent'],
 ['09:00','A client wants the weekly figures','The account manager needs to explain why search clicks rose while visits stayed flat.','The analyst receives a draft for the same dates from Search Console and GA4. They check tracking and add context before sharing.','What if Sunday’s figures are missing?', 'Hold the comparison and identify the missing source. A blank export could make it look as though traffic dropped to zero.','minutes spent preparing and checking each draft','A completed reporting week and the two source properties','The analyst']
]

export function industryGuide(more,seo){
 return `<section class="field-notes" id="choose"><h2>Four examples from <em>a working day</em></h2>
 <p>These situations use fictional details.</p>
 ${industries.map((o,i)=>{
 const [time,title,story,answer,q,a]=briefs[i]
 return `<article><div><time>${time}</time><h3>${o.title}</h3></div><div><h4>${title}</h4><p>${story} ${answer}</p><strong>${q}</strong><p>${a}</p>${more(o.path,'Explore '+o.title.toLowerCase())}</div></article>`
 }).join('')}</section>
 <section class="proof"><h2>What changed for <em>one analyst?</em></h2><div><p>Preparing a client report by hand took two to three working days. We connected Search Console and Google Analytics 4 to the analyst’s inbox.</p><p>In that project, the draft arrived in under 30 seconds from the start of the workflow. The analyst still checked the figures and explained the changes.</p>${more(seo,'Read the reporting case')}</div></section>
 <section class="proof"><h2>Work in <em>another field?</em></h2><div><p>Bring one recent example with names and private details removed. We’ll trace where the work waited, who picked it up and what they needed to decide.</p>${more('/services/','Compare services by task')}${more('/contact/','Discuss your workflow')}</div></section>`
}
export function pilot(i){
 const [,,,,,,metric,sample,owner]=briefs[i]
 return `<section class="route"><h2>Try it with <em>one example</em></h2><ol><li>${sample}</li><li>${owner} checks the result</li><li>Compare ${metric}</li></ol><p>Run the same example through your current process. Check any corrections before deciding whether to expand the test.</p></section>`
}
