const select=s=>document.querySelector(s)
const drawer=select('#drawer')
select('.open-nav').onclick=()=>drawer.showModal()
drawer.onclick=e=>{if(e.target.closest('a'))drawer.close()}
const params=new URLSearchParams(location.search)
const input=select('#find')
if(input){
 input.parentElement.hidden=false
 input.value=params.get('q')||''
 const kind=select('#kind')
 const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 const aliases={callback:'missed call',waitlist:'cancellation slot',revive:'reactivation',paid:'payment invoice',fast:'enquiry',remind:'appointment'}
 const library=Array.from(document.querySelectorAll('.library a'),a=>({
  a,tags:clean([a.dataset.kind,a.dataset.tags,a.querySelector('p').textContent,aliases[a.dataset.kind.toLowerCase()]||''].join(' '))
 }))
 function filter(){
  const terms=clean(input.value).replace(/(?:reel\s*)?#?(\d+)/g,'$1').split(/\s+/)
  let count=0
  for(const {a,tags} of library){
   a.hidden=!!(kind.value&&a.dataset.kind!==kind.value)||!terms.every(t=>/^\d+$/.test(t)?Number(t)===Number(a.dataset.id):tags.includes(t.length>3?t.replace(/s$/,''):t))
   if(!a.hidden)count++
  }
  select('.lookup [role=status]').textContent=count?count+' template'+(count===1?'':'s'):'No matches. Try a trade or clear the filters.'
 }
 input.oninput=kind.onchange=filter
 select('#clear').onclick=()=>{input.value=kind.value='';filter();input.focus()}
 filter()
}
const context=select('#context')
if(context){
 const id=params.get('reel'),slug=params.get('topic')
 const topics={'claude-team-setup':'Claude team setup','automated-client-reporting':'client reporting','missed-call-recovery':'missed calls','lead-reactivation':'lead reactivation','appointment-recovery':'appointment recovery'}
 const topic=/^(0[1-9]|[12]\d|3[0-8])$/.test(id)?'template '+id:Object.hasOwn(topics,slug)?topics[slug]:''
 if(topic)context.textContent='When booking, mention '+topic+' in your meeting notes.'
}
// Use only fixed event names. The review build has no analytics loader.
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 const name=a.hasAttribute('download')?'Template download':a.hostname==='cal.id'?'Booking link':a.pathname.startsWith('/solutions/')?'Solution view request':null
 if(name)window.plausible?.(name)
})
for(const link of document.querySelectorAll('.topbar nav a,#drawer a,.end a:not(.brand)')){
 if(link.hash)continue
 if(link.pathname===location.pathname)link.setAttribute('aria-current','page')
 else if(location.pathname.startsWith(link.pathname))link.setAttribute('aria-current','location')
}

// Keep the main link directly navigable. Its adjacent button also works on touch.
const explore=select('.explore')
const shortcuts=select('#shortcuts')
const expand=explore.querySelector('button')
expand.hidden=false
let dismiss
function reveal(open){
 clearTimeout(dismiss)
 shortcuts.hidden=!open
 expand.setAttribute('aria-expanded',String(open))
}
explore.addEventListener('pointerenter',e=>{
 if(e.pointerType==='mouse')reveal(true)
})
explore.addEventListener('pointerleave',()=>{
 if(!shortcuts.contains(document.activeElement))dismiss=setTimeout(()=>reveal(false),180)
})
expand.onclick=()=>reveal(shortcuts.hidden)
explore.addEventListener('focusout',e=>{
 if(!explore.contains(e.relatedTarget))reveal(false)
})
document.addEventListener('pointerdown',e=>{
 if(!explore.contains(e.target))reveal(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!shortcuts.hidden){
  if(explore.contains(document.activeElement))expand.focus()
  reveal(false)
 }
})
matchMedia('(max-width:1180px)').addEventListener('change',()=>reveal(false))

// Reuse decoded studio frames across every instance of a model. A poster stays
// visible until the first frame is ready, including when reduced motion is on.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
const sheets=new Map()
const sizeSuffix=document.body.classList.contains('journey')?'-small':''
const activeArt=new Set()
const speeds={discover:4200,plan:3500,gears:2900,connect:3800,run:3000}
let ticker=0
function updateArt(){
 clearInterval(ticker)
 ticker=0
 if(document.hidden||motionPreference.matches||!activeArt.size)return
 for(const el of activeArt){
  const name=el.dataset.motion
  if(sheets.has(name))continue
  const img=new Image()
  img.decoding='async'
  img.src='/studio/'+name+sizeSuffix+'.webp'
  sheets.set(name,img)
 }
 ticker=setInterval(()=>{
  const now=performance.now()
  for(const el of activeArt){
   const name=el.dataset.motion
   const sheet=sheets.get(name)
   if(!sheet?.naturalWidth||!sheet.complete)continue
   const frame=Math.floor(now*64/speeds[name])%64
   if(el.lastFrame===frame)continue
   const canvas=el.querySelector('canvas')
   const size=sheet.naturalWidth/8
   if(canvas.width!==size)canvas.width=canvas.height=size
   const ctx=canvas.getContext('2d')
   ctx.globalCompositeOperation='copy'
   ctx.drawImage(sheet,frame%8*size,Math.floor(frame/8)*size,size,size,0,0,size,size)
   canvas.hidden=false
   el.querySelector('img').hidden=true
   el.lastFrame=frame
  }
 },40)
}
const artObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  target.classList.toggle('offstage',!isIntersecting)
  if(!target.dataset.motion)continue
  if(isIntersecting)activeArt.add(target)
  else activeArt.delete(target)
 }
 updateArt()
})
document.querySelectorAll('.kinetic,.places,.call-flow,.edition .object,.setup-hero,.ribbons,.district').forEach(el=>artObserver.observe(el))
motionPreference.addEventListener('change',()=>{
 for(const el of document.querySelectorAll('[data-motion]')){
  el.querySelector('canvas').hidden=true
  el.querySelector('img').hidden=false
  el.lastFrame=-1
 }
 updateArt()
})
document.addEventListener('visibilitychange',updateArt)
