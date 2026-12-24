const $=s=>document.querySelector(s)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const craft=ScrollCraft.mount(document)
const panels={
 Industries:'Home services · Clinics · Real estate · Marketing agencies',
 Services:'AI strategy · Automation · AI agents · Workspace setup · Custom development · Maintenance',
 Work:'We connected Search Console and GA4 to prepare a client report for human review. Open Preparing weekly reports in Solutions to see how it works.',
 Resources:'Free workflows · Guides · Opportunity assessment',
 'Talk to our team':'Bring one task your team repeats and the tools you use. This calendar preview does not book a meeting.',
 'Find my opportunities':'What takes up your team’s time?'
}
function openView(name){
 const dialog=$('dialog'),panel=$('#panel')
 dialog.classList.remove('example')
 $('dialog .tag').textContent='Design preview'
 $('#heading').textContent=name
 panel.textContent=panels[name]||''
 const options=name==='Menu'?['Home','Solutions',...Object.keys(panels)]:name==='Find my opportunities'?[...document.querySelectorAll('summary')].map(el=>el.textContent):[]
 for(const label of options){
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=()=>{
   if(name==='Menu'){
    if(['Home','Solutions'].includes(label)){dialog.close();location.hash=label.toLowerCase();return}
    return openView(label)
   }
   const task=[...document.querySelectorAll('summary')].find(el=>el.textContent===label)
   $('#heading').textContent=label
   panel.textContent=task.nextElementSibling.textContent
   const talk=document.createElement('button')
   talk.textContent='Talk to our team ↗'
   talk.onclick=()=>openView('Talk to our team')
   const back=document.createElement('button')
   back.textContent='← Choose another task'
   back.onclick=()=>openView('Find my opportunities')
   panel.append(talk,back)
   $('form button').focus()
  }
  panel.append(b)
 }
 if(!dialog.open)dialog.showModal()
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>openView(b.dataset.view))


document.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>craft.layout()))

// Rounded metal housing, drawn in depth behind the split flaps.
const housing=$('.case')
for(let i=1;i<=54;i++){
 const layer=document.createElement('div')
 layer.style.cssText='position:absolute;inset:0;border-radius:inherit;transform:translateZ(-'+(i*.28)+'cqw);background:linear-gradient(140deg,#969d99,#535957 18%,#353b38 63%,#242928 80%,#0a0d0b 93%);box-shadow:inset -.6cqw -.6cqw 1cqw #0007'
 if(i===7||i===49)layer.style.background='#080a09'
 housing.append(layer)
}