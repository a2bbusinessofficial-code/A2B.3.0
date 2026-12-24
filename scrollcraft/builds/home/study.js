const $=s=>document.querySelector(s)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const sc=ScrollCraft.mount(document)
function switchStudy(){
  const monday=location.hash==='#monday'
  root.className=monday?'b':'a'
  document.querySelectorAll('footer a').forEach(a=>a.toggleAttribute('aria-current',a.hash===(monday?'#monday':'#margin')))
  sc.layout()
  scrollTo({top:0,behavior:'instant'})
}
addEventListener('hashchange',switchStudy)
switchStudy()
$('#mode').onclick=e=>{
  const change=()=>{
    root.dataset.mode=root.dataset.mode==='light'?'dark':'light'
    try{localStorage.a2bStudy=root.dataset.mode}catch{}
  }
  if(reduce.matches||!document.startViewTransition)return change()
  const rect=e.currentTarget.getBoundingClientRect()
  const center=(rect.x+22)+'px '+(rect.y+22)+'px'
  document.startViewTransition(change).ready.then(()=>root.animate({
    clipPath:['circle(0px at '+center+')','circle(150vmax at '+center+')']
  },{duration:510,easing:'ease-out',pseudoElement:'::view-transition-new(root)'}))
}
const answers=['AI reads the call note and suggests a callback after 4. Dispatch checks any unclear requests.','The system checks for an existing callback before adding a reminder to the dispatch queue.',$('#answer').textContent]
const steps=document.querySelectorAll('.steps button')
steps.forEach((step,i)=>step.onclick=()=>{
  steps.forEach(b=>b.setAttribute('aria-pressed',b===step))
  $('#answer').textContent=answers[i]
})
const manual=$('#rows').innerHTML,review=$('#review').textContent
$('#run').onclick=()=>{
  const auto=$('.ledger').classList.toggle('auto')
  $('#run').setAttribute('aria-pressed',auto)
  $('#run').textContent=auto?'Show the manual run ⇄':'Show the automated run ⇄'
  $('#rows').innerHTML=auto?'<div><time>Start</time>Schedule pulls both exports</div><div><time>Draft</time>AI summarises the changes</div><div><time>Check</time>Analyst reviews the report</div>':manual
  $('#review').textContent=auto?'If either export is missing, the draft stops. The analyst checks the figures, adds context and decides when to send it.':review
  if(!reduce.matches)$('#rows').animate({opacity:[.25,1],transform:['translateY(6px)','none']},260)
  sc.layout()
}
const panels={
  Solutions:'Claude team setup · Client reporting · Missed calls · Lead follow-up · Appointment recovery',
  Industries:'Home services · Clinics · Real estate · Marketing agencies',
  Services:'AI strategy · Automation · AI agents · Workspace setup · Custom development · Maintenance',
  Work:'Weekly reporting connects Search Console and GA4. The analyst reviews the draft before it goes to a client.',
  Resources:'Free workflows · Guides · Opportunity assessment',
  'Talk to our team':'Bring one recurring task and the tools you use today. The booking calendar will open here after the design review. No meeting has been scheduled.',
  'Find my opportunities':'Which industry do you work in?'
}
function panel(name){
  $('#title').textContent=name
  const content=$('#content')
  content.textContent=panels[name]||''
  const choices=name==='Menu'?Object.keys(panels):name==='Find my opportunities'?[...panels.Industries.split(' · '),'Other']:[]
  choices.forEach(label=>{
    const item=document.createElement('button')
    item.textContent=label
    item.onclick=()=>{
      if(name==='Menu')return panel(label)
      content.textContent=label+' selected. This preview ends at the first question. No information was sent.'
      $('dialog form button').focus()
    }
    content.append(item)
  })
  if(!$('dialog').open)$('dialog').showModal()
}
document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>panel(b.dataset.panel))

