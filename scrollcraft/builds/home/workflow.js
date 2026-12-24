const $=s=>document.querySelector(s)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const craft=ScrollCraft.mount(document)
const examples=[
['Client reporting','Source data','Search Console<br>and GA4','AI analysis','Summarise<br>weekly changes','Human review','Analyst checks<br>the draft'],
['Missed calls','Voicemail','“Call me after<br>four today.”','AI intake','Extract the job<br>and call time','Dispatch','Check the details<br>and call back'],
['Team knowledge','Staff question','“What goes<br>in a quote?”','Claude','Find the steps<br>in the sales guide','Account lead','Check the scope<br>and price']
]
const icons=[$('#symbol').innerHTML,'<path d="M-30 -23Q-30 -30 -23 -30H-13L-6 -10L-14 -4Q-7 9 5 14L11 6L30 13V24Q30 31 23 31Q-24 25 -30 -23Z"/>','<path d="M-33 -26Q-14 -29 0 -20Q14 -29 33 -26V25Q14 22 0 31Q-14 22 -33 25ZM0 -20V31"/>']
let active=0
document.querySelectorAll('.picker button').forEach((button,n)=>button.onclick=()=>{
 active=(active+(n?1:-1)+examples.length)%examples.length
 const example=examples[active]
 $('#scenario').textContent=example[0]
 $('#symbol').innerHTML=icons[active]
 document.querySelectorAll('.labels div').forEach((el,i)=>el.innerHTML=example[1+i*2]+'<strong>'+example[2+i*2]+'</strong>')
 if(!reduced.matches)$('.assembly').animate({opacity:[.55,1],transform:['translateY(5px)','none']},260)
})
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
