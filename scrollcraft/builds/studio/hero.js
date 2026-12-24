const craft=ScrollCraft.mount(document)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const objects=[...document.querySelectorAll('.object')]
let render,disabled=false,pending=0
const states=objects.map(el=>({el,x:0,y:0,tx:0,ty:0,progress:0,last:-1}))
// Static frames are rendered from models.js. Switch to 3D only on interaction.
function schedule(){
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
const dialog=document.querySelector('dialog'),panel=document.querySelector('#panel')
const messages={
 'Talk to our team':'Bring one recurring task and the tools your team uses. This design preview does not book a meeting.',
 'Find my opportunities':'Which task takes up your team’s time?',
 'Solutions':'Claude setup, client reporting, missed calls, lead follow-up and appointment recovery.',
 'Services':'Workflow assessment, AI automation, custom development, training and maintenance.',
 'Work':'One reporting project brought Search Console and GA4 data into a draft for an analyst to review.',
 'Menu':''
}
const tasks={
 'Answering team questions':'Set up Claude with approved guides so your staff can check the source of an answer.',
 'Preparing reports':'Combine Search Console and GA4 in a draft for your analyst to review.',
 'Returning missed calls':'Turn voicemail into a callback task with a clear owner.',
 'Following up on quotes':'Draft a follow-up for sales to approve. Stop reminders when a customer replies.',
 'Filling cancellations':'Check the waitlist and pass interested replies to reception for confirmation.'
}
function show(name){
 document.querySelector('#heading').textContent=name
 panel.textContent=messages[name]??tasks[name]
 const options=name==='Menu'?['Solutions','Services','Work']:name==='Find my opportunities'?Object.keys(tasks):tasks[name]?['Talk to our team','Find my opportunities']:[]
 for(const item of options){
  const b=document.createElement('button');b.textContent=item;b.onclick=()=>show(item);panel.append(b)
 }
 if(!dialog.open)dialog.showModal()
 else dialog.querySelector('button').focus()
}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>show(b.dataset.open))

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

