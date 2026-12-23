const control=document.querySelector('.reporting .scenario input')
const papers=[...document.querySelectorAll('.report-paper')]
const announce=document.querySelector('.samples .announcement')
const printButton=document.querySelector('.print-report')
function update(){
 const active=Number(control.checked)
 const expanded=papers[1-active].querySelector('.audit').open
 papers.forEach((paper,i)=>{paper.hidden=i!==active})
 papers[active].querySelector('.audit').open=expanded
 announce.textContent=control.checked?'Sunday missing. Sessions comparison on hold. Delivery paused.':'Both weeks complete. Draft ready for analyst review.'
}
control.onchange=update
update()
control.parentElement.hidden=false
printButton.hidden=false
let wasOpen=false
window.addEventListener('beforeprint',()=>{
 const current=document.querySelector('.report-paper:not([hidden]) .audit')
 wasOpen=current.open
 current.open=true
})
window.addEventListener('afterprint',()=>{
 document.querySelector('.report-paper:not([hidden]) .audit').open=wasOpen
})
printButton.onclick=()=>window.print()
