for(const demo of document.querySelectorAll('.exercise,.picker')){
 const choices=demo.querySelector('.choices,.choose-list')
 const select=demo.matches('.picker')?document.createElement('select'):null
 if(select){
  select.setAttribute('aria-label','Choose a situation')
  choices.querySelectorAll('button').forEach((b,i)=>select.add(new Option(b.firstChild.textContent,i)))
  choices.after(select)
  select.onchange=()=>show(select.selectedIndex)
 }
 const show=index=>{
  if(select)select.selectedIndex=index
  demo.querySelectorAll('article').forEach((item,i)=>item.hidden=i!==index)
  choices.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
 }
 choices.hidden=false
 choices.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>show(i))
 show(0)
}
const checks=document.querySelector('#checks')
if(checks){
 const update=()=>checks.querySelector('[role=status]').textContent=checks.querySelectorAll(':checked').length+' of '+checks.querySelectorAll('input').length+' complete'
 checks.onchange=update
 update()
 const printButton=checks.querySelector('button')
 printButton.hidden=false
 printButton.onclick=()=>window.print()
}
const brief=document.querySelector('.brief form')
if(brief){
 const draft=document.querySelector('#draft')
 brief.closest('.brief').hidden=false
 brief.oninput=()=>draft.hidden=true
 brief.onsubmit=e=>{
  e.preventDefault()
  const topic=document.querySelector('#context').textContent.replace('When booking, mention ','').replace(' in your meeting notes.','')
  const body='Hello A2B,\n\nI’d like to discuss '+(topic||'a task my team handles by hand')+'.\n\n'+Array.from(brief.querySelectorAll('input'),input=>input.parentElement.textContent+'\n'+input.value.trim()).join('\n\n')
  draft.querySelector('p').textContent=body
  const link=draft.querySelector('a')
  link.href='mailto:info@a2b.services?subject=Workflow%20enquiry&body='+encodeURIComponent(body)
  draft.hidden=false
  link.focus()
 }
}

const ledger=document.querySelector('.ledger')
if(ledger){
 const retry=ledger.querySelector('button')
 const note=ledger.querySelector('[role=status]')
 const paint=done=>{
  ledger.querySelector('.recheck').hidden=!done
  note.querySelector('strong').textContent=done?'One open task':'Confirmation pending'
  note.querySelector('p').textContent=done?'Dispatch keeps the original request. The retry adds no duplicate.':'Look up #1042 before creating another task.'
  retry.textContent=done?'Reset example ↺':'Retry the handoff →'
  retry.onclick=()=>paint(!done)
 }
 retry.hidden=false
 paint(false)
}
