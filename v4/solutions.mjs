import {offers,industries} from './content.mjs'

const cases=[
 ['Staff ask the same questions','Which returns qualify?','In this example, the guide allows returns within 14 days. A colleague checks the cited policy before replying.','Two guides disagree','Show both passages to the policy owner. Hold the reply until they confirm which version applies.','A shared Claude workspace, three reusable tasks and a playbook.'],
 ['Reports take days to prepare','Monday’s report is due','The analyst gets a draft with search clicks and visits for the same week. They check the figures and write the explanation.','Sunday is missing','Flag the missing day and hold the comparison. A blank export could look like a drop in traffic.','A scheduled report from Search Console and GA4, delivered to a review inbox.'],
 ['Calls go unanswered','Sam calls twice about a repair','Dispatch gets one callback, including the first call time and Sam’s request for a visit after four.','Sam opts out of texts','Keep the callback with dispatch. Block further texts and show the contact preference on the task.','A pilot on one phone line with a callback queue and repeat-call checks.'],
 ['Quotes go quiet','A quote reaches its follow-up date','Check that the deal is open and the customer has opted in. Sales approves the reminder.','The customer replies','Stop the reminders and attach the question to the original quote for the salesperson.','A pilot for one group of open quotes with rules for exclusions and replies.'],
 ['Appointments get cancelled','Wednesday at 11 opens up','Reception checks the waitlist. Eligible contacts can ask for the opening and staff confirm one booking.','The slot gets booked by phone','Pause the offer. Keep the existing booking and give reception the list of replies to reconcile.','A waitlist pilot with calendar checks and staff confirmation.']
]
const symbols=[
 'M4 4h16v13H9l-5 4z M8 9h8M8 13h5',
 'M4 19V5h16v14zM8 15v-3m4 3V8m4 7v-5',
 'M5 4h3l2 5-2 2q2 4 5 5l2-2 5 2v3q0 2-3 2Q4 18 3 7q0-3 2-3ZM20 4l-5 5m0-5v5h5',
 'M3 7h18v12H3zM3 8l9 6 9-6',
 'M4 5h16v15H4zM4 10h16M8 3v4m8-4v4M9 15l2 2 4-4',
 'M3 11l9-8 9 8m-16-2v12h14V9M9 21v-7h6v7',
 'M4 21V4h16v17H4ZM12 8v9m-4-4.5h8',
 'M3 21V9h7V3h10v18H3Zm7-12v12m4-13h2m-2 4h2m-2 4h2',
 'M4 10v5h5l10 4V5L9 10H4Zm5 0v5l2 6H8l-2-6m16-5v4'
]
const symbol=i=>`<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.55" aria-hidden="true"><path d="${symbols[i]}"/></svg>`
export const sectors=industries.map((o,i)=>`<a href="${o.path}">${symbol(i+5)}${o.title}</a>`).join('')
export const flyout=`<div class="explore"><a href="/solutions/">Solutions</a><button type="button" aria-label="Show solutions and industries" aria-expanded="false" aria-controls="shortcuts" hidden><svg width="14" height="9" viewBox="0 0 14 9" fill="none" aria-hidden="true"><path d="m1 1 6 6 6-6" stroke="currentColor" stroke-width="2"/></svg></button>
 <div id="shortcuts" hidden><div><strong>Find a <em>solution</em></strong>${offers.map((o,i)=>`<a href="${o.path}">${symbol(i)}${o.title}</a>`).join('')}</div><div><strong>Your <em>industry</em></strong>${sectors}<a href="/solutions/">All solutions ↗</a></div></div></div>`

const phone='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3l2 5-2 2q2 4 5 5l2-2 5 2v3q0 2-3 2Q4 18 3 7q0-3 2-3Z"/><path d="M20 4l-5 5m0-5v5h5"/></svg>'
export const callScene=`<div class="call-flow" role="img" aria-label="Example. Two missed calls from Sam become one callback for dispatch.">
 <div class="incoming">${phone}Sam · Missed call <time>10:02</time></div>
 <div class="incoming">${phone}Sam · Missed call <time>10:06</time></div>
 <svg class="wire" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M0 1H44Q54 1 54 9V104M0 49H54" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
 <div class="assigned"><span>✓</span><div><strong>One callback</strong>Dispatch · Call Sam after 4 pm</div></div>
 </div>`

export function solutions(more,seo){
 return `<section class="picker compare" id="choose"><div><h2>Where do you <em>lose time?</em></h2><p>Choose a task to see what we’d build. Try an exception in each fictional example.</p>
 <div class="choose-list" hidden>${cases.map(([title])=>`<button>${title}<span aria-hidden="true">↗</span></button>`).join('')}</div></div>
 <div aria-live="polite">${cases.map(([problem,example,normal,exception,hold,delivery],i)=>`<article>
 <h3>${offers[i].title}</h3><p>${delivery}</p>
 <div class="trial"><strong>${example}</strong><p>${normal}</p><details><summary>${exception}</summary><p>${hold}</p></details><details><summary>What do we need to start?</summary><p>${offers[i].needs}.</p></details></div>
 ${more(offers[i].path,i===0?'Explore Claude team setup':i===1?'See a sample report':'Explore the pilot')}</article>`).join('')}</div></section>
 <section class="evidence"><div><h2>A faster first draft <em>for one analyst</em></h2><p>One analyst spent two to three working days preparing a client report by hand. We connected Search Console and Google Analytics 4 to the analyst’s inbox.</p>${more(seo,'Read the client story')}</div>
 <div><strong>Under 30 seconds</strong><p>From starting the workflow to receiving the draft in this project. The analyst still checked the figures and explained what changed before sending it on.</p></div></section>
 <section class="buying"><h2>Before you <em>decide</em></h2>
 <div><details><summary>What should I bring to a call?</summary><p>Pick a recent task and remove customer details. Show us how it started, who picked it up and where they had to wait. A rough count of how often it happens helps us judge the value.</p></details>
 <details><summary>Will this work with our tools?</summary><p>We check what your tools can share, which permissions you have and where a person needs to approve a change. A sample export can help us test the idea before connecting accounts.</p></details>
 <details><summary>How do we judge whether it’s worth the cost?</summary><p>Compare the current time and missed work with a small test. Count review time, corrections and ongoing software costs. If a clearer rule or a named owner solves the problem, start there.</p></details>
 <details><summary>How do pricing and timing work?</summary><p>The number of tools, data quality and approval steps shape the work. We agree the scope, price, schedule and acceptance checks with you before building.</p>${more('/contact/','Discuss a project')}</details></div></section>`
}
