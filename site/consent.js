// Google Analytics loads only after someone agrees. This computer never sends visits; add ?consent=1 to see the question.
const GA='G-Z3ML7DV9EG',CHOICE='a2b_analytics'
const local=/^(localhost|127\.|\[::1\])/.test(location.hostname)
const saved=()=>{try{return localStorage.getItem(CHOICE)}catch{return null}}
function measure(){
 if(local||window.gtag)return
 window.dataLayer=window.dataLayer||[]
 window.gtag=function(){dataLayer.push(arguments)}
 gtag('js',new Date())
 gtag('config',GA)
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
 box.innerHTML='<p>Can we count your visit with Google Analytics? It shows us which pages help. <a href="/legal/cookies/">Details</a></p><div><button type="button" value="no">No thanks</button><button type="button" value="yes">Yes, that’s fine</button></div>'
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
else if(!saved()&&(!local||new URLSearchParams(location.search).has('consent')))ask()
for(const button of document.querySelectorAll('[data-consent]')){button.hidden=false;button.onclick=ask}
