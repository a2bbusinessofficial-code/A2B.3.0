const $=s=>document.querySelector(s)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const craft=ScrollCraft.mount(document)
const offers=[
[$('h3').textContent,$('article p').textContent,$('blockquote').textContent,$('#result').textContent],
['Automated client reporting','We connect Search Console and GA4 to prepare a weekly draft. If a source is missing, the system alerts your analyst.','“Can I see last week’s report before the client call?”','Your analyst receives the draft, checks the figures and explains any changes before sending it.'],
['Missed call recovery','We connect your phone line to your dispatch queue. A missed call can trigger an approved reply and a callback task.','“Can someone call me after four about my quote?”','The system checks for an open task. Dispatch confirms the details and calls the customer.'],
['Lead follow-up','We check which contacts are eligible for follow-up and route replies to the right salesperson.','“I’m ready to revisit the estimate.”','The reply stops further reminders. Sales reviews the original estimate and agrees the next step.'],
['Appointment recovery','We connect your calendar to an eligible waitlist. Staff keep the final say on every booking.','“Could I take the opening at eleven?”','The system checks availability again. Reception confirms the appointment with one person.']
]
const choices=document.querySelectorAll('#choices button')
choices.forEach((btn,i)=>btn.onclick=()=>{
 choices.forEach(b=>b.setAttribute('aria-pressed',b===btn))
 ;['article h3','article p','blockquote','#result'].forEach((s,n)=>$(s).textContent=offers[i][n])
 if(!reduced.matches)$('article').animate({opacity:[.3,1],transform:['translateY(8px)','none']},280)
 if(innerWidth<=850)$('article').scrollIntoView({block:'nearest'})
 craft.layout()
})
const panels={
 Industries:'Home services · Clinics · Real estate · Marketing agencies',
 Services:'AI strategy · Automation · AI agents · Workspace setup · Custom development · Maintenance',
 Work:'We connected Search Console and GA4 to prepare a client report for human review. Select Weekly reports in Solutions to see the workflow.',
 Resources:'Free workflows · Guides · Opportunity assessment',
 'Talk to our team':'Bring one task your team repeats and the tools you use. This calendar preview does not book a meeting.',
 'Find my opportunities':'Which industry do you work in?'
}
function openView(name){
 const dialog=$('dialog'),panel=$('#panel')
 dialog.classList.remove('example')
 $('dialog .tag').textContent='Design preview'
 $('#heading').textContent=name
 panel.textContent=panels[name]||''
 const options=name==='Menu'?['Home','Solutions',...Object.keys(panels)]:name==='Find my opportunities'?[...panels.Industries.split(' · '),'Other']:[]
 for(const label of options){
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=()=>{
   if(name==='Menu'){
    if(['Home','Solutions'].includes(label)){dialog.close();location.hash=label.toLowerCase();return}
    return openView(label)
   }
   panel.textContent=label+' selected. This preview ends at the first question. No information was sent.'
   $('form button').focus()
  }
  panel.append(b)
 }
 if(!dialog.open)dialog.showModal()
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>openView(b.dataset.view))

const tasks=[
 [2,'Voicemail','Dispatch queue','Call after 4 pm to discuss the open quote.','Dispatch checks the quote and calls the customer.'],
 [3,'Customer reply','Draft for sales','“Thanks for getting back to us. Would you like to review the original estimate together?”','The reply stops scheduled reminders. Sales checks the price before sending the draft.'],
 [4,'Waitlist reply','Booking request','11 am opening · One interested reply · Awaiting confirmation','Reception checks that the slot is still open and confirms one booking.'],
 [0,'Team question','Claude checklist','Confirm scope, quantities and delivery date. Check the approved rate sheet.','The account lead verifies the scope and signs off on the price.'],
 [1,'Client request','Weekly draft','Search clicks rose, but enquiries fell. Check which landing pages changed.','The analyst checks the figures in Search Console and GA4 before sharing the report.']
]
const manual=['Listen to the message, find the open quote and enter a callback in the dispatch calendar.','Look up the estimate, stop scheduled reminders and write a reply.','Work through the waitlist, record replies and check whether the slot is still free.','Search the sales guide and ask a colleague which rate sheet is current.','Export two sets of figures, align the dates and write a summary of the changes.']
const machine=$('.machine'),jobs=document.querySelectorAll('.job')
const modes=document.querySelectorAll('.switches button')
modes.forEach((button,k)=>button.onclick=()=>{
 if(button.getAttribute('aria-pressed')==='true')return
 modes.forEach(b=>b.setAttribute('aria-pressed',b===button))
 machine.classList.toggle('manual',!k)
 jobs.forEach((job,i)=>{
  const text=job.querySelector('.output span')
  text.textContent=k?job.dataset.auto:job.dataset.manual
  if(!reduced.matches)text.animate([{opacity:.1,transform:'translateX(-6px)'},{opacity:1,transform:'none'}],{duration:240,delay:i*40,fill:'backwards'})
 })
 $('.hint').textContent=k?'Select a task to see what your team receives.':'Select a task to see the manual steps.'
})
jobs.forEach((job,i)=>{
 const wire=document.querySelectorAll('.circuit')[i]
 function trace(){
  if(!machine.classList.contains('manual')&&!reduced.matches)
   wire.querySelector('.current').animate([{strokeDashoffset:'.08'},{strokeDashoffset:'-.92'}],850)
 }
 job.onpointerenter=job.onfocus=trace
 job.onclick=()=>{
  const [index,source,label,example,owner]=tasks[i]
  const dialog=$('dialog'),panel=$('#panel'),off=machine.classList.contains('manual')
  dialog.classList.add('example')
  $('dialog .tag').textContent='Sample · '+source
  $('#heading').textContent=job.querySelector('.input').textContent
  panel.replaceChildren()
  function add(type,cls,value){
   const el=document.createElement(type)
   el.className=cls;el.textContent=value;panel.append(el);return el
  }
  add('div','quote',offers[index][2])
  const receipt=add('div','receipt',off?manual[i]:example)
  const caption=document.createElement('span')
  caption.textContent=off?'Manual steps':label
  receipt.prepend(caption)
  if(!off)add('div','next',owner)
  const jump=add('button','jump',off?'See the A2B example →':'Explore '+offers[index][0].toLowerCase()+' →')
  jump.onclick=()=>{
   if(off){modes[1].click();job.click();$('form button').focus();return}
   dialog.close()
   choices[index].click()
   choices[index].focus({preventScroll:true})
   $('#solutions').scrollIntoView()
  }
  if(!dialog.open)dialog.showModal()
 }
})
