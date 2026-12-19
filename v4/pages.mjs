import {instrument} from './studio.mjs'
import {services,industries,offers,guides} from './content.mjs'

const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const nodes=w=>w.data.nodes.filter(n=>!n.type.endsWith('stickyNote'))
export function hero(path,title){
 const heads={
 '/solutions/':'Which task should you|automate?',
 '/services/':'How we work|with your team',
 '/industries/':'Where does the work|slow down?',
 '/workflows/':'Free n8n|templates',
 '/assessment/':'Find my|opportunities',
 '/contact/':'What does your team keep doing|by hand?',
 '/about/':'The team|behind A2B',
 '/case-studies/':'Client|work',
 '/case-studies/seo-reporting/':'A reporting draft in|under 30 seconds',
 '/guides/':'Practical|guides',
 '/resources/':'Try a|workflow',
 '/faq/':'Questions|before a call',
 '/company/':'A2B|AI Technologies',
 [offers[3].path]:'Lead|reactivation',
 [offers[4].path]:'Appointment|recovery',
 [guides[0].path]:'Which recurring task should you|automate first?',
 [guides[1].path]:'How to compare GA4 and Search Console for|the same week',
 [guides[2].path]:'How to handle repeat|missed calls'
 }
 const parts=(heads[path]||title.replace(/ (\S+)$/,'|$1')).split('|')
 return parts.length===1?(path==='/industries/clinics/'?'Your clinic’s <em>front desk</em>':title):parts[0]+' <em>'+parts[1]+'</em>'
}

export function scene(path,art,w){
 const glass=(type,body)=>`<div class="object ${type}" aria-hidden="true"><div>${body}</div></div>`
 if(w){
  const list=nodes(w)
  return glass('blueprint',`<strong>n8n <b> / ${w.id}</b></strong>${list.slice(0,3).map(n=>`<span>${escapeText(n.name)}</span>`).join('')}<small>${list.length} nodes · ${w.keyword}</small>`)
 }
 if(path===offers[4].path)return glass('diary','<strong>Wednesday</strong><span>10:00</span><span>11:00 <b>Open</b></span><span>12:00</span>')
 if(path===offers[3].path)return glass('quote','<strong>Quote <b>#048</b></strong><hr><hr><hr><span>New reply ↗</span>')
 if(path.startsWith('/case-studies/'))return glass('timer','<strong>00<b>:</b>30</strong><span>Draft in inbox ✓</span>')
 return `<div class="render ${art||'plan'}" aria-hidden="true">${instrument(art)}</div>`
}

const examples=[
 [['No reply','Closed deal','Opted out','New reply'],
 ['Quote #048 is open. The agreed follow-up date has passed and the contact has opted in.','Sales can approve one reminder. Check the deal and permission again before sending.'],
 ['The quote was accepted yesterday. An older export still lists it as open.','The current deal status takes priority. Remove it from the reminder list.'],
 ['The contact withdrew permission after the list was prepared.','Suppress the reminder and record the opt-out. Keep the contact out of later imports.'],
 ['A customer asks if the quote covers a smaller job.','Stop reminders. Send the original quote and the question to the salesperson who owns it.']],
 [['Slot opens','Two replies','Calendar changes','Staff confirms'],
 ['Reception releases Wednesday at 11 am.','Check availability and contact preferences. The offer should say that reception will confirm the time.'],
 ['Two replies arrive a minute apart for the same opening.','Keep both replies in order. Leave both unconfirmed until reception checks the calendar.'],
 ['Someone books the slot by phone while a reply is on its way.','Pause the offer. Show reception the conflict and leave the existing booking in place.'],
 ['The opening is still free when reception selects the first eligible reply.','Reserve once in the calendar, then confirm with one person. Close the offer and update the other contact.']]
]
const exceptions=[
 ['Owner assigned','The next three quotes all have owners. Two still sit for days.','Check how staff see the due date. Test a shared reminder against the current process.'],
 ['Already saved','The CRM saved the enquiry, then timed out before acknowledging it.','Look up the original reference before retrying. Reuse the saved record.'],
 ['Conflicting policies','Two documents give different return windows.','Hold the draft. Show the policy owner both passages and ask which version applies.'],
 ['Restricted access','A new starter requests a proposal from a restricted account.','Keep the proposal private and point them to an approved training example.'],
 ['Missing order','The order feed stops before dispatch can verify the quantity.','Pause dispatch. Give the manager a manual check and record who released the order.'],
 ['Late delivery','The original report arrives while the owner investigates.','Match the run ID to the delivered draft and close the alert without resending.']
]
export function scenario(o){
 const pilot=offers.indexOf(o)-3, service=services.indexOf(o), sector=industries.indexOf(o)
 const story=!o.input
 const events=['A visit after four','One hour to fill','A Saturday viewing','Clicks rose. Visits stayed flat.']
 const [labels,...cases]=story?[
 ['Manual preparation','Timed run','Analyst review'],
 ['2 to 3 working days','The analyst collected search and traffic figures, checked the dates and assembled the report by hand.'],
 ['Under 30 seconds','The clock started when n8n ran. It stopped when the draft reached the analyst’s inbox.'],
 ['Outside the timer','The analyst still checked the figures, explained changes and chose what to share with the client.']
 ]:pilot>=0?examples[pilot]:sector>=0?
 [['First request','Next step','Exception'],[events[sector],o.input],['Who picks it up?',o.output],[o.question,o.answer]]:
 [['First test',exceptions[service][0]],[o.input,o.output],exceptions[service].slice(1)]
 return `<section id="try" class="exercise"><div><h2>${story?'What did we time?':pilot===0?'Who gets a reminder?':pilot===1?'Who gets the opening?':sector>=0?'Follow one request':'Test the handoff'}</h2>
 <p>${story?'These timings cover different parts of the job.':'Choose a situation to see what your team would do in this fictional example.'}</p>
 <div class="choices" hidden>${labels.map(t=>`<button>${t}</button>`).join('')}</div></div>
 <div aria-live="polite">${cases.map(([a,b])=>`<article><h3>${a}</h3><p>${b}</p></article>`).join('')}</div></section>`
}

export function flow(w){
 const list=nodes(w)
 return `<section class="flow"><h2>Inside this template</h2><p>Reel ${w.id} · ${w.keyword} · ${w.trade==='hvac'?'HVAC':w.trade}<br>Explore ${list.length} nodes. Expand a step to see where it leads. Branches depend on the data you supply.</p>
 <div>${list.map((n,i)=>{
 const outputs=Object.values(w.data.connections[n.name]||{}).flat(2).map(c=>c.node)
 return `<details><summary><b>${String(i+1).padStart(2,'0')}</b>${escapeText(n.name)}</summary><p>${escapeText(n.type.split('.').pop())} · ${outputs.length?'Next → '+outputs.map(escapeText).join(' / '):'End of this branch'}</p></details>`
 }).join('')}</div></section>`
}

export function checklist(items){
 return `<section id="checks"><div><h2>Work through one example</h2><p role="status"></p><button hidden>Print checklist</button></div>
 <div>${items.map(([a,b])=>`<section><h3><label><input type="checkbox"> ${a}</label></h3><p>${b}</p></section>`).join('')}</div></section>`
}
