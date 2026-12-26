const select=s=>document.querySelector(s)
const drawer=select('#drawer')
select('.open-nav').onclick=()=>drawer.showModal()
drawer.onclick=e=>{if(e.target.closest('a'))drawer.close()}
const phone=matchMedia('(max-width:760px)')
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
 // Phones start with eight cards. A search or keyword always shows every match.
 const all=document.createElement('button')
 all.className='show-all'
 all.type='button'
 all.textContent='Show all '+library.length+' workflows'
 select('.library').after(all)
 let full=false
 function filter(){
  const brief=phone.matches&&!full&&!kind.value&&!input.value.trim()
  all.hidden=!brief
  const terms=clean(input.value).replace(/(?:reel\s*)?#?(\d+)/g,'$1').split(/\s+/)
  let count=0
  for(const {a,tags} of library){
   a.hidden=!!(kind.value&&a.dataset.kind!==kind.value)||!terms.every(t=>/^\d+$/.test(t)?Number(t)===Number(a.dataset.id):tags.includes(t.length>3?t.replace(/s$/,''):t))
   if(!a.hidden&&++count>8&&brief)a.hidden=true
  }
  select('.lookup [role=status]').textContent=count?count+' workflow'+(count===1?'':'s'):'No matches. Try a trade or clear the filters.'
 }
 input.oninput=kind.onchange=filter
 phone.addEventListener('change',filter)
 all.onclick=()=>{
  full=true
  filter()
  library[8].a.focus({preventScroll:true})
 }
 select('#clear').onclick=()=>{input.value=kind.value='';filter();input.focus()}
 filter()
}
const context=select('#context')
if(context){
 const id=params.get('reel'),slug=params.get('topic')
 const topics={'claude-team-setup':'Claude team setup','automated-client-reporting':'client reporting','missed-call-recovery':'missed calls','lead-reactivation':'lead reactivation','appointment-recovery':'appointment recovery'}
 const topic=/^(0[1-9]|[12]\d|3[0-8])$/.test(id)?'template '+id:Object.hasOwn(topics,slug)?topics[slug]:''
 if(topic){context.dataset.topic=topic;context.textContent='About: '+topic}
}
// Use only fixed event names. The review build has no analytics loader.
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 const name=a.hasAttribute('download')?'Template download':a.hostname==='cal.id'?'Booking link':a.pathname.startsWith('/solutions/')?'Solution view request':null
 if(name)window.gtag?.('event',name.toLowerCase().replaceAll(' ','_'))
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

// Show one large play button first, then hand over to the browser's own controls.
for(const video of document.querySelectorAll('.melvin video')){
 const play=document.createElement('button')
 play.className='play'
 play.type='button'
 play.setAttribute('aria-label','Play: '+video.getAttribute('aria-label'))
 play.innerHTML='<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 20 12 7 20Z"/></svg>'+'58 sec'+'</span>'
 video.controls=false
 video.after(play)
 play.onclick=()=>{
  play.remove()
  video.controls=true
  video.focus()
  video.play().catch(()=>{})
 }
}

// Case study films play from YouTube. Loading the player only on click made some browsers ask for a second click,
// so it loads behind the cover first: on hover with a mouse, on screen with touch. The click then tells it to play.
const youtube='https://www.youtube-nocookie.com'
let closeFilm
for(const cover of document.querySelectorAll('[data-youtube]')){
 let player,ready,hello,nudge
 const say=message=>player?.contentWindow?.postMessage(JSON.stringify({id:cover.dataset.youtube,...message}),youtube)
 const play=()=>{if(ready)say({event:'command',func:'playVideo',args:[]})} // A command sent before it answers breaks the player.
 function load(autoplay=0){
  if(player)return
  player=document.createElement('iframe')
  player.src=youtube+'/embed/'+cover.dataset.youtube+'?enablejsapi=1&playsinline=1&rel=0&autoplay='+autoplay+'&origin='+encodeURIComponent(location.origin)
  player.title=cover.dataset.title
  player.allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
  player.allowFullscreen=true
  player.referrerPolicy='strict-origin-when-cross-origin'
  player.tabIndex=-1
  player.onload=()=>{
   clearInterval(hello)
   hello=setInterval(()=>say({event:'listening'}),150)
  }
  cover.before(player)
 }
 function stop(){
  clearInterval(nudge)
  nudge=null
  cover.classList.remove('loading')
 }
 function show(){
  stop()
  cover.hidden=true
  player.tabIndex=0
  player.focus()
 }
 addEventListener('message',e=>{
  if(e.origin!==youtube||e.source!==player?.contentWindow)return
  let data
  try{data=JSON.parse(e.data)}catch{return}
  if(data.event==='onReady'||data.event==='initialDelivery'){
   clearInterval(hello)
   ready=true
   if(nudge)play()
  }
  if(nudge&&(data.info?.playerState===1||data.info?.currentTime>.1))show()
 })
 cover.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')load()})
 cover.addEventListener('focus',()=>load())
 if(matchMedia('(hover:none)').matches)new IntersectionObserver((entries,seen)=>{
  if(entries.some(entry=>entry.isIntersecting)){seen.disconnect();load()}
 },{threshold:.4}).observe(cover)
 cover.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  if(nudge)return
  closeFilm?.() // One film at a time, so two never talk over each other.
  load(1)
  play()
  cover.classList.add('loading')
  // The cover stays until the film runs. If a browser refuses for four seconds, or YouTube doesn't load in ten, its own player shows.
  let tries=0,refused=0
  nudge=setInterval(()=>{if(++tries>40||ready&&++refused>16)return show();if(tries%4===0)play()},250)
  closeFilm=()=>{stop();clearInterval(hello);player.remove();player=ready=null;cover.hidden=false}
 }
}

