import {industries,offers,services,guides} from './content.mjs'

const picture=key=>`<img class="task-art" src="/studio/b-${key}.png" width="160" height="160" alt="">`
const offerIcons=['plan','gears','connect','discover','run']

export const tools=['discover','plan','gears','connect','run']
export const storyArt=['inbox','records','draft','approval','customers']
export function instrument(key){
 return `<span class="instrument kinetic" data-motion="${key}" aria-hidden="true"><img src="/studio/b-${key}.png" alt=""><canvas width="176" height="176" hidden></canvas></span>`
}
export function homeArt(html){
 return html.replace(/{{(\w+)}}/g,(tag,key)=>storyArt.includes(key)?instrument(key):tag)
}
const questions=[
 'The same caller rings twice. Who calls back?',
 'One slot. Two replies. Who gets it?',
 'Can you promise a Saturday viewing?',
 'Sunday’s data is late. Can the report go out?'
]
export const industryLinks=`<nav class="field-links" aria-label="Industry examples">${industries.map((o,i)=>
 `<a href="${o.path}">${picture(['connect','run','plan','gears'][i])}<strong>${o.title} <span aria-hidden="true">↗</span></strong><span>${questions[i]}</span></a>`).join('')}</nav>`

const notes=new Map()
function note(path,title,text,link,label){
 const kind=offerIcons[offers.findIndex(o=>o.path===path)] || services.find(o=>o.path===path)?.art ||
  ['connect','run','plan','gears'][industries.findIndex(o=>o.path===path)] ||
  (path.startsWith('/case-studies/')?'gears':({'/services/':'gears','/solutions/':'connect','/assessment/':'discover','/guides/':'plan','/workflows/':'run'})[path])
 notes.set(path,`<aside class="reading-note">${kind?picture(kind):''}<h2>${title}</h2><p>${text}</p>${link?`<a href="${link}">${label} ↗</a>`:''}</aside>`)
}
note('/services/','When a checklist is enough','If a quote stalls because nobody owns the follow-up, name an owner first. If that person still has to check three systems for a reply, connect the systems.','/guides/first-recurring-task/','Choose a first task')
note('/solutions/','What should happen if a customer replies?','Imagine a reminder is due at noon. At 11:59, the customer asks for a smaller job. The reminder should stop and the question should reach the person who priced the work.',offers[3].path,'See the follow-up rules')
note('/case-studies/','What did we time?','The clock started when the workflow ran and stopped when the draft landed in the analyst’s inbox. Reading the report and advising the client happened afterwards.')
note('/case-studies/seo-reporting/','What the analyst still owned','Search clicks and website sessions can move in different directions. The draft put both figures together. The analyst investigated the gap and decided what to tell the client.',offers[1].path+'#sample','Inspect a sample report')
note('/workflows/','Start with a test that should fail','Try a follow-up with a quote marked as accepted. If the workflow still sends a reminder, you’ve caught a problem before a customer does.',guides[0].path,'Plan a small test')
note('/resources/','Have a task in mind?','Open a template to see which accounts it needs and how it handles the work. If you’re still choosing a task, start with the assessment.','/assessment/','Get three suggestions')
note('/guides/','The most useful test is often the awkward one','Bring a duplicate call, a week with missing data or a request that needed an exception. A good workflow should show your team where to step in.')
note('/assessment/','What you’ll take away','Three tasks to consider, the tools each one needs and a suggested check for your team. Save the results as a text file, even if you never book a call.')
note('/contact/','A useful first message','“We send quotes from our inbox and track replies in a spreadsheet. Sometimes two people follow up on the same job. Can we give each quote one owner?”')
note('/company/','Who does the work?','Meet the four engineers behind A2B and see how the team divides the work.','/about/','Meet the team')
note('/faq/','Do we have to change software?','Start with what you already use. We’ll check what it can share and where a connection would require a different plan or a manual step.')
const offerNotes=[
 ['“Can you cover our Saturday launch?”','Your policy covers weekdays. A useful draft says the support lead will check Saturday availability. It leaves the promise to the person who can approve it.'],
 ['Six days can look like a bad week','In our example, Sunday’s figures arrive late. The draft holds the comparison so a missing day never turns into a false decline.'],
 ['Two calls. One repair.','A caller leaves a postcode, then calls back with a better time. Dispatch should see both details together and keep the first call time.'],
 ['A signed quote changes everything','Yesterday’s list still says the quote is open. Today’s order record says the customer accepted. The order record should stop the reminder.'],
 ['A booking comes in by phone','A waitlist reply arrives a moment later. Reception needs the latest calendar entry before confirming anything.']
]
offers.forEach((o,i)=>note(o.path,...offerNotes[i]))
industries.forEach((o,i)=>note(o.path,questions[i],o.output))
services.forEach(s=>note(s.path,'What you take away',s.delivery))
guides.forEach((g,i)=>note(g.path,...[
 ['Try it on three recent jobs','If each person followed a different rule, agree on the rule first. If they all copied the same details between systems, start there.'],
 ['Check the dates before the trend','A seven-day week compared with a six-day week can create a misleading drop. Check the date range, time zone and last complete day.'],
 ['A phone number can belong to two jobs','Compare the address and job details before combining repeat calls. Send uncertain matches to dispatch.']
][i]))
export function reading(path,w){
 if(w)return `<aside class="reading-note"><h2>Before you switch it on</h2><p>${w.test}</p></aside>`
 if(path==='/industries/')return industryLinks
 return notes.get(path)||''
}
