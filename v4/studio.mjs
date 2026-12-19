// The two pitch radii share a 12-unit module. The line of centres is a 3:4:5 triangle.
const point=(r,a)=>[r*Math.cos(a),r*Math.sin(a)].map(v=>+v.toFixed(2)).join(' ')
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
function gear(id,n,x,y,green){
 const r=n*6, pitch=2*Math.PI/n
 const rim='M'+repeat(n,i=>[[-.5,-14],[-.34,-14],[-.29,-12],[-.24,0],[-.14,11],[.14,11],[.24,0],[.29,-12],[.34,-14]].map(([t,h])=>point(r+h,pitch*(i+t))+' ').join(''))+'Z'
 const angle=53.130102+(green?180+180/n:0)
 const metal=green?'jade':'steel'
 const bore=r*.31
 const holes=repeat(6,i=>{
  const [hx,hy]=point(r*.626,i*Math.PI/3).split(' ')
  return `<circle cx="${hx}" cy="${hy}" r="${r*.08}" fill="#071611" stroke="url(#${id}steel)" stroke-width="2.5"/>`
 })
 return `<g transform="translate(${x} ${y}) rotate(${angle})">
 <g class="wheel ${green?'pinion':'driver'}">
 <path d="${rim}" fill="url(#${id}${metal})" stroke="${green?'#a5ffdb':'#f0f7f7'}" stroke-width="1.2"/>
 <circle r="${r-20}" fill="none" stroke="#062522" stroke-width="2"/>
 <circle r="${r-22}" fill="none" stroke="#ffffff77"/>
 ${holes}
 <circle r="${bore+9}" fill="url(#${id}steel)" stroke="#253934" stroke-width="3"/>
 <circle r="${bore+4}" fill="#081715" stroke="#75eeb7" stroke-width="1.7"/>
 <circle r="${bore-2}" fill="url(#${id}hub)" stroke="#122824" stroke-width="2"/>
 <circle r="${bore-6}" fill="#061510" stroke="#53716a"/>
 <path d="M0 -${r-24}v9" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
 </g></g>`
}


let index=0
const gradient=(id,colors)=>`<linearGradient id="${id}" x2="1" y2=".78">${colors.split(' ').map((v,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${v}"/>`).join('')}</linearGradient>`
function machine(){
 const id='motor'+index++
 return `<svg class="machine kinetic" viewBox="0 0 384 386" aria-hidden="true">
 <defs>
 ${gradient(id+'steel','536969 f2ffff 9aaeb2 75898d d4e2e2 485f62')}
 ${gradient(id+'jade','007957 44df9c a6ffe0 29b87b 007f52')}
 ${gradient(id+'hub','031514 cde0df 0b2c23 f6ffff 547873')}
 </defs>
 <g transform="matrix(.97 -.10 .03 .95 -2 23)">
 ${gear(id,18,139,126,false)}
 ${gear(id,12,247,270,true)}
 </g></svg>`
}
const overlays={
 discover:'<g class="scan"><path d="M65 150H222" stroke-width="4"/><path d="M80 159H207" opacity=".4"/></g>',
 plan:'<path class="route-line" d="M156 139H208L214 190M220 208L226 254H175" stroke-width="5" stroke-linejoin="round"/>',
 connect:'<g transform="rotate(42 192 192)"><g class="link-bits"><path d="M171 216v-40M192 204v-40M213 216v-40" stroke-dasharray="7 13" stroke-width="5"/></g></g>',
 run:'<circle class="ring" cx="192" cy="192" r="157" stroke-dasharray="62 431.23" stroke-width="4"/>'
}
export function instrument(key){
 if(key==='gears')return machine()
 const kind=Object.hasOwn(overlays,key)?key:'plan'
 return `<span class="instrument kinetic ${kind}" aria-hidden="true"><img src="/studio/b-${kind}.png" alt=""><svg viewBox="0 0 384 384" fill="none" stroke="#74ffd1" stroke-linecap="round">${overlays[kind]}</svg></span>`
}

export function homeArt(html){
 const ids=['discover','plan','gears','connect','run']
 return html.replace(/<article><img src="\/studio\/b-(\w+)\.png" alt="">/g,(_,key)=>'<article>'+instrument(key)).replace(/(<div class="object" data-model="(\w+)">).*?<\/div>/g,(_,start,key)=>start+instrument(key)+'</div>')
 .replace('<img src="/studio/b-discover.png" alt=""><div><strong>',ids.map((key,i)=>`<span class="walk-art" ${i?'hidden':''}>${instrument(key)}</span>`).join('')+'<div><strong>')
}

