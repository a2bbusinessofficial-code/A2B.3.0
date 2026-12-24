import {sampleForm} from './enquiry.mjs'
// How a project runs, and the pages for the two January outreach groups.
// Timings come from the first-phase offer plan. Change them here only.
export const timing={call:'20 to 30 minutes',map:'3 to 5 working days',build:'7 to 14 working days',total:'two to four weeks'}

const steps=[
 ['Talk',timing.call,'Show us one job your team repeats. We’ll tell you if it’s worth automating.','A straight answer'],
 ['Map',timing.map,'We follow the job from start to finish, then write down what we’d build.','A plan, a fixed price and a date'],
 ['Build',timing.build,'We connect the tools you already use. Your team tests it on real examples.','A tested, working system'],
 ['Hand over','Then it’s yours','Your team learns how to run it, and what to do if it ever stops.','Training, a guide and full access']
]
export function howItWorks(more,action,cal){
 return `<section class="roadmap" id="steps"><h2>One job, done in <em>${timing.total}</em></h2>
 <ol>${steps.map(([name,time,text,got],i)=>`<li><i aria-hidden="true">${i===0?'A':i===3?'B':''}</i><time>${time}</time><h3>${name}</h3><p>${text}</p><p class="got"><b>You get</b> ${got}</p></li>`).join('')}</ol></section>
 <section class="terms"><article><h2>What changes <em>the price</em></h2><ul>
 <li><strong>How many tools</strong> we have to connect</li><li><strong>How tidy your records are</strong> when we start</li><li><strong>How many people</strong> need to approve something</li><li><strong>How much help</strong> you want after handover</li></ul>
 <p>You agree the price in writing before we build anything.</p></article>
 <article><h2>What we need <em>from you</em></h2><ul>
 <li><strong>One person</strong> who does the job today</li><li><strong>A few real examples</strong>, with private details removed</li><li><strong>Access</strong> to the tools the job uses</li><li><strong>A yes or no</strong> when we ask for one</li></ul>
 <p>Access often takes longest, so it helps to start there.</p></article></section>
 <section class="proof"><h2>See one <em>finished</em></h2><div><p>Melvin’s monthly report used to take him two to three days. Now a draft reaches his inbox in under 30 seconds, and he checks it before his client sees it.</p>${more('/case-studies/seo-reporting/','Watch his case study')}</div></section>`
}

// Details in the messages are made up. The free sample and its 24 hours come from outreach version B.
export const desks={
 'property-managers':{
  object:['building','Every request','sorted, answered and logged'],
  cta:'Get a free sample',
  title:'Monday morning, <em>already sorted</em>',lead:'Four messages came in before lunch. Here’s what you’d find next to each one.',
  rows:[
   ['7:10 am','Unit 4B','Water is coming through the kitchen ceiling!','Emergency','hot','Sent straight to your on-call line. A person answers this one.'],
   ['8:25 am','Unit 12','The AC is making that noise again.','This week','','Reply drafted, asking if it still cools. Work order filled in, marked as the second report.'],
   ['9:40 am','Unit 7','When is someone coming for the dishwasher?','Question','','Reply drafted with the booked visit: Thursday, 9 to 11.'],
   ['11:05 am','Unit 4B','Is anyone coming about the ceiling?','Same job','','Added to the 7:10 emergency. Your team sees one job, not two.']],
  sample:['Try it on <em>last week’s messages</em>',
   ['Send us 20 maintenance messages','Take the names, addresses and phone numbers out first.'],
   ['Get them back within 24 hours','Sorted by urgency, each with a drafted reply and a work order line.'],
   ['Decide with your own work in front of you','The sample is free. You only pay if you want the system.']],
  rules:[['Emergencies go to a person','They ring your existing on-call line. The AI never handles them.'],['You approve every reply','Nothing reaches a tenant until someone on your team says yes.'],['You keep your software','Tell us what you manage your units with. We check what it can share before we promise anything.']],
  close:['Which message','is still waiting?']
 },
 'wedding-venues':{
  object:['rings','Every couple','gets a reply while it’s fresh'],
  cta:'Get a free sample',
  title:'Saturday night, <em>already answered</em>',lead:'You’re hosting a wedding. Four couples write to you. Here’s what’s waiting when you sit down.',
  rows:[
   ['9:14 pm','Priya','Is 12 June free for 140 guests? How much is it?','Date and price','','Reply drafted with your real price and two tour times. 12 June is still open.'],
   ['10:02 pm','Hannah','Can we bring our own caterer?','Question','','Reply drafted from your own catering rules.'],
   ['8:30 am','Marcus','We love it. Can we visit on Thursday?','Tour','','Thursday at 4 pm is held. You confirm it.'],
   ['11:20 am','Ella','Could you do anything on the price?','Needs you','hot','Left for you, with the whole conversation beside it. Discounts are your call.']],
  sample:['Try it on <em>five real enquiries</em>',
   ['Send us five recent enquiries','Take the names and phone numbers out first. Add your prices if you can.'],
   ['Get five replies within 24 hours','In your voice, with your real prices and tour times.'],
   ['Decide after you’ve read them','The sample is free. You only pay if you want the system.']],
  rules:[['It sounds like you','We learn from replies you’ve already sent. If one reads wrong, you change it.'],['Your prices, your dates','Replies use your price sheet and calendar. If the answer isn’t there, it asks you.'],['You press send','Nothing reaches a couple until you’ve said yes.']],
  close:['Which couple','is still waiting?']
 }
}
export function desk(o,action,cal,more){
 const d=desks[o.slug]
 return `<section class="inbox" id="day"><h2>${d.title}</h2><p>${d.lead} The details are made up.</p>
 <ul>${d.rows.map(([time,who,text,tag,tone,result])=>`<li><div class="came"><small>${who} <time>${time}</time></small><p>“${text}”</p></div><i aria-hidden="true"></i><div class="done"><b class="${tone}">${tag}</b><p>${result}</p></div></li>`).join('')}</ul></section>
 <section class="sample" id="sample"><div><h2>${d.sample[0]}</h2><ol>${d.sample.slice(1).map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
 <p>This service is new, so try it before you pay for anything.</p></div>${sampleForm(o.slug)}</section>
 <section class="promises"><h2>What stays <em>with you</em></h2><div>${d.rules.map(([a,b])=>`<article><h3>${a}</h3><p>${b}</p></article>`).join('')}</div>${more('/how-it-works/','See how a project runs')}</section>`
}
