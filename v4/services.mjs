import {services} from './content.mjs'

const problems=[
 ['We’re unsure where to start','Three quotes went unanswered last week. First, check who was supposed to reply.','A map of the work, a ranked shortlist and a test for the first change.','If an inbox owner fixes the delay, give them the job and check again next week.'],
 ['We enter the same details twice','A new enquiry should reach the right person in the CRM, even if the connection drops.','Connected tools, a record of each handoff and a safe way to retry a failed update.','If the same field means different things to two teams, agree on a definition first.'],
 ['Staff keep looking up the same answers','A buyer asks for a late return. The assistant can find the policy and flag the exception for a manager.','An assistant that cites approved sources, plus a queue of questions for staff.','If nobody owns the policy, choose a reviewer before using it to draft replies.'],
 ['People use different versions','Two proposals describe the same service differently. Give staff a single place to find the approved wording.','A shared workspace with role permissions, reusable tasks and a training exercise.','If the only problem is an old file, archive it and share the current link.'],
 ['Our software misses a step','An attachment says twelve units. The email says ten. Dispatch needs a screen to resolve the mismatch.','A purpose-built review screen, a record of approvals and a fallback if the order feed fails.','Check whether your current system can enforce the rule before building a new tool.'],
 ['An existing workflow keeps failing','A report misses its delivery window. The owner needs to know whether the draft exists before trying again.','Repairs, failure alerts, agreed monitoring hours and a recovery guide.','Start with a failed run and the last successful one. A changed permission may explain the gap.']
]
export function serviceGuide(more,seo){
 return `<section class="picker service-picker" id="choose"><div><h2>What slows <em>your team down?</em></h2>
 <div class="choose-list" hidden>${problems.map(([problem])=>`<button>${problem}<span aria-hidden="true">→</span></button>`).join('')}</div></div>
 <div aria-live="polite">${services.map((s,i)=>`<article><h3>${s.title}</h3><p>${problems[i][1]}</p>
 <h4>What you get</h4><p>${problems[i][2]}</p>
 <details><summary>What should we check first?</summary><p>${problems[i][3]}</p></details>
 ${more(s.path,'Explore '+['AI strategy','workflow automation','AI agents','team workspaces','custom development','maintenance'][i])}</article>`).join('')}</div></section>
 <section class="handoff"><div><h2>What happens when a <em>connection fails?</em></h2>
 <p>Imagine a customer requests a quote. The CRM saves it, but the connection drops before confirming. A second attempt could give two people the same job.</p>
 <p>Retry the handoff to see how checking the original reference keeps one person responsible for the quote.</p>
 ${more(services[1].path,'See how we connect your tools')}</div>
 <div class="ledger"><h3>Quote request #1042</h3>
 <ol><li>Enquiry received <b>09:12</b></li><li>CRM confirmation lost <b>09:13</b></li><li class="recheck">Existing request found <b>09:14</b></li></ol>
 <div role="status"><strong>One open task</strong><p>Dispatch keeps the original request. The retry adds no duplicate.</p></div>
 <button hidden>Retry the handoff →</button></div></section>
 <section class="ownership"><h2>How a project <em>works</em></h2><div>
 <div><h3>Agree on the outcome</h3><p>Show us one recent job with private details removed. We identify the delay, check access and agree on scope, cost and timing before building.</p></div>
 <div><h3>Test with the person doing the job</h3><p>Run a typical request and a difficult one. Compare both with your current process, including the time spent checking and correcting the result.</p></div>
 <div><h3>Hand over the controls</h3><p>Your team practises with a fresh example and learns how to spot a failure. We agree who handles repairs and which changes need approval.</p></div></div></section>
 <section class="proof work-proof"><h2>Where we’ve <em>done this</em></h2><div><p>One analyst spent two to three working days preparing a client report by hand. We connected Search Console and Google Analytics 4 to a reporting workflow.</p><p>In that project, the draft reached the analyst’s inbox in under 30 seconds from the start of the workflow. Review and interpretation came afterwards.</p>${more(seo,'Read the reporting case')}</div></section>`
}
