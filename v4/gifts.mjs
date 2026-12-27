// The right side of every page opening: one large object that moves, and one line on what the visitor gets.
import {offers,services,industries,guides} from './content.mjs'
import {workflows} from './workflows.mjs'
import {desks} from './journey.mjs'
import {articles} from './articles.mjs'

export const object=name=>`<span class="object" data-object="${name}" aria-hidden="true"><img src="/objects/${name}.webp" alt="" width="560" height="560"></span>`
function stage(name,strong,text,url){
 const line=`<strong>${strong}</strong> ${text}`
 return `<aside class="reading-note gift">${object(name)}${url?`<a class="chip" href="${url}">${line} <b aria-hidden="true">↗</b></a>`:`<p class="chip">${line}</p>`}</aside>`
}
const byKeyword={CALLBACK:'phone',WAITLIST:'calendar',FAST:'connect',QUOTE:'quote',REVIEWS:'star',REMIND:'calendar',REBOOK:'calendar',PAID:'coins',REVIVE:'approval',SUMMARY:'report',HOURS:'chat',DM:'chat',LEADS:'customers',STOCK:'run',BOOKS:'coins',SHIFTS:'calendar',FINISH:'approval',BIRTHDAY:'gift'}
export function workflowObject(w){
 const name=w.trade==='real estate agent'?'house':byKeyword[w.keyword]
 if(!name)throw Error('No object for workflow keyword '+w.keyword)
 const steps=w.data.nodes.filter(n=>!n.type.endsWith('stickyNote')).length
 return stage(name,steps+' steps.','All open, all yours.')
}

const gifts=new Map([
 ...articles.map(a=>[a.path,stage(...a.gift)]),
 ['/services/',stage('plan','You get','the system, the training and a repair plan','#project')],
 ['/solutions/',stage('approval','Three missed calls','become one callback',offers[2].path)],
 ['/case-studies/',stage('film','Three projects.','One short video each.')],
 ['/workflows/',stage('gift',workflows.length+' workflows,','with our compliments')],
 ['/resources/',stage('gift','Take what helps.','It’s all free.')],
 ['/guides/',stage('draft','You’ll finish with','a test you can run this week')],
 ['/assessment/',stage('discover','Four answers in.','Three places to start out.')],
 ['/thank-you/',stage('approval','Sent.','You’ll hear from us within 24 hours')],
 ['/water/',stage('chat','Easy order?','The AI has it. Strange one? You do.')],
 ['/how-it-works/',stage('steps','Four steps.','You know the price before we build.')],
 ['/faq/',stage('chat','Straight answers,','before you book')],
 ['/company/',stage('customers','Four engineers.','Started in November 2025.','/about/')]
])
const fill=(list,rows)=>list.forEach((o,i)=>gifts.set(o.path,stage(...rows[i])))
fill(offers,[
 ['chat','Your documents in.','A checked answer out.'],
 ['report','The draft is waiting','before you sit down'],
 ['phone','Three missed calls.','One name on the job.'],
 ['quote','The follow-up is written.','You say when.'],
 ['calendar','The empty slot','has a taker']
])
fill(services,[
 ['discover','One job worth fixing,','found and tested'],
 ['connect','Your tools,','finally talking to each other'],
 ['draft','An answer,','with the page it came from'],
 ['customers','One right version','for everyone'],
 ['gears','One screen','for one decision'],
 ['run','It stops.','The right person hears.']
])
fill(industries,[
 ['phone','A missed call','becomes a booked callback'],
 ['calendar','A cancelled slot','finds a new patient'],
 ['house','The buyer’s brief','is ready before you call back'],
 ['report','Monday’s report','is drafted before the client asks'],
 desks['property-managers'].object,
 desks['wedding-venues'].object
])
fill(guides,[
 ['discover','You’ll finish with','one task worth automating'],
 ['report','You’ll finish with','two figures you can compare'],
 ['phone','You’ll finish with','one owner for every callback']
])

// Same order as the working day further down the page.
const grid=[[4,'building'],[3,'report'],[1,'calendar'],[2,'house'],[0,'phone'],[5,'rings']]
export const sectors=`<nav class="field-links sector-grid" aria-label="Industry examples">${grid.map(([i,name])=>
 `<a href="${industries[i].path}">${object(name)}<strong>${industries[i].title}</strong></a>`).join('')}</nav>`

const days=[
 [0,'phone','“It’s leaking again. Can someone come after four?”','Dispatch gets one callback with the time, postcode and repair details.'],
 [1,'calendar','“Sorry, I can’t make 11 o’clock.”','Two people on the waitlist want it. Reception confirms one.'],
 [2,'house','“Two bedrooms near the station. Saturday?”','The agent sees the area, budget and time in one short brief.'],
 [3,'report','“Clicks are up. Why are visits flat?”','Both figures are drafted, same week, before the client call.']
]
export const trades=`<div class="trades">${days.map(([i,name,ask,got],n)=>`<article${n?'':' class="open"'}>${object(name)}<h3><button type="button" aria-expanded="${!n}" aria-controls="trade-${n}">${industries[i].title}</button></h3>
 <div class="trade-body" id="trade-${n}"><p class="ask">${ask}</p><p>${got}</p><a href="${industries[i].path}">See the full day ↗</a></div></article>`).join('')}</div>`

export function gift(path,w){
 return w?workflowObject(w):path==='/industries/'?sectors:gifts.get(path)||''
}
