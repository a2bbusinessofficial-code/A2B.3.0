// Google Analytics loads only after someone agrees. This computer never sends visits; add ?consent=1 to see the question.
const GA='G-Z3ML7DV9EG',CHOICE='a2b_analytics'
const local=/^(localhost|127\.|\[::1\])/.test(location.hostname)
const saved=()=>{try{return localStorage.getItem(CHOICE)}catch{return null}}
function measure(){
 if(local||window.gtag)return
 window.dataLayer=window.dataLayer||[]
 window.gtag=function(){dataLayer.push(arguments)}
 gtag('js',new Date())
 gtag('config',GA,{allow_google_signals:false,allow_ad_personalization_signals:false})
 const tag=document.createElement('script')
 tag.async=true
 tag.src='https://www.googletagmanager.com/gtag/js?id='+GA
 document.head.append(tag)
 try{
  const lead=sessionStorage.getItem('a2b_lead')
  if(lead&&location.pathname==='/thank-you/'){gtag('event','generate_lead',{form:lead});sessionStorage.removeItem('a2b_lead')}
 }catch{}
}
function ask(){
 if(document.querySelector('.consent'))return
 const box=document.createElement('section')
 box.className='consent'
 box.setAttribute('aria-label','Analytics choice')
 box.innerHTML='<h2>Can we count your visit?</h2><p>We’re a team of four, and this shows us which pages to fix. It’s Google Analytics, never used for ads. <a href="/legal/cookies/">Details</a></p><div><button type="button" value="yes">Yes, count me</button><button type="button" value="no">No thanks</button></div>'
 box.onclick=event=>{
  const answer=event.target.closest('button')?.value
  if(!answer)return
  const before=saved()
  try{localStorage.setItem(CHOICE,answer)}catch{}
  box.remove()
  if(answer==='yes')measure()
  else if(before==='yes'){
   for(const name of document.cookie.split('; ').map(c=>c.split('=')[0]).filter(n=>n.startsWith('_ga')))for(const domain of ['',';domain=.'+location.hostname])document.cookie=name+'=;max-age=0;path=/'+domain
   location.reload()
  }
 }
 document.body.append(box)
}
if(saved()==='yes')measure()
else if(!saved()&&(!local||new URLSearchParams(location.search).has('consent'))){
 // On phones the question would cover the main button, so it waits for a scroll or five seconds.
 if(matchMedia('(min-width:761px)').matches)ask()
 else{
  const later=()=>{removeEventListener('scroll',later);clearTimeout(timer);if(!saved())ask()}
  const timer=setTimeout(later,5000)
  addEventListener('scroll',later,{passive:true})
 }
}
for(const button of document.querySelectorAll('[data-consent]')){button.hidden=false;button.onclick=ask}
