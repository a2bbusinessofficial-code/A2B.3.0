// The build fills these in. Both are public browser keys. Empty values mean the form isn't connected.
const base='https://bfmoirwycojttdbitvir.supabase.co',key='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJmbW9pcnd5Y29qdHRkYml0dmlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwMzk2ODIsImV4cCI6MjA4MDYxNTY4Mn0.Uo9DwQ75idwjC9RFi4piEZnLFXLrrl7z4tyn5_7fY0c',alertKey='2a6509df-ffdf-4084-afb3-2d6fdea917b9'
for(const form of document.querySelectorAll('.enquiry')){
 form.hidden=false
 const button=form.querySelector('button'),label=form.querySelector('.btn-label'),status=form.querySelector('.form-status'),text=label.textContent
 const mail=document.querySelector('.foot-brand a[href^=mailto]').textContent.replace('↗','').trim()
 let busy=false
 form.addEventListener('submit',async event=>{
  event.preventDefault()
  if(busy)return
  const data=Object.fromEntries(new FormData(form))
  if(data.company_fax)return
  delete data.company_fax
  if(!data.message.trim()){form.querySelector('[name=message]').focus();return}
  const topic=form.closest('section').querySelector('#context')?.dataset.topic
  data.service=form.dataset.kind+(topic?' ('+topic+')':'')
  if(data.prices)data.message+='\n\nPrices and tour times:\n'+data.prices
  delete data.prices
  data.page=location.pathname
  if(!base||!key){status.textContent='This form isn’t connected yet. Please email '+mail+'.';return}
  busy=button.disabled=true
  label.textContent='Sending…'
  status.textContent=''
  try{
   const saved=await fetch(base+'/rest/v1/form_submissions',{method:'POST',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json',apikey:key,Authorization:'Bearer '+key,Prefer:'return=minimal'},body:JSON.stringify({source:'contact_form',data})})
   if(!saved.ok)throw Error(saved.status)
  }catch{
   status.textContent='That didn’t send, and your text is still here. Try again, or email '+mail+'.'
   label.textContent=text
   busy=button.disabled=false
   return
  }
  // The alert says who wrote. Their customers' messages stay in the database.
  if(alertKey)await fetch('https://api.web3forms.com/submit',{method:'POST',signal:AbortSignal.timeout(6000),headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:alertKey,subject:'New lead: '+data.company_name,from_name:'A2B website',name:data.first_name,email:data.email,business:data.company_name,request:data.service,message:'Open the admin page to read what they sent.'})}).catch(()=>{})
  try{sessionStorage.setItem('a2b_lead',data.service)}catch{}
  location.href='/thank-you/'
 })
 // Coming back from the thank-you page shows a form that works again.
 addEventListener('pageshow',event=>{if(event.persisted){busy=button.disabled=false;label.textContent=text}})
}
