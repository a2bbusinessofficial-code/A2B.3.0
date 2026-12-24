(()=>{
 const section=document.querySelector('#services')
 const modes=[...section.querySelectorAll('.service-switch button')]
 const copy=[...section.querySelectorAll('.service-text article')]
 const scenes=[...section.querySelectorAll('.job-step')]
 const motion=matchMedia('(prefers-reduced-motion: reduce), (max-height: 620px)')
 const act=craft.acts.find(a=>a.el===section)
 let current=-1
 function display(n){
  if(n===current)return
  current=n
  section.dataset.phase=n
  modes.forEach((button,i)=>{
   button.setAttribute('aria-pressed',String(i===n))
   scenes[i].hidden=copy[i].hidden=n!==i
  })
 }
 function follow(){
  if(motion.matches)return
  display(act.p<.33?0:act.p<.665?1:2)
 }
 modes.forEach((button,i)=>button.onclick=()=>{
  if(motion.matches){display(i);return}
  const top=section.getBoundingClientRect().top+scrollY
  scrollTo({top:top+Math.max(0,section.offsetHeight-innerHeight)*[.04,.48,.89][i],behavior:'instant'})
  display(i)
 })
 display(0)
 // Scroll Craft supplies progress, including after a resize or restored scroll.
 new MutationObserver(follow).observe(section,{attributes:true,attributeFilter:['style']})
 motion.addEventListener('change',follow)
 follow()
 const shift=section.querySelector('.shift')
 shift.onclick=()=>{
  const added=shift.getAttribute('aria-pressed')!=='true'
  shift.setAttribute('aria-pressed',String(added))
  scenes[2].classList.toggle('both',added)
  shift.innerHTML=added?'Remove Press B <span>−</span>':'Add Press B <span>+</span>'
  section.querySelector('.verdict').textContent=added?'All 500 boxes fit by Friday.':'200 boxes still need a slot.'
 }
})()
