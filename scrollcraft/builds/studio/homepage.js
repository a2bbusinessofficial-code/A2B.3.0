const craft=ScrollCraft.mount(document)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const objects=[...document.querySelectorAll('.object')]
let render,disabled=false,pending=0
const states=objects.map(el=>({el,x:0,y:0,tx:0,ty:0,progress:0,last:-1}))
// Static frames are rendered from precision.js. Switch to 3D only on interaction.
function schedule(){
 if(document.querySelector(".walk") && matchMedia("(max-width:760px)").matches)return
 if(!pending&&!disabled&&!reduced.matches)pending=requestAnimationFrame(frame)
}
function reset(){
 states.forEach(({el})=>{el.querySelector('img').hidden=false;el.querySelector('canvas').hidden=true})
}
function frame(){
 pending=0
 if(reduced.matches)return reset()
 let again=false
 try{
  for(const o of states){
   if(Math.abs(o.x-o.tx)+Math.abs(o.y-o.ty)<.022&&Math.abs(o.progress-o.last)<.045)continue
   if(!render)render=createStudio(360)
   o.x+=(o.tx-o.x)*.36;o.y+=(o.ty-o.y)*.36;o.last=o.progress
   const surface=render(o.el.dataset.model,o.x,o.y,o.progress)
   const canvas=o.el.querySelector('canvas')
   if(canvas.width!==surface.width)canvas.width=canvas.height=surface.width
   const ctx=canvas.getContext('2d')
   ctx.clearRect(0,0,canvas.width,canvas.height)
   ctx.drawImage(surface,0,0)
   canvas.hidden=false;o.el.querySelector('img').hidden=true
   again=true
  }
 }catch{disabled=true;reset()}
 if(again)schedule()
}
states.forEach(o=>{
 o.last=0
 o.el.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return
  const rect=o.el.getBoundingClientRect()
  o.tx=(e.clientX-rect.left)*2/rect.width-1;o.ty=(e.clientY-rect.top)*2/rect.height-1
  schedule()
 })
 o.el.addEventListener('pointerleave',()=>{o.tx=o.ty=0;schedule()})
})
addEventListener('scroll',()=>{
 const f=Math.min(1,scrollY/Math.min(210,innerHeight*.26))
 for(const o of states)o.progress=f
 schedule()
},{passive:true})
reduced.addEventListener('change',reset)
const path=document.querySelector('#arc'),dot=document.querySelector('#progress')
if(path){
 const length=path.getTotalLength()
 const follow=()=>{
  const t=craft.acts[0].p
  const progress=Math.min(1,Math.max(0,2*t-1))
  const position=path.getPointAtLength(progress*length)
  dot.setAttribute('cx',position.x);dot.setAttribute('cy',position.y)
  dot.setAttribute('opacity',reduced.matches||!progress?0:1)
 }
 addEventListener('scroll',()=>requestAnimationFrame(follow),{passive:true})
}

