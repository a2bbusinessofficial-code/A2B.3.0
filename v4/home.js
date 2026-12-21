// Mobile shows the complete report in flow. Mount desktop scrolling only when needed.
const wide=matchMedia('(min-width:761px)')
function mountStory(){
 if(!wide.matches)return
 wide.removeEventListener('change',mountStory)
 ScrollCraft.mount(document)
}
wide.addEventListener('change',mountStory)
mountStory()
;(()=>{
 const belt=document.querySelector('.belt')
 const replica=belt.firstElementChild.cloneNode(true)
 replica.setAttribute('aria-hidden','true')
 belt.append(replica)
})()

// The whole sequence stays readable without scripts. Each optional detail
// follows the same customer request without sending readers to another page.
const summary=document.querySelector('#request-story')
const overview=summary.textContent
const stages=[]
// Reserve the tallest message at the current width so the arrow stays put.
const message=document.createElement('span')
message.textContent=overview
summary.replaceChildren(message)
function reserveSpace(text){
 const sample=document.createElement('span')
 sample.setAttribute('aria-hidden','true')
 sample.textContent=text
 summary.append(sample)
}
reserveSpace(overview)
function showMoment(selected){
 for(const stage of stages)stage.setAttribute('aria-pressed',String(stage===selected))
 message.textContent=selected?selected.parentElement.dataset.example:overview
}
for(const point of document.querySelectorAll('.work-story li')){
 reserveSpace(point.dataset.example)
 const button=document.createElement('button')
 button.type='button'
 button.setAttribute('aria-controls',summary.id)
 button.setAttribute('aria-pressed','false')
 button.append(...point.childNodes)
 point.append(button)
 stages.push(button)
 button.addEventListener('click',()=>showMoment(button.getAttribute('aria-pressed')==='true'?null:button))
 button.addEventListener('keydown',event=>{
  if(event.key==='Escape')showMoment(null)
 })
}

// Reuse decoded studio frames across every instance of a model. A poster stays
// visible until the first frame is ready, including when reduced motion is on.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
const sheets=new Map()
const sizeSuffix='-small'
const activeArt=new Set()
const speeds={inbox:4600,records:4200,draft:3800,approval:4100,customers:4900}
let ticker=0
function updateArt(){
 clearInterval(ticker)
 ticker=0
 if(document.hidden||motionPreference.matches||!activeArt.size)return
 for(const el of activeArt){
  const name=el.dataset.motion
  if(sheets.has(name))continue
  const img=new Image()
  img.decoding='async'
  img.src='/studio/'+name+sizeSuffix+'.webp'
  sheets.set(name,img)
 }
 ticker=setInterval(()=>{
  const now=performance.now()
  for(const el of activeArt){
   const name=el.dataset.motion
   const sheet=sheets.get(name)
   if(!sheet?.naturalWidth||!sheet.complete)continue
   const frame=Math.floor(now*64/speeds[name])%64
   if(el.lastFrame===frame)continue
   const canvas=el.querySelector('canvas')
   const size=sheet.naturalWidth/8
   if(canvas.width!==size)canvas.width=canvas.height=size
   const ctx=canvas.getContext('2d')
   ctx.globalCompositeOperation='copy'
   ctx.drawImage(sheet,frame%8*size,Math.floor(frame/8)*size,size,size,0,0,size,size)
   canvas.hidden=false
   el.querySelector('img').hidden=true
   el.lastFrame=frame
  }
 },40)
}
const artObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  target.classList.toggle('offstage',!isIntersecting)
  if(!target.dataset.motion)continue
  if(isIntersecting)activeArt.add(target)
  else activeArt.delete(target)
 }
 updateArt()
})
document.querySelectorAll('[data-motion]').forEach(el=>artObserver.observe(el))
motionPreference.addEventListener('change',()=>{
 for(const el of document.querySelectorAll('[data-motion]')){
  el.querySelector('canvas').hidden=true
  el.querySelector('img').hidden=false
  el.lastFrame=-1
 }
 updateArt()
})
document.addEventListener('visibilitychange',updateArt)
