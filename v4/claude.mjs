import {email} from './footer.mjs'
// Sample inputs, never submitted to a model or stored.
const tasks=[
 {
  removed:'Our usual support hours are Monday to Friday.',status:'Support policy missing',name:'Client email',request:'“Can your team cover our Saturday launch?”',
  file:'Support policy',source:'Standard support runs Monday to Friday. Weekend cover needs written approval from the support lead.',
  rule:'Use the current policy. Flag any promise that needs approval.',
  title:'Re: Saturday launch',draft:'Our usual support hours are Monday to Friday. I’ll check with our support lead about Saturday and get back to you.',
  review:'The support lead confirms availability before anyone promises weekend cover.',
  change:'Remove the support policy',missing:'No approved support hours are available.',alternate:'I’ll check with our support lead about Saturday and get back to you.',decision:'What if the policy is missing?',exception:'The draft leaves out the hours. Ask the support lead for the current policy before quoting them.'
 },
 {
  removed:'We can quote for a second session once we know the group size.',status:'Price lists disagree',name:'Proposal',request:'“Please include a second workshop in the proposal.”',
  file:'Workshop scope',source:'The standard package covers one workshop for up to ten staff. Extra sessions are quoted separately.',
  rule:'Separate the agreed scope from requested extras. Leave unapproved prices blank.',
  title:'Training scope',draft:'The package includes one workshop for up to ten people. We can quote for a second session once we know the group size.',
  review:'The account lead checks the scope and sets the price for the extra session.',
  change:'Use conflicting price lists',missing:'The first workshop covers up to ten people. One list includes a second session. Another charges separately. Neither has an approval date.',alternate:'The package includes one workshop for up to ten people. We’ll confirm the terms for a second session separately.',decision:'What if two rate sheets disagree?',exception:'The draft makes no price commitment. The account lead must confirm which list applies.'
 },
 {
  removed:'down from 12 last Friday',status:'No previous count',name:'Weekly update',request:'“What changed in our enquiry queue this week?”',
  file:'Friday team notes',source:'Last Friday, 12 enquiries were open. This Friday, 7 are open. Two of the seven still need an owner.',
  rule:'Compare the two snapshots. Identify unassigned work without guessing why the total changed.',
  title:'Friday handover',draft:'We have 7 open enquiries, down from 12 last Friday. Two still need an owner before the next shift.',
  review:'The shift lead checks the queue and assigns the two enquiries. The figures alone can’t tell us how many sales closed.',
  change:'Remove last week’s count',missing:'This Friday, 7 enquiries are open. Two still need an owner.',alternate:'We have 7 open enquiries this Friday. Two still need an owner. Last week’s count is unavailable.',decision:'What if last week’s figure is missing?',exception:'Check today’s count and assign the two enquiries. Leave out the comparison until last week’s count is verified.'
 }
]

const stages=[
 ['Pick three tasks','In a 45-minute discovery session, we choose three recurring tasks and agree how your team will judge each result.'],
 ['Build the workspace','We organise approved documents in Claude Projects, write instructions and add useful skills. We check access before connecting supported tools.'],
 ['Practise together','Your team tries a fresh example in a recorded live session. You keep the recording and a playbook covering prompts, approvals and data rules.'],
 ['Check in on day 14','We review where drafts fell short, adjust the instructions and name an owner for each source.']
]
const questions=[
 ['Is this a good fit for our team?','It works best when several people repeat a task and someone can verify the result. If your team disagrees about the underlying policy, settle that first.'],
 ['What should we bring to the first call?','Bring one recurring task, a fictional or redacted example and the name of the person who checks it. We can choose the other tasks together.'],
 ['Do we need a Claude subscription?','We check your current plan, access and sharing needs before agreeing the setup. We confirm any licence costs and connector requirements with you before you buy anything.'],
 ['Who controls access to our documents?','Your team decides which sources to use and who can see them. We review permissions with your workspace owner. Keep passwords, patient information and unapproved customer records out of the examples.'],
 ['Can Claude send replies automatically?','The setup shown here prepares drafts for staff to review. Sending a message or updating a live record needs separate approval, permissions and testing.'],
 ['How much does setup cost?','We quote after reviewing the three tasks, your source material and any integrations. You’ll see the scope, fees and proposed schedule before you commit.']
]

function example(t,i){
 return `<article id="task-${i}" class="sheet-demo" aria-label="${t.name} example">
  <div class="request"><h3>${t.request}</h3></div>
  <details class="source"><summary>Source &amp; instructions <span class="source-name" data-file="${t.file}" data-missing="${t.status}">${t.file}</span></summary>
    <p><strong>${t.file}</strong> <span data-alternate="${t.missing}">${t.source}</span></p><p><strong>Instruction</strong> ${t.rule}</p>
  </details>
  <label class="scenario" hidden><input type="checkbox" role="switch">${t.change}</label>
  <div class="draft"><h3>Draft · ${t.title}</h3><p data-alternate="${t.alternate}">${t.draft.replace(t.removed,'<mark>'+t.removed+'</mark>')}</p>
   <div class="removed" hidden><span>Removed from the draft</span><del>${t.removed}</del></div></div>
  <div class="review"><p data-alternate="${t.exception}">${t.review}</p></div>
  <details class="exception"><summary>${t.decision}</summary><p>${t.exception}</p></details>
 </article>`
}

