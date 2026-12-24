import {email} from './footer.mjs'
const cases=[
 {
  title:'Repeat calls',
  events:[
   ['14:02','Sam calls while the technician is on site. The call goes unanswered.'],
   ['14:03','The workflow checks permission and sends one approved text.','Sorry we missed you. What needs fixing, what’s your postcode and when can we call?'],
   ['14:04','Sam calls again and replies by text.','Boiler service in SW11 1AA. Please call after four.'],
   ['14:08','A third call matches the same open job. Dispatch sees the update on the original task.']
  ],
  count:'3 missed calls',texts:'1 text sent',task:'Call Sam after 4 pm',details:'Boiler service · SW11 1AA',
  owner:'Dispatch',action:'Check the service area and available times before offering a visit.',open:true
 },
 {
  title:'No reply',
  events:[
   ['14:02','Sam’s call goes unanswered. Dispatch gets a task straight away.'],
   ['14:03','The line checks messaging permission and sends the approved reply.','Sorry we missed you. What needs fixing, what’s your postcode and when can we call?'],
   ['14:15','No reply has arrived. The task stays with dispatch. No further text is sent.']
  ],
  count:'1 missed call',texts:'1 text sent',task:'Return Sam’s call',details:'Job details and postcode unknown',
  owner:'Dispatch',action:'Check the call log and call back under the agreed policy. Ask for the missing details.',open:true
 },
 {
  title:'Opted out',
  events:[
   ['14:02','Sam’s call goes unanswered.'],
   ['14:02','The contact record shows a previous opt-out. The workflow blocks the text.'],
   ['14:03','Dispatch receives a review task. No automatic follow-up is scheduled.']
  ],
  count:'1 missed call',texts:'No text sent',task:'Check contact preferences',details:'Messaging blocked',
  owner:'Dispatch supervisor',action:'Check whether a return call is permitted. If it isn’t, close the task without contacting Sam.'
 },
 {
  title:'Answered',
  events:[
   ['14:02','Sam calls the service line.'],
   ['14:02','A colleague picks up and records the job in the booking system.'],
   ['14:06','The phone system marks the call as answered. The missed call workflow stops here.']
  ],
  count:'1 answered call',texts:'No text sent',task:'No callback needed',details:'The team spoke with Sam',
  owner:'No new assignment',action:'The colleague who answered keeps the booking. Dispatch receives no duplicate task.'
 }
]
const steps=[
 ['Connect one line','We check how your provider records answered, missed and forwarded calls. You choose the hours and the person responsible for callbacks.'],
 ['Agree the reply','You approve the wording, when a text is permitted and which requests need immediate staff attention.'],
 ['Route the work','We connect the call log to your inbox or CRM. Staff see the job, contact preferences and last attempt in one place.'],
 ['Test with your team','We replay test calls, check the assigned owner and verify that a failed update reaches someone who can fix it.']
]
const checks=[
 ['Miss a call','One task reaches the correct owner, even if the caller never replies.'],
 ['Ring again about the same job','The open task updates. The caller gets no duplicate text.'],
 ['Call from a shared number','A different address or job goes to staff for a match check.'],
 ['Use an opted-out test contact','No text goes out. The supervisor sees the contact restriction.'],
 ['Answer the call','No recovery task or text is created.'],
 ['Disconnect the task system','The failure alerts the backup owner. Restoring the connection creates no duplicates.']
]
const faq=[
 ['Can we keep our current phone number?','We first check whether your provider can share call events and support the agreed messaging route. If it can’t, we discuss alternatives before you commit.'],
 ['How do you recognise repeat calls?','We ignore duplicate notifications for the same call. For a new call, we check the number against open jobs and compare available details. A shared number or conflicting address goes to staff.'],
 ['What happens outside business hours?','We agree who covers the queue, when staff can respond and whether an approved acknowledgement is appropriate. The message should only promise a time your team can meet.'],
 ['Does the system book a visit?','This pilot prepares the callback. Dispatch checks urgency, service area and availability before confirming a visit.'],
 ['What about urgent calls?','Keep a separate staffed route for urgent requests. A missed call queue or keyword match can miss important details and should never be your emergency response system.'],
 ['What do you need for the first call?','Bring the name of your phone provider, where you log jobs and one fictional example of a missed call. Keep customer numbers and private records out of it.']
]
function scenario(c,i){
 return `<article id="call-${i}" class="call-scene" aria-label="${c.title}">
 <div class="call-history"><h3>${c.title}</h3><ol>${c.events.map(([time,event,sms])=>`<li><time>${time}</time><div><p>${event}</p>${sms?`<blockquote>“${sms}”</blockquote>`:''}</div></li>`).join('')}</ol></div>
 <div class="job"><div class="job-counts"><span>${c.count}</span><span>${c.texts}</span></div>
 <h3>${c.task}</h3><p>${c.details}</p>
 <dl><div><dt>Owner</dt><dd>${c.owner}</dd></div><div><dt>Next step</dt><dd>${c.action}</dd></div></dl>
 ${c.open?`<div class="outcome" hidden><p>Simulate the callback outcome</p><div><button>Reached Sam</button><button>Voicemail</button></div>
 <p role="status">One callback open</p><button class="reset-call" hidden>Reset example ↺</button></div>`:''}
 </div></article>`
}
export function missedCalls({header,action,cal,illustration,workflows}){
 return `<div class="setup callback"><div class="opening">${header}<main id="content">
 <div class="hero-wash"><section class="wrap setup-hero">
 <div><h1>Three missed calls.<br><em>One callback.</em></h1>
 <p>Our missed call recovery pilot groups calls about the same job. Dispatch gets one task with the details, the best time to call and a clear owner.</p>
 <div class="actions">${action('#try','Run the demo')}<a href="${cal}">Discuss the pilot ↗</a></div></div>
 ${illustration}</section></div>
 <div class="fold demo" id="try"><section class="wrap simulator">
 <div class="call-intro"><h2>When the phone<br><em>keeps ringing.</em></h2>
 <p>Choose a scenario to see what dispatch receives. The calls and messages are fictional. Nothing is sent.</p></div>
 <div class="call-picker" role="group" aria-label="Choose a call example" hidden>${cases.map((c,i)=>`<button aria-controls="call-${i}" aria-pressed="${i===0}">${c.title}</button>`).join('')}</div>
 <div class="call-announcement" role="status"></div>
 ${cases.map(scenario).join('')}
 <a class="guide-link" href="/guides/repeat-missed-calls/">How to handle repeat calls ↗</a>
 </section></div>
 <div class="delivery fold"><section class="wrap process">
 <h2>Start with one line.<br><em>Give every callback an owner.</em></h2>
 <ol>${steps.map(([title,text],i)=>`<li><span aria-hidden="true">0${i+1}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol>
 </section>
 <section class="wrap checks">
 <div><h2>Test the line<br><em>before launch.</em></h2><p>Use test numbers and a private queue. Check each result with the person who handles callbacks. If a check fails, fix it and run the test again.</p>
 <button class="print-checks" hidden>Print or save the checklist ↓</button></div>
 <div data-fold="Open the checklist"><div class="test-progress" hidden><span role="status">0 of 6 checks complete</span><progress value="0" max="${checks.length}"></progress></div>
 ${checks.map(([title,body])=>`<label><input type="checkbox"><span><strong>${title}</strong>${body}</span></label>`).join('')}
 <p class="local-note">For your own tests. Ticking a box doesn’t run a test. Selections clear when you reload.</p></div></section>
 </div>
 <div class="answers fold"><section class="wrap columns">
 <div><h2>Questions about<br><em>the pilot.</em></h2></div>
 <div>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
 <section class="wrap templates"><h2>Try a free <em>n8n template.</em></h2>
 <p>These standalone examples use their own booking and routing rules. Review the setup notes before testing.</p>
 <div>${[0,10,20].map(i=>`<a href="${workflows[i].path}">${workflows[i].title} ↗</a>`).join('')}</div></section>
 <section class="wrap close-setup"><div><h2>Who gets the<br><em>next missed call?</em></h2>
 <p>Tell us what happens when nobody can pick up. We’ll map the route from your phone line to the person who calls back.</p>
 <div class="actions">${action(cal,'Discuss the pilot')}<a href="mailto:${email}?subject=Missed%20call%20recovery">${email}</a></div></div>
 <img src="/assets/logos/newlogo-white.png" width="144" height="144" alt=""></section></div>
 </main></div></div>`
}
