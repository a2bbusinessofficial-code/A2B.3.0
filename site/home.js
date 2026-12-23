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
 new IntersectionObserver(([entry])=>belt.classList.toggle('away',!entry.isIntersecting)).observe(belt.parentElement)
})()

const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
function mountExamples(hero){
 const get=selector=>hero.querySelector(selector)
 const choices=[...hero.querySelectorAll('.choice [aria-pressed]')]
 const toggle=get('.rotation')
 const flow=get('#example')
 const interval=10000
 let current=0
 let timer
 let inView=false
 let paused=motionPreference.matches
 const fields = ['.meta span','time','blockquote','.demo-action','.demo-reply b span','.demo-reply p','.demo-intro p span']
 const examples = [
  {copy:fields.map(field => get(field).textContent), paper:get('.demo-paper').innerHTML},
  {copy:['Order change','3:16 pm','Can we make that 20 boxes instead of 12?', 'AI finds the order and flags the new quantity.', 'Change ready for review','Check stock for 8 extra boxes before confirming the order.', 'We build AI systems that flag last-minute changes before the wrong order goes out.'],
   paper:'<small>Proposed change</small><strong>Order 418</strong><div class="slot"><s>12</s> → <mark>20 boxes</mark></div>'},
  {copy:['Client message','8:15 am','What changed last week? Our call is at nine.', 'AI compares two weeks of search and traffic data.', 'Draft ready for review','Search clicks rose but visits fell. Check traffic sources.', 'We build AI systems that prepare the numbers so your team has time to explain them.'],
   paper:'<small>Sample data</small><strong>Last week</strong><svg class="demo-chart" aria-hidden="true" viewBox="0 0 200 44" preserveAspectRatio="none"><path d="M0 30 34 22 67 30 100 18 134 24 167 13 200 4" fill="none" stroke="#009764" stroke-width="3"/><path d="M0 10 34 18 67 12 100 28 134 26 167 36 200 33" fill="none" stroke="#53615d" stroke-width="2"/></svg><div class="slot">Clicks <mark>+8%</mark> Visits −3%</div>'}
 ]

 // Reserve the longest supporting line so the tabs don't jump between examples.
 for(const example of examples){
  const spacer=document.createElement('span')
  spacer.setAttribute('aria-hidden','true')
  spacer.textContent=example.copy.at(-1)
  get('.demo-intro p').append(spacer)
 }
 function select(index){
  if(index===current)return
  current=index
  const {copy,paper}=examples[index]
  fields.forEach((field,i)=>get(field).textContent=copy[i])
  get('.demo-paper').innerHTML=paper
  flow.dataset.page=String(index)
  choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
  hero.classList.remove('show')
  void hero.offsetWidth
  hero.classList.add('show')
 }
 function schedule(){
  clearTimeout(timer)
  if(paused||document.hidden||!inView)return
  timer=setTimeout(()=>{
   select((current+1)%examples.length)
   schedule()
  },interval)
 }
 function setPaused(value){
  paused=value
  toggle.classList.toggle('paused',paused)
  toggle.setAttribute('aria-label',paused?'Play examples':'Pause examples')
  flow.setAttribute('aria-live',paused?'polite':'off')
  schedule()
 }
 choices.forEach((button,i)=>{
  button.addEventListener('focus',()=>setPaused(true))
  button.addEventListener('click',()=>{
   setPaused(true)
   select(i)
  })
  button.addEventListener('keydown',event=>{
   if(!['ArrowRight','ArrowLeft'].includes(event.key))return
   event.preventDefault()
   const next=(i+(event.key==='ArrowRight'?1:-1)+choices.length)%choices.length
   choices[next].focus()
   select(next)
  })
 })
 toggle.addEventListener('click',()=>setPaused(!paused))
 motionPreference.addEventListener('change',event=>{
  if(event.matches)setPaused(true)
 })
 document.addEventListener('visibilitychange',schedule)
 new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting
  schedule()
 }).observe(flow)
 setPaused(paused)
 get('.choice').hidden=false
}
mountExamples(document.querySelector('#home .hero'))