export function claude({header,action,cal,illustration}){
 return `<div class="setup">
 <div class="opening">${header}
 <main id="content">
 <div class="hero-wash"><section class="wrap setup-hero">
  <div>
  <h1>Claude, set up for<br><em>how you work.</em></h1>
  <p>Stop pasting the same rules into every chat. We set up Claude for three weekly tasks using your approved guides, then train your team to check the drafts.</p>
  <div class="actions">${action('#examples','Try a task')}<a href="${cal}">Discuss setup ↗</a></div></div>
  ${illustration}
  </section></div>
 <div class="fold demo" id="examples">
 <section class="wrap columns">
  <div class="demo-intro">
   <h2>Change the source.<br><em>Check the draft.</em></h2>
   <p>Pick a task. Change the information available to Claude and see which sentence needs to change.</p>
   <div class="task-picker" role="group" aria-label="Choose a sample task" hidden>
    ${tasks.map((t,i)=>`<button type="button" aria-controls="task-${i}" aria-pressed="${!i}">${t.name}</button>`).join('')}
   </div>
   <p class="note">Fictional examples with prewritten drafts.</p>
   <a class="book-jump" href="#playbook">Try the team’s review exercise ↓</a>
  </div>
  <div class="workspace" aria-live="polite">${tasks.map(example).join('')}<a class="book-jump phone-jump" href="#playbook">Try the team’s review exercise ↓</a></div>
 </section></div>
 <div class="delivery fold"><section class="wrap process">
  
  <h2>Set up together. <em>Run by your team.</em></h2>
  <ol>${stages.map(([title,copy],i)=>`<li><span aria-hidden="true">0${i+1}</span><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}</ol>
 </section>
 ${playbook()}</div>
 <div class="fold answers"><section class="wrap columns">
  <div><h2>Questions about<br><em>the setup.</em></h2></div>
  <div>${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
 </section>
 <section class="wrap close-setup"><div><h2>What do you keep<br><em>explaining to Claude?</em></h2>
 <p>Bring one example with private details removed. On the first call, we’ll identify the rule Claude needs and the decision your team keeps.</p>
 <div class="actions">${action(cal,'Book a first call')}<a href="mailto:${email}?subject=Claude%20team%20setup">${email}</a></div></div>
 <img src="/assets/logos/newlogo-white.png" width="144" height="144" alt=""></section></div>
 </main></div></div>`
}

function playbook(){
 return `<section class="wrap handbook" id="playbook" aria-labelledby="book-heading">
 <div class="book-intro">
  <div><h2 id="book-heading">Would you <em>send this?</em></h2></div>
  <p>In training, we ask a colleague to check a fresh draft using only the playbook. Try this fictional example. No message will be sent.</p>
 </div>
 <div class="spread" data-fold="Open the exercise">
  <div class="leaf rules">
   <div class="folio"><img src="/assets/logos/primarylogo-black.png" alt="A2B AI Technologies"> <span>Team playbook &nbsp; / &nbsp; 01</span></div>
   <h3>Weekend support</h3>
   <div class="book-section"><h4>Check the source</h4>
    <p>Standard cover runs Monday to Friday. Weekend support needs written approval from the support lead for the specific date.</p>
   </div>
   <div class="book-section"><h4>Give Claude this instruction</h4>
    <p id="instruction">Draft a short reply using the approved support policy. If the requested date falls outside normal cover, ask me for written approval for that date. Without it, leave the date unconfirmed and flag the next step separately.</p>
    <button type="button" class="copy-rule" hidden>Copy practice prompt</button><span class="copy-result" role="status"></span>
   </div>
   <div class="book-section"><h4>Before you send</h4><p>Check the date and the approval record. Keep internal notes out of the customer’s reply.</p></div>
  </div>
  <div class="leaf practice-page">
   <div class="folio"><span>Practice request</span><span>02</span></div>
   <h3>“Can we move our cover from Saturday to Sunday?”</h3>
   <p>The support lead signed off on Saturday. The customer has since moved the launch to Sunday.</p>
   <div class="book-section"><h4>Claude’s sample draft</h4>
    <blockquote>Thanks for the update. We’ve moved your cover to Sunday. The team will be ready for launch.</blockquote>
   </div>
   <fieldset hidden><legend>What would you do?</legend>
    <button type="button" aria-pressed="false">Ready to send</button><button type="button" aria-pressed="false">Hold for review</button>
   </fieldset>
   <div class="verdict" role="status" aria-live="polite">
    <strong></strong><p></p>
   </div>
   <div class="paper-answer" hidden><h4>Would you send this reply? Write your version below.</h4><div class="writing-space"></div><b>Answer key</b> Hold the reply. Saturday’s approval only covers Saturday. Ask the support lead to confirm Sunday in writing.</div>
   <details class="key"><summary>Check your answer</summary>
    <p>Hold the reply. Saturday’s approval only covers Saturday. Ask the support lead to confirm Sunday in writing.</p>
    <p>“Thanks for letting us know. I’ll check Sunday with our support lead and get back to you.”</p>
   </details>
  </div>
 </div>
 <div class="book-actions"><button type="button" class="print-book" hidden>Print or save this sample ↓</button>
 <a href="/guides/first-recurring-task/">How to choose your first task ↗</a></div>
 </section>`
}
