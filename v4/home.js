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
const industrySlugs=['home-services','clinics','real-estate','marketing-agencies'];
(()=>{
 const steps=[...document.querySelectorAll('.steps button')]
 const art=[...document.querySelectorAll('.visual img')].map(img=>img.src)
 const copy=['AI picks out the job details and gives your team a callback list.','AI compares weekly figures and drafts a summary for your analyst.','AI reads order emails and prepares the details for staff to check.','AI sorts new enquiries. A workflow routes each one to the right person in your CRM.','AI drafts answers from your guides and flags questions that need a person.']
 const walk=document.querySelector('.walk')
 const row=walk.querySelector('.walk-row')
 let active=0,startX,startY
 function select(i){
  active=i
  steps.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
  row.querySelector('strong').textContent=['Catch missed enquiries','Explain what changed','Cut repeat data entry','Route new enquiries','Answer common questions'][i]
  row.querySelector('p').textContent=copy[i]
  row.querySelector('img').src=art[i]
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   row.querySelector('img').animate([{opacity:.25,transform:'translateY(6px) rotate(-12deg) scale(.78)'},{opacity:1,transform:'translateY(-2px) rotate(3deg) scale(1.04)',offset:.7},{transform:'none'}],{duration:340,easing:'ease-out'})
 }
 steps.forEach((button,i)=>{
  button.onclick=()=>select(i)
  button.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   select((i+(e.key==='ArrowRight'?1:4))%5)
   steps[active].focus()
  }
 })
 walk.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true})
 walk.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)select((active+(dx<0?1:4))%5)
 },{passive:true})
 const mini=(parent,id)=>{
  const img=new Image()
  img.src=art[id];img.alt='';img.className='mini'
  parent.append(img)
 }
 mini(document.querySelector('#assessment .btn-arrow'),0)
 const services=[...document.querySelectorAll('#services summary')]
 services.forEach((s,i)=>mini(s,[0,3,2,1,2,4][i]))
 const compact=matchMedia('(max-width:760px)')
 function adjust(){document.querySelector('.talk .btn-label').textContent=compact.matches?'Talk to us':'Talk to our team'}
 compact.addEventListener('change',adjust);adjust()
})()

// Each example opens the assessment with the relevant industry selected.
const fields=[
 ['Turn a missed call into a booked repair.','When a technician can’t answer, the workflow asks for the job details and postcode. Dispatch gets one callback task and confirms the visit.','Home services'],
 ['Offer a cancelled appointment to the waitlist.','Reception confirms the opening. The system checks the eligible waitlist and collects replies so staff can confirm one booking.','Clinics'],
 ['Follow up while the agent is at a viewing.','A buyer asks about a listing. The workflow saves their preferred area, budget and viewing time with the enquiry. The agent checks availability before confirming.','Real estate'],
 ['Give account managers a draft before the review.','The workflow collects weekly search and traffic figures in one report. The account manager checks the data and adds recommendations before the client call.','Marketing agencies']
]
const fieldButtons=[...document.querySelectorAll('#fields button')]
fieldButtons.forEach((button,i)=>button.onclick=()=>{
 one('#field-action').href='/assessment/?industry='+industrySlugs[i]
 one('.sector-link').href='/industries/'+industrySlugs[i]+'/'
 one('.sector-link').textContent='Explore '+fields[i][2].toLowerCase()+' ↗'
 const [title,description]=fields[i]
 fieldButtons.forEach((item,n)=>item.setAttribute('aria-pressed',String(n===i)))
 document.querySelectorAll('.place').forEach((place,n)=>place.classList.toggle('active',n===i))
 one('.field-story h3').textContent=title
 one('.field-story p').textContent=description
 one('#field-action').textContent='Find opportunities in '+fields[i][2].toLowerCase()+' →'
})

;(()=>{
 const belt=document.querySelector('.belt')
 const replica=belt.firstElementChild.cloneNode(true)
 replica.setAttribute('aria-hidden','true')
 belt.append(replica)
})()
