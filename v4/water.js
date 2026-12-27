// In braces because the site scripts share one page and also use the name "button".
{
 const button=document.querySelector('#copy-sheet'),result=document.querySelector('#copy-result'),sheet=document.querySelector('.wrapped')
 button.hidden=false
 button.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(sheet.textContent)
   result.textContent='Copied'
  }catch{
   getSelection().selectAllChildren(sheet)
   result.textContent='Selected. Choose Copy on your device.'
  }
 }
}
