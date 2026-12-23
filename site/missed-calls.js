const picker=document.querySelector('.call-picker')
const buttons=[...picker.querySelectorAll('button')]
const scenes=[...document.querySelectorAll('.call-scene')]
function selectCall(index){
 document.querySelector(".call-announcement").textContent=scenes[index].querySelector(".job h3").textContent
 buttons.forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(index===i))
  scenes[i].hidden=i!==index
 })
}
buttons.forEach((button,i)=>{
 button.onclick=()=>selectCall(i)
 button.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault()
  const next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length
  selectCall(next)
  buttons[next].focus()
 }
})
selectCall(0)
picker.hidden=false
for(const panel of document.querySelectorAll('.outcome')){
 const opts=[...panel.querySelectorAll('div button')]
 const status=panel.querySelector('[role=status]')
 const reset=panel.querySelector('.reset-call')
 const job=panel.closest('.job')
 const task=job.querySelector('h3')
 const nextStep=job.querySelector('dl div:last-child dd')
 const initial=[task.textContent,nextStep.textContent,status.textContent]
 function log(state){
  const [title,step,result]=state===0?
   ['Sam reached','Record the agreed next step on the job. No more callbacks are queued.','Callback closed']:
   state===1?['Try Sam again','Dispatch sets a new call time on this task. No extra text goes out.','One callback still open']:initial
  task.textContent=title
  nextStep.textContent=step
  status.textContent=result
  opts.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state)))
  reset.hidden=state===-1
 }
 opts.forEach((b,i)=>b.onclick=()=>log(i))
 reset.onclick=()=>{log(-1);opts[0].focus()}
 log(-1)
 panel.hidden=false
}
const checks=[...document.querySelectorAll('.checks input')]
const summary=document.querySelector('.test-progress')
const progress=summary.querySelector('progress')
function updateChecklist(){
 const count=checks.filter(box=>box.checked).length
 progress.value=count
 const message=count+' of '+checks.length+' checks complete'
 progress.setAttribute('aria-label',message)
 summary.querySelector('span').textContent=message
}
checks.forEach(box=>box.onchange=updateChecklist)
updateChecklist()
summary.hidden=false
const printChecks=document.querySelector('.print-checks')
printChecks.hidden=false
printChecks.onclick=()=>window.print()
