const picker=document.querySelector('.task-picker')
const choices=[...picker.querySelectorAll('button')]
function choose(index){
 choices.forEach((button,i)=>{
  button.setAttribute('aria-pressed',String(i===index))
  document.getElementById(button.getAttribute('aria-controls')).hidden=i!==index
 })
}
choices.forEach((button,i)=>{
 button.onclick=()=>choose(i)
 button.onkeydown=event=>{
  const keys={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}
  if(!Object.hasOwn(keys,event.key))return
  event.preventDefault()
  const next=(i+keys[event.key]+choices.length)%choices.length
  choices[next].focus()
  choose(next)
 }
})
choose(new URLSearchParams(location.search).get('example')==='proposal'?1:0)
picker.hidden=false

for(const item of document.querySelectorAll('.sheet-demo')){
 const switcher=item.querySelector('.scenario input')
 const fields=[...item.querySelectorAll('[data-alternate]')].map(node=>({node,original:[...node.childNodes]}))
 const update=()=>{
  const source=item.querySelector('.source-name')
  source.textContent=switcher.checked?source.dataset.missing:source.dataset.file
  item.querySelector('.removed').hidden=!switcher.checked
  for(const {node,original} of fields){
   if(switcher.checked)node.textContent=node.dataset.alternate
   else node.replaceChildren(...original)
  }
 }
 switcher.onchange=update
 item.querySelector('.exception').hidden=true
 item.querySelector('.scenario').hidden=false
 update()
}

const exercise=document.querySelector('.practice-page')
const options=exercise.querySelectorAll('fieldset button')
const verdict=exercise.querySelector('.verdict')
const answer=exercise.querySelector('.key')
options.forEach((button,i)=>{
 button.onclick=()=>{
  options.forEach(option=>option.setAttribute('aria-pressed',String(button===option)))
  verdict.querySelector('strong').textContent=i===1?'Right call. The date changed.':'Wait. Sunday has no approval.'
  answer.querySelector('summary').textContent='Review the decision'
  answer.open=true
 }
})
exercise.querySelector('fieldset').hidden=false
answer.querySelector('summary').textContent='Compare with the playbook'
answer.querySelector('p').hidden=false
const copy=document.querySelector('.copy-rule')
copy.hidden=false
copy.onclick=async()=>{
 const prompt=[
  'Practice exercise using fictional information',
  document.querySelector('#instruction').textContent,
  'Support policy',document.querySelector('.rules .book-section p').textContent,
  'Customer request',exercise.querySelector('h3').textContent,
  'Approval record',exercise.querySelector(':scope > p').textContent
 ].join('\n\n')
 const result=document.querySelector('.copy-result')
 try{
  await navigator.clipboard.writeText(prompt)
  result.textContent='Copied'
 }catch{
  let manual=document.querySelector('.manual-copy')
  if(!manual){
   manual=document.createElement('textarea')
   manual.setAttribute('aria-label','Practice prompt')
   manual.className='manual-copy'
   manual.readOnly=true
   result.after(manual)
  }
  manual.value=prompt
  manual.focus()
  manual.select()
  result.textContent='Select Copy on your device.'
 }
}
const printSample=document.querySelector('.print-book')
printSample.hidden=false
printSample.onclick=()=>window.print()
