for(const demo of document.querySelectorAll('.exercise')){
 const choices=demo.querySelector('.choices')
 const show=index=>{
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
