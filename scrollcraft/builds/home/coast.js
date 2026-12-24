const $=s=>document.querySelector(s)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const craft=ScrollCraft.mount(document)
// A seeded sky and reflected light keep each frame stable as the page scrolls.
let seed=274
function random(){seed=seed*16807%2147483647;return seed/2147483647}
const sky=$('#sky').getContext('2d'),sea=$('#sea').getContext('2d')
for(const ctx of [sky,sea])ctx.scale(2,2)
const haze=sky.createRadialGradient(424,424,140,424,424,407)
haze.addColorStop(0,'#007d51');haze.addColorStop(.4,'#053728');haze.addColorStop(1,'#08090900')
sky.fillStyle=haze;sky.fillRect(0,0,800,800)
for(let j=0;j<550;j++){
 const x=random()*800,y=random()*485
 sky.fillStyle='rgba(210,255,230,'+random()*.62+')'
 sky.beginPath();sky.arc(x,y,random()*.95,0,7);sky.fill()
}
for(let r of [235,285]){
 sky.beginPath();sky.strokeStyle='#a2ffd331';sky.lineWidth=.6
 sky.arc(424,392,r,0,Math.PI*2);sky.stroke()
}
for(const [x,y] of [[202,315],[542,188],[673,253]]){
 sky.fillStyle='#d3ffed';sky.beginPath()
 for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?1.3:7;sky.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}
 sky.fill()
}
function ridge(y,amp,color){
 sea.fillStyle=color;sea.beginPath();sea.moveTo(0,800)
 let noise=0
 for(let x=0;x<=800;x++){
 noise=noise*.94+(random()-.5)*2
 const d=Math.abs(x-424)/400
 sea.lineTo(x,y+noise+d*amp*(.29*Math.cos(x*.046)+.2*Math.sin(x*.023)-.68))
 }
 sea.lineTo(800,800);sea.fill()
}
ridge(495,96,'#06523e');ridge(503,70,'#022e24');ridge(506,48,'#061811')
const water=sea.createLinearGradient(0,500,0,800)
water.addColorStop(0,'#094734');water.addColorStop(.46,'#051d16');water.addColorStop(1,'#080909')
sea.fillStyle=water;sea.fillRect(0,505,800,295)
for(let j=0;j<9800;j++){
 const t=random(),x=random()*800,y=505+t*295
 const light=Math.exp(-Math.pow((x-423)/(121-t*62),2))
 sea.fillStyle=random()<.55?'rgba(3,9,8,'+random()*.95+')':'rgba(55,255,166,'+(random()*(.14+light*.83)*(1-t))+')'
 sea.fillRect(x,y,random()*(17+38*t),.35+random()*(1+t))
}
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
