(()=>{
 const offers=JSON.parse(document.querySelector('#options').textContent)
 const box=document.querySelector('#questions')
 const questions=[
  ['What kind of business do you run?','Home services','Clinic','Real estate','Marketing agency','Other'],
  ['Where does work get stuck?','Team questions and proposals','Preparing reports','Missed calls','Following up with leads','Filling appointments','I’m not sure'],
  ['Which tool is most involved?','Google','Microsoft','CRM or booking software','Claude','Other','I’m not sure'],
  ['What would help most?','More reliable follow-up','Less manual work','A fuller schedule','Better reporting']
 ]
 const key='a2b-v4-answers'
 const sector=['home-services','clinics','real-estate','marketing-agencies','property-managers'].indexOf(new URLSearchParams(location.search).get('industry'))
 const taskChoice=offers.findIndex(o=>o.path==='/solutions/'+new URLSearchParams(location.search).get('task')+'/')
 let answers=[],step=0
 try{
  const saved=JSON.parse(sessionStorage.getItem(key))
  if(Array.isArray(saved?.answers)&&saved.answers.length<=4&&saved.answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<questions[i].length-1)&&Number.isInteger(saved.step)&&saved.step>=0&&saved.step<=saved.answers.length){
   answers=saved.answers
   step=saved.step
  }
 }catch{}
 // A task chosen on the homepage is editable at question two.
 let suggested=taskChoice
 if(suggested>=0){
  answers=[]
  step=0
  history.replaceState(null,'','/assessment/'+location.hash)
 }
 if(sector>=0){
  answers=[sector]
  step=0
  history.replaceState(null,'','/assessment/')
 }
 function add(tag,text,callback){
  const el=document.createElement(tag)
  el.textContent=text
  if(callback)el.onclick=callback
  box.append(el)
  return el
 }
 function render(focus=true){
  try{sessionStorage.setItem(key,JSON.stringify({answers,step}))}catch{}
  box.replaceChildren()
  const title=add('h2',step===4?'Three places to start':questions[step][0])
  title.tabIndex=-1
  if(step<4)add('p','Question '+(step+1)+' of 4').className='progress-count'
  if(step<4){
   if(step===1&&suggested>=0&&answers[1]===undefined){
    answers[1]=suggested
    suggested=-1
   }
   const track=add('progress','')
   track.max=4
   track.value=step
   track.setAttribute('aria-label','Answers completed')
   questions[step].slice(1).forEach((label,i)=>{
    const b=add('button',label,()=>{
     if(!step)window.plausible?.('Assessment start')
     answers[step++]=i
     if(step===4)window.plausible?.('Assessment complete')
     render()
    })
    b.setAttribute('aria-pressed',String(answers[step]===i))
   })
  }else results()
  if(step)add('button','← Back',()=>{step--;render()})
  if(answers.length)add('button','Start again',()=>{suggested=-1;answers=[];step=0;render()})
  if(focus){title.focus({preventScroll:true});box.scrollIntoView({block:'start'})}
 }
 function results(){
  const [sector,task,tool,goal]=answers
  const match=[[2,3],[4,2],[3,2],[1,0],[]][sector]
  const goals=[[3,2],[0,1],[4,3],[1]][goal]
  const score=i=>10*(task===i)+4*match.includes(i)+2*goals.includes(i)
  const picks=[0,1,2,3,4].sort((a,b)=>score(b)-score(a)).slice(0,3)
  const checks=['Confirm access to the relevant Google account.','Check Microsoft permissions and export options.','Check whether your software can share updates.','Check Claude workspace sharing rules.','Check whether your tools can export this information.','List the tools involved in a recent example.']
  add('p',answers.map((a,i)=>questions[i][a+1]).join(' · ')).className='summary'
  add('p',(task===5?'Review a recent task with the person doing it first. These examples are starting points. ':'')+checks[tool])
  picks.forEach((i,n)=>{
   const o=offers[i]
   add('h3',(n+1)+'. '+o.title+(o.pilot?' · Pilot':''))
   add('p',(i===task?'Matches your main bottleneck. ':match.includes(i)?'Fits your industry. ':goals.includes(i)?'Supports your chosen goal. ':'Another option to check. ')+o.scope)
   add('p',o.review)
   add('p','You’ll need '+o.needs.charAt(0).toLowerCase()+o.needs.slice(1)+'. Scope · '+o.complexity)
   add('a','See how it works ↗').href=o.path
   if(o.example&&((sector===0&&[2,3].includes(i))||(sector===1&&i===4)))add('a','Related template ↗').href=o.example
   if(i===1)add('a','Reporting case ↗').href='/case-studies/seo-reporting/'
  })
  const text=box.innerText+'\n\n'+picks.map(i=>offers[i].title+' · '+location.origin+offers[i].path).join('\n')
  add('button','Save my recommendations ↓',()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}))
   a.download='A2B-opportunities.txt'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),2000)
   window.plausible?.('Report download')
  })
  add('a','Talk to our team ↗').href='https://cal.id/rahulvk/show-us-one-job'

 }
 render(false)
})()
