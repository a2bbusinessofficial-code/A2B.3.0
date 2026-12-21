export const tools=['discover','plan','gears','connect','run']
export function instrument(key){
 const kind=tools.includes(key)?key:'plan'
 return `<span class="instrument kinetic ${kind}" data-motion="${kind}" aria-hidden="true"><img src="/studio/b-${kind}.png" alt=""><canvas width="352" height="352" hidden></canvas></span>`
}
export function homeArt(html){
 const ids=['discover','plan','gears','connect','run']
 return html.replace(/<article><img src="\/studio\/b-(\w+)\.png" alt="">/g,(_,key)=>'<article>'+instrument(key)).replace(/(<div class="object" data-model="(\w+)">).*?<\/div>/g,(_,start,key)=>start+instrument(key)+'</div>')
 .replace('<img src="/studio/b-discover.png" alt=""><div><strong>',ids.map((key,i)=>`<span class="walk-art" ${i?'hidden':''}>${instrument(key)}</span>`).join('')+'<div><strong>')
}