// Objects keep a still picture. With a mouse they move once on arrival, then again whenever someone points at them.
// Safari can't play transparent WebM, so it keeps the still picture.
const moves=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
const plays=!/^((?!chrome|chromium|android).)*safari/i.test(navigator.userAgent)
for(const el of document.querySelectorAll('.object')){
 const still=el.querySelector('img')
 const area=el.closest('.trades article,.sector-grid a,.gift')||el
 let video
 function play(){
  if(!plays||!moves.matches)return
  if(!video){
   video=document.createElement('video')
   video.muted=video.playsInline=true
   video.width=video.height=560
   video.hidden=true
   video.src='/objects/'+el.dataset.object+'.webm'
   video.addEventListener('playing',()=>{video.hidden=false;still.hidden=true})
   video.addEventListener('ended',()=>{still.hidden=false;video.hidden=true})
   el.append(video)
  }
  if(video.paused)video.play().catch(()=>{})
 }
 area.addEventListener('pointerenter',()=>{play();if(video)video.loop=true})
 area.addEventListener('pointerleave',()=>{
  if(video)video.loop=false
  el.style.removeProperty('--tx')
  el.style.removeProperty('--ty')
 })
 if(!area.matches('.gift'))continue
 addEventListener('load',()=>setTimeout(play,350))
 let box,queued
 area.addEventListener('pointerenter',()=>{box=area.getBoundingClientRect()})
 area.addEventListener('pointermove',event=>{
  if(queued||!box||!moves.matches)return
  queued=requestAnimationFrame(()=>{
   queued=0
   if(!area.matches(':hover'))return
   el.style.setProperty('--tx',((event.clientX-box.left)/box.width*2-1).toFixed(2))
   el.style.setProperty('--ty',((event.clientY-box.top)/box.height*2-1).toFixed(2))
  })
 })
}
for(const group of document.querySelectorAll('.trades')){
 const panels=[...group.children]
 group.classList.add('live')
 function open(panel){
  for(const item of panels){
   item.classList.toggle('open',item===panel)
   item.querySelector('button').setAttribute('aria-expanded',String(item===panel))
  }
 }
 for(const panel of panels){
  panel.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')open(panel)})
  panel.addEventListener('click',()=>open(panel))
  panel.querySelector('button').addEventListener('focus',event=>{if(event.target.matches(':focus-visible'))open(panel)})
 }
}

// On phones, footer groups and long reference sections wait behind a tap. Wider screens and print show everything.
const folds=[
 ...Array.from(document.querySelectorAll('.foot-grid>nav>h2,.field-notes h4'),heading=>({heading,parts:[...heading.parentElement.children].slice(1)})),
 ...Array.from(document.querySelectorAll('[data-fold]'),el=>({label:el.dataset.fold,parts:[el]}))
]
for(const fold of folds){
 const button=fold.button=document.createElement('button')
 button.type='button'
 button.className=fold.heading?'fold-title':'fold-open'
 fold.set=open=>{
  button.setAttribute('aria-expanded',String(open))
  for(const part of fold.parts)part.classList.toggle('tucked',!open)
 }
 button.onclick=()=>fold.set(button.getAttribute('aria-expanded')!=='true')
}
function arrange(){
 for(const {heading,label,parts,button,set} of folds){
  if(phone.matches&&!button.isConnected){
   if(heading){
    button.append(...heading.childNodes)
    heading.append(button)
   }else{
    button.textContent=label
    parts[0].before(button)
   }
   set(false)
  }else if(!phone.matches&&button.isConnected){
   set(true)
   if(heading)button.replaceWith(...button.childNodes)
   else button.remove()
  }
 }
}
function openTarget(hash){
 const target=hash.length>1&&document.getElementById(hash.slice(1))
 if(target)for(const fold of folds)if(!fold.heading&&target.contains(fold.parts[0])&&fold.button.isConnected)fold.set(true)
}
arrange()
phone.addEventListener('change',arrange)
openTarget(location.hash)
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a)openTarget(a.hash)
})

// The phone button waits until the first screen has passed, and steps aside for forms and the footer.
const stick=select('.stick')
if(stick){
 const near=new Set()
 let past=false
 const paint=()=>{
  const show=past&&!near.size
  stick.classList.toggle('on',show)
  stick.inert=!show
 }
 const watch=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)isIntersecting?near.add(target):near.delete(target)
  paint()
 })
 for(const el of document.querySelectorAll('#sample,.end'))watch.observe(el)
 const start=select('h1')
 new IntersectionObserver(([entry])=>{past=!entry.isIntersecting&&entry.boundingClientRect.bottom<0;paint()},{rootMargin:'350px 0px 0px'}).observe(start)
}