const one=s=>document.querySelector(s)
const dialog=one('dialog'),panel=one('#panel'),heading=one('#heading')
function switcher(id,items,renderItem){
 const buttons=[...document.querySelectorAll('#'+id+' button')]
 buttons.forEach((button,i)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  renderItem(...items[i])
 })
}
switcher('tasks',[
 ['4:15 PM','“I need someone to look at the leak. Can you call after four?”','Dispatch','Call back after 4 pm with the job details already logged.'],
 ['10:00 AM','“I can’t make it at eleven. Could we move it to Friday?”','Reception','Check Friday’s availability and offer the opening to the waitlist once the change is confirmed.'],
 ['9:00 AM','“Can we see which pages brought in more visitors last week?”','Account analyst','Check the prepared report against the source and explain what changed.']
],(...values)=>['time','blockquote','.owner','p'].forEach((s,i)=>one('.paper '+s).textContent=values[i]))
const offers=[...(one('#offer-copy')?.content || document).querySelectorAll(one('#offer-copy')?'details':'#solutions details')]
document.querySelectorAll('.list').forEach(list=>{
 const items=[...list.children]
 items.forEach(item=>{
  item.addEventListener('toggle',()=>{if(item.open)items.forEach(other=>{if(other!==item)other.open=false})})
  {
   const link=document.createElement('a')
   link.href='https://cal.id/a2b/';link.target='_blank';link.rel='noopener';link.textContent='Discuss this with us ↗'
   if(!item.querySelector('a'))item.append(link)
  }
 })
})
let industry=0
switcher('sectors',[
 ['08:45','The phone rings halfway through a repair.','While the technician finishes the job, dispatch gets a callback request with the address and a description of the problem.',2,0],
 ['10:00','The eleven o’clock appointment just opened up.','Reception checks the cancellation, offers the time to eligible people on the waitlist and confirms one booking.',4,1],
 ['14:30','A buyer writes while you’re showing a home.','A viewing request reaches the right agent with the buyer’s preferred time and location. The agent checks availability before confirming.',3,2],
 ['09:00','Your account team has a Monday review.','A draft with last week’s search and traffic figures is ready for the analyst to check before the meeting.',1,3]
],(time,title,copy,index,sector)=>{
 industry=sector
 one('.scene time').textContent=time
 one('.scene h3').textContent=title
 one('.scene p').textContent=copy
 one('.scene a').textContent='Explore '+offers[index].querySelector('summary').textContent.toLowerCase()+' ↑'
 one('.scene a').onclick=()=>{offers[index].open=true}
})
if(one('.scene a'))one('.scene a').onclick=()=>{offers[2].open=true}
function openPanel(label,title){
 one('#step').textContent=label
 heading.textContent=title
 panel.replaceChildren()
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 heading.focus({preventScroll:true})
}
function add(tag,label,handler){
 const el=document.createElement(tag)
 el.textContent=label
 if(handler)el.onclick=handler
 panel.append(el)
 return el
}
one('#menu').onclick=()=>{
 openPanel('A2B','Explore')
 for(const [id,label] of Object.entries({...(one('#solutions')?{solutions:'Solutions'}:{}),services:'Services',industries:'Industries',work:'Case study',resources:'Free workflows',contact:'Contact'})){
  add('a',label,()=>dialog.close()).href='#'+id
 }
 add('button','Find my opportunities',start)
}
const questions=[
 ['What kind of business do you run?','Home services','Clinic','Real estate','Marketing agency','Other'],
 ['Where does work get stuck?','Team questions','Preparing reports','Missed calls','Following up with leads','Filling appointments','I’m not sure'],
 ['Which tools do you use?','Google','Microsoft','CRM or booking software','Claude','Other','I’m not sure'],
 ['What would help most?','More reliable follow-up','Less manual work','A fuller schedule','Better reporting']
]
let answers=[],current=0
try{const saved=JSON.parse(sessionStorage.getItem('a2b-assessment-v1'));if(saved){answers=saved.answers;current=saved.current}}catch{}
function start(){if(one('#sectors')&&answers[0]==null&&one('#sectors button[aria-pressed=true]')!==one('#sectors button'))answers[0]=industry;ask(current)}
document.querySelectorAll('[data-assess]').forEach(el=>el.onclick=start)
function ask(i){
 current=i
 try{sessionStorage.setItem('a2b-assessment-v1',JSON.stringify({answers,current}))}catch{}
 if(i===4)return results()
 const [title,...options]=questions[i]
 openPanel('Question '+(i+1)+' of 4',title)
 options.forEach((label,j)=>{
  add('button',label,()=>{answers[i]=j;ask(i+1)}).setAttribute('aria-pressed',String(answers[i]===j))
 })
 if(i)add('button','← Back',()=>ask(i-1))
}
function results(){
 const [sector,task,tool,goal]=answers
 const matches=[[2,3],[4,2],[3,2],[1,0],[]][sector]
 const goals=[[3,2],[0,1],[4,3],[1]][goal]
 const score=i=>(task===i?10:0)+(matches.includes(i)?4:0)+(goals.includes(i)?2:0)
 const picks=[0,1,2,3,4].sort((a,b)=>score(b)-score(a)).slice(0,3)
 openPanel('Your assessment','Three places to start')
 const checks=['Confirm access to the relevant Google account.','Check Microsoft permissions and export options.','Check whether your software can share updates.','Check Claude workspace access and sharing rules.','Check which tools can export this information.','List the tools involved in one recent example.']
 const needs=['Approved team guides','Access to analytics accounts','A phone line with call records','A list of eligible contacts','A calendar and an eligible waitlist']
 add('p',(task===5?'Start with a review of one recent task. These are examples to test. ':'')+checks[tool])
 picks.forEach((id,n)=>{
  add('h3',(n+1)+'. '+offers[id].querySelector('summary').textContent)
  add('p',(id===task?'Matches your main bottleneck. ':matches.includes(id)?'Fits the work in your industry. ':goals.includes(id)?'Supports your chosen goal. ':'Another task to consider. ')+offers[id].querySelector('p').textContent+' '+needs[id]+' required.')
 })
 const report=heading.innerText+'\n\n'+panel.innerText
 add('button','Save my recommendations ↓',()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([report],{type:'text/plain'}))
  a.download='A2B-opportunities.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 })
 const book=add('a','Talk to our team ↗');book.href='https://cal.id/a2b/';book.target='_blank';book.rel='noopener'
 add('button','← Back',()=>ask(3))
 add('button','Start again',()=>{answers=[];ask(0)})
}
