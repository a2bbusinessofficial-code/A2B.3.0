// Google Analytics loads only after someone agrees. This computer never sends visits; add ?consent=us or ?consent=gb to see each version.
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
const policy='<a href="/legal/cookies/">Cookie policy</a>'
const button=(value,text,style='')=>`<button type="button" value="${value}" class="${style}">${text}</button>`
// Two layouts. Short: Accept all, with Decline under More options. Otherwise Essential only sits beside Accept all.
function ask(short){
 if(document.querySelector('.consent'))return
 const box=document.createElement('section')
 box.className='consent'
 box.setAttribute('aria-label','Cookie choice')
 box.innerHTML='<h2>We value your privacy</h2><p>We’d like to use cookies to understand how people find A2B and to improve this website. '+policy+'</p><div>'+button('yes','Accept all')+(short?button('options','More options','quiet'):button('no','Essential only'))+'</div>'+(short?'':button('options','More options','plain'))
 box.onclick=event=>{
  const answer=event.target.closest('button')?.value
  if(!answer)return
  if(answer==='options'){
   box.innerHTML='<h2>Cookie options</h2><dl><dt>Essential <span>Always on</span></dt><dd>Remembers your cookie choice and your assessment answers.</dd><dt>Analytics <span>Optional</span></dt><dd>Google Analytics counts your visit, the pages you open and the site that sent you here. Never used for ads.</dd></dl><p>'+policy+'</p><div>'+button('yes','Accept all')+button('no','Decline optional')+'</div>'
   box.querySelector('button').focus()
   return
  }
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
// Cloudflare tells the browser which country it is in. If that fails, Essential only stays on the first screen.
// UK and EU regulators expect a way to refuse beside Accept, so only add a country here after checking its rules.
const SHORT=['US','IN'],test=new URLSearchParams(location.search).get('consent')
async function country(){
 if(local)return test?.toUpperCase()
 try{return (await(await fetch('/cdn-cgi/trace',{signal:AbortSignal.timeout(2000)})).text()).match(/^loc=(\w+)/m)?.[1]}catch{}
}
if(saved()==='yes')measure()
else if(!saved()&&(!local||test)){
 const show=async()=>{const short=SHORT.includes(await country());if(!saved())ask(short)}
 // On phones the question would cover the main button, so it waits for a scroll or five seconds.
 if(matchMedia('(min-width:761px)').matches)show()
 else{
  const later=()=>{removeEventListener('scroll',later);clearTimeout(timer);show()}
  const timer=setTimeout(later,5000)
  addEventListener('scroll',later,{passive:true})
 }
}
for(const change of document.querySelectorAll('[data-consent]')){change.hidden=false;change.onclick=()=>ask()}
