(()=>{
 const belt=document.querySelector('.belt')
 const replica=belt.firstElementChild.cloneNode(true)
 replica.setAttribute('aria-hidden','true')
 belt.append(replica)
})()
