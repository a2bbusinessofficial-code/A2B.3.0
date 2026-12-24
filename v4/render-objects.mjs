// Bakes the large 3D objects for page openings and the homepage panels into v4/objects/.
// Run from A2B.3.0: node v4/render-objects.mjs [names]. Only the baked images ship.
import {chromium} from 'playwright'
import {execFileSync} from 'node:child_process'
import {mkdirSync,mkdtempSync,readFileSync,rmSync,statSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

function objects(){
 const pearl=surface(0xdfeae7,.3,.27),deep=surface(0x005843,.54,.23),teal=surface(0x00b67e,.48,.24,{emissive:0x00291b})
 const silver=surface(0x9eb3b9,.75,.24),grey=surface(0x6d8583,.4,.3)
 const ease=v=>v*v*(3-2*v),wave=(p,o=0)=>(1-Math.cos(2*pi*(p+o)))/2
 const act={}
 function poly(g,pts,d,b,m,x=0,y=0,z=0){
  const s=new T.Shape();pts.forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));s.closePath()
  return mesh(g,extrusion(s,d,b),m,x,y,z)
 }
 { // Phone with waiting calls that turn into one tick.
  const g=model('phone',.16,-.46,.1,1.02)
  block(g,1.72,3.2,.3,.3,chrome);block(g,1.6,3.08,.12,.25,black,0,0,.13)
  block(g,.46,.1,.05,.05,slate,0,1.36,.21)
  const rows=[.72,.12,-.48].map((y,i)=>{
   const r=group(g,0,y,.27);block(r,1.36,.46,.1,.12,i?slate:deep)
   disc(r,.13,.05,i?silver:mint,-.46,0,.07);block(r,.62,.07,.04,.03,pearl,.12,.08,.07);block(r,.4,.06,.04,.03,grey,.01,-.08,.07);return r
  })
  const badge=group(g,.78,1.3,.5);disc(badge,.5,.2,chrome);disc(badge,.44,.1,green,0,0,.1);tick(badge,.2,.5)
  act.phone=p=>{rows.forEach((r,i)=>r.position.z=.27+.24*wave(p,-i*.14));badge.position.z=.5+.22*wave(p,.2);badge.rotation.y=.35*Math.sin(2*pi*p)}
 }
 { // Desk calendar with one slot lifting out.
  const g=model('calendar',.24,-.42,.07,1)
  block(g,2.75,2.6,.32,.24,chrome,0,-.1);block(g,2.66,2.5,.14,.2,pearl,0,-.12,.14)
  block(g,2.66,.62,.18,.19,emerald,0,.86,.15)
  for(let i=0;i<5;i++){const x=-1+i*.5;disc(g,.09,.05,black,x,.92,.25);const r=ring(g,.17,.045,chrome,x,1.2,.17);r.rotation.y=pi/2}
  let slot
  for(let y=0;y<3;y++)for(let x=0;x<4;x++){
   const hit=x===2&&y===1,t=group(g,-.9+x*.6,.28-y*.56,.25)
   block(t,.47,.42,.1,.09,hit?green:(x+y)%3?silver:grey)
   if(hit){slot=t;tick(t,.09,.3)}
  }
  act.calendar=p=>{slot.position.z=.36+.5*wave(p);slot.scale.setScalar(1.18+.2*wave(p))}
 }
 { // House with a door that opens onto light.
  const g=model('house',.2,-.55,0,1.02)
  block(g,2.9,.18,2.1,.09,emerald,0,-1.28)
  block(g,2.1,1.7,1.45,.09,pearl,0,-.36)
  for(const s of [-1,1]){const r=block(g,1.72,.2,1.86,.07,deep,s*.62,.82,0);r.rotation.z=-s*.66}
  poly(g,[[-1.02,0],[1.02,0],[0,.82]],1.42,.02,pearl,0,.45,0)
  block(g,.28,.62,.3,.04,chrome,.68,1.17,-.2)
  block(g,.56,.98,.08,.05,mint,-.42,-.72,.73)
  const hinge=group(g,-.7,-.72,.8);block(hinge,.56,.98,.08,.05,ink,.28,0,0);sphere(hinge,.045,chrome,.47,0,.07)
  block(g,.66,.6,.1,.05,chrome,.46,-.4,.73);block(g,.54,.48,.1,.04,green,.46,-.4,.76)
  block(g,.05,.48,.05,.01,chrome,.46,-.4,.83);block(g,.54,.05,.05,.01,chrome,.46,-.4,.83)
  disc(g,.2,.08,green,0,.72,.73)
  act.house=p=>{hinge.rotation.y=-.15-1.15*wave(p)}
 }
 { // A report whose bars grow.
  const g=model('report',.2,-.42,.05,1.02)
  block(g,2.3,3,.22,.2,silver);block(g,2.22,2.92,.12,.17,pearl,0,0,.12)
  block(g,.95,.16,.05,.05,deep,-.45,1.13,.2);block(g,1.5,.07,.04,.03,grey,-.17,.88,.2)
  const bars=[.55,.85,.7,1.15,1.45].map((h,i)=>{const b=group(g,-.78+i*.39,-.55,.28);const m=block(b,.26,1,.2,.05,i===4?mint:i%2?teal:deep,0,.5,0);return [b,h]})
  block(g,1.86,.05,.06,.02,slate,0,-.58,.23)
  ;[1.7,1.3].forEach((w,i)=>block(g,w,.07,.04,.03,grey,-.92+w/2,-.85-i*.22,.2))
  const seal=group(g,1.02,-1.18,.42);disc(seal,.46,.18,chrome);disc(seal,.4,.1,green,0,0,.09);tick(seal,.18,.46)
  act.report=p=>{bars.forEach(([b,h],i)=>b.scale.y=h*(1-.45*wave(p,-i*.06)));seal.position.z=.42+.2*wave(p,.3)}
 }
 { // Two speech bubbles: a question and a checked answer.
  const g=model('chat',.16,-.34,.03,1.02)
  const a=group(g,-.36,.72,-.12),b=group(g,.36,-.6,.36)
  block(a,2.2,1.28,.34,.34,chrome);block(a,2.1,1.18,.2,.3,ink,0,0,.12);poly(a,[[-.8,-.5],[-.3,-.5],[-.88,-1]],.3,.04,chrome)
  const dots=[-.5,0,.5].map(x=>sphere(a,.13,pearl,x,0,.28))
  block(b,2.3,1.36,.36,.36,chrome);block(b,2.2,1.26,.22,.32,teal,0,0,.12);poly(b,[[.3,-.55],[.82,-.55],[.9,-1.05]],.3,.04,chrome)
  block(b,1,.11,.06,.05,white,-.4,.17,.26);block(b,.72,.11,.06,.05,white,-.54,-.14,.26)
  const t=group(b,.62,0,.12);tick(t,.2,.56)
  act.chat=p=>{dots.forEach((d,i)=>d.position.y=.16*wave(p*2,-i*.13));b.position.z=.36+.22*wave(p);a.position.x=-.36-.08*wave(p);t.scale.setScalar(1+.18*wave(p))}
 }
 { // A gift box: the lid lifts and a workflow card rises.
  const g=model('gift',.38,-.6,0,.98)
  block(g,2.1,1.5,2.1,.1,deep,0,-.75);for(const [x,z,w,d] of [[0,0,.34,2.14],[0,0,2.14,.34]])block(g,w,1.52,d,.02,chrome,x,-.75,z)
  const card=group(g,0,-.2,0);block(card,1.35,1.5,.12,.12,pearl);block(card,.7,.13,.05,.04,teal,-.2,.5,.08)
  line(card,[[-.4,.05,.1],[0,.05,.1],[0,-.25,.1],[.4,-.25,.1]],.03,deep);for(const [x,y] of [[-.42,.05],[0,-.1],[.42,-.25]])disc(card,.12,.08,green,x,y,.1)
  const lid=group(g,0,.13,0);block(lid,2.34,.4,2.34,.1,teal)
  block(lid,.36,.42,2.38,.02,chrome);block(lid,2.38,.42,.36,.02,chrome)
  for(const s of [-1,1]){const loop=mesh(lid,new T.TorusGeometry(.33,.09,16,60),chrome,s*.32,.42,0);loop.scale.set(1.15,.75,1.5);loop.rotation.z=s*.35}
  sphere(lid,.17,mint,0,.32,0)
  act.gift=p=>{const v=ease(wave(p));lid.position.set(.25*v,.13+.92*v,-.35*v);lid.rotation.z=-.22*v;card.position.y=-.55+1.02*v;g.position.y=-.02-.22*v;g.scale.setScalar(.98-.1*v)}
 }
 { // A screen with a play button.
  const g=model('film',.17,-.42,.05,1.03)
  block(g,3,2,.26,.24,chrome);block(g,2.88,1.88,.14,.2,ink,0,0,.1)
  block(g,.7,.1,.04,.04,grey,-.9,.68,.2);block(g,2.4,.07,.05,.03,slate,0,-.72,.2)
  const bar=group(g,-1.2,-.72,.23);block(bar,1,.08,.06,.03,mint,.5,0,0)
  const b=group(g,0,.02,.42);disc(b,.62,.22,chrome);disc(b,.55,.12,green,0,0,.1);poly(b,[[-.17,-.27],[-.17,.27],[.3,0]],.12,.03,white,0,0,.2)
  act.film=p=>{b.position.z=.42+.3*wave(p);bar.scale.x=.5+1.8*wave(p)}
 }
 { // Quote paper with a returning arrow.
  const g=model('quote',.18,-.4,.06,1.02)
  const page=group(g,-.2,.12,0);block(page,2.1,2.7,.2,.2,silver);block(page,2.02,2.62,.12,.17,pearl,0,0,.1)
  block(page,.9,.17,.05,.05,deep,-.42,.98,.18);[1.5,1.15,1.4].forEach((w,i)=>block(page,w,.08,.04,.03,grey,-.82+w/2,.58-i*.27,.18))
  block(page,.62,.26,.06,.07,teal,.5,-.5,.19)
  const mail=group(g,.68,-.86,.5);block(mail,1.7,1.12,.2,.14,chrome);block(mail,1.62,1.04,.14,.12,deep,0,0,.08);line(mail,[[-.72,.42,.18],[0,-.08,.18],[.72,.42,.18]],.04,mint)
  act.quote=p=>{mail.position.set(.68+.12*wave(p),-.86+.1*wave(p),.5+.36*wave(p));mail.rotation.z=.12*Math.sin(2*pi*p)}
 }
 { // Coins with a paid tick.
  const g=model('coins',.5,-.35,.05,1.02)
  const stack=(x,z,n,m)=>Array.from({length:n},(_,i)=>{const c=group(g,x,-1.1+i*.27,z);const a=mesh(c,new T.CylinderGeometry(.66,.66,.2,64),m[i%2]);const r=mesh(c,new T.TorusGeometry(.6,.05,12,64),chrome,0,.1,0);r.rotation.x=pi/2;return c})
  stack(-.72,-.35,4,[silver,chrome]);stack(.72,-.35,6,[teal,emerald])
  const coin=group(g,0,.05,.75);disc(coin,.74,.24,chrome);disc(coin,.66,.14,green,0,0,.1);disc(coin,.66,.14,green,0,0,-.1);tick(coin,.2,.68)
  act.coins=p=>{coin.position.y=.02+.24*wave(p);coin.rotation.y=.6*Math.sin(2*pi*p)}
 }
 { // Review star.
  const g=model('star',.16,-.4,.08,1.06)
  const star=(r)=>Array.from({length:10},(_,i)=>{const a=pi/2+i*pi/5,q=i%2?r*.52:r;return [q*Math.cos(a),q*Math.sin(a)]})
  poly(g,star(1.6),.42,.1,chrome);const front=poly(g,star(1.36),.3,.1,green,0,0,.16)
  const minis=[-1,1].map(s=>{const m=group(g,s*1.28,-1.12,.42);poly(m,star(.48),.2,.05,s>0?pearl:teal);return m})
  act.star=p=>{front.position.z=.16+.16*wave(p);minis.forEach((m,i)=>{m.rotation.z=(i?1:-1)*.6*Math.sin(2*pi*p);m.position.y=-1.12+.18*wave(p,i*.3)})}
 }
 { // Apartment building: one window calls for help and gets its tick.
  const g=model('building',.34,-.5,.02,.9)
  block(g,2.9,.18,2.1,.09,emerald,0,-1.56)
  block(g,2,2.9,1.36,.1,pearl,0,-.06);block(g,2.2,.2,1.56,.08,deep,0,1.46)
  block(g,.62,.3,.5,.05,chrome,-.42,1.68,-.1)
  let hit
  for(let y=0;y<4;y++)for(let x=0;x<3;x++){
   if(y===3&&x===1)continue
   const lit=x===2&&y===1,w=group(g,-.6+x*.6,.98-y*.66,.7)
   block(w,.44,.46,.1,.05,chrome);block(w,.35,.37,.1,.04,lit?green:(x+y)%2?slate:ink,0,0,.04)
   if(lit){hit=w;tick(w,.12,.26)}
  }
  block(g,.5,.72,.1,.05,chrome,0,-1.12,.7);block(g,.4,.62,.1,.04,mint,0,-1.14,.74)
  act.building=p=>{const v=wave(p);hit.position.z=.72+.5*v;hit.scale.setScalar(1.12+.5*v)}
 }
 { // Two wedding rings, linked.
  const g=model('rings',.2,-.36,.04,.86)
  const a=group(g,-.5,-.02,0),b=group(g,.56,-.44,0)
  ring(a,1.02,.17,chrome,0,0,0);b.rotation.y=1.05
  ring(b,1.02,.17,teal,0,0,0)
  const gem=group(a,0,1.36,0)
  block(gem,.34,.16,.34,.05,chrome,0,-.2,0)
  const stone=mesh(gem,new T.OctahedronGeometry(.42),mint,0,.12,0);stone.scale.y=.85
  act.rings=p=>{a.rotation.y=.35*Math.sin(2*pi*p);b.rotation.y=1.05+.3*Math.sin(2*pi*p);stone.rotation.y=2*pi*p/2;a.position.y=-.02+.08*wave(p)}
 }
 { // Four steps up to a finished job.
  const g=model('steps',.32,-.5,0,.92)
  const tops=[-.95,-.45,.05,.55]
  tops.forEach((y,i)=>{const h=y+1.5;block(g,.74,h,1.3,.08,[silver,teal,emerald,green][i],-1.14+i*.76,y-h/2,0);block(g,.76,.08,1.32,.03,chrome,-1.14+i*.76,y,0)})
  const flag=group(g,1.14,.6,-.3);block(flag,.07,1.5,.07,.03,chrome,-.2,.7,0);const cloth=group(flag,.22,1.12,0);disc(cloth,.42,.14,chrome);disc(cloth,.36,.1,green,0,0,.06);tick(cloth,.15,.42)
  const ball=sphere(g,.23,mint,0,0,.3)
  act.steps=p=>{const s=3*ease(wave(p)),i=Math.min(2,Math.floor(s)),f=s-i;ball.position.set(-1.14+.76*s,tops[i]+(tops[i+1]-tops[i])*ease(f)+.27+.42*Math.sin(pi*f),.3);cloth.rotation.y=.4*Math.sin(2*pi*p)}
 }
 return function draw(name,p){
  const {pivot}=models[name]
  act[name](p)
  pivot.rotation.y=.2*Math.sin(2*pi*p)
  scene.add(pivot);renderer.render(scene,camera);scene.remove(pivot)
  return renderer.domElement
 }
}

const src='scrollcraft/builds/studio/',SIZE=560,FRAMES=64
const studio=readFileSync(src+'precision.js','utf8').replaceAll('\r','')
const setup=studio.slice(0,studio.lastIndexOf('{',studio.indexOf("const g=model('discover'")))
const story=readFileSync('v4/render-story.mjs','utf8').replaceAll('\r','').match(/function customerStory\(\)\{[\s\S]*?\n\}\n/)[0]
const tools=readFileSync('v4/render-instruments.mjs','utf8').replaceAll('\r','')
// The delivery instruments keep their own motion patch from render-instruments.mjs.
const patched=new Function('src','readFileSync','return '+tools.match(/const studio=([\s\S]*?renderer\.render\(scene,camera\);`\))/)[1])(src,readFileSync)
const sets=[
 [setup+objects.toString()+';return objects()}\nwindow.draw=createStudio('+SIZE+')',['phone','calendar','house','report','chat','gift','film','quote','coins','star','building','rings','steps']],
 [setup+story+';return customerStory()}\nwindow.draw=createStudio('+SIZE+')',['approval','draft','customers']],
 [patched+`\nconst render=createStudio(${SIZE});window.draw=(n,p)=>render(n,0,0,p)`,['gears','discover','connect','plan','run']]
]
const only=process.argv.slice(2)
mkdirSync('v4/objects',{recursive:true})
const tmp=mkdtempSync(join(tmpdir(),'a2b-objects-'))
const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
try{
 await Promise.all(sets.map(async([code,names])=>{
  names=names.filter(n=>!only.length||only.includes(n))
  if(!names.length)return
  const t=await browser.newPage()
  await t.addScriptTag({path:src+'three.min.js'})
  await t.addScriptTag({content:code})
  for(const name of names){
   await t.evaluate(S=>{window.shot=document.createElement('canvas');shot.width=shot.height=S},SIZE)
   for(let i=0;i<FRAMES;i++){
    const [frame,poster]=await t.evaluate(([name,p,S])=>{
     const ctx=shot.getContext('2d')
     ctx.globalCompositeOperation='copy'
     ctx.drawImage(draw(name,p),0,0,S,S)
     return [shot.toDataURL('image/png'),p?'':shot.toDataURL('image/webp',.92)].map(x=>x.split(',')[1])
    },[name,i/FRAMES,SIZE])
    writeFileSync(join(tmp,`${name}-${String(i).padStart(2,'0')}.png`),Buffer.from(frame,'base64'))
    if(poster)writeFileSync(`v4/objects/${name}.webp`,Buffer.from(poster,'base64'))
   }
   // Transparent video: small, smooth and decoded away from scrolling. Safari keeps the still picture.
   execFileSync('ffmpeg',['-y','-v','error','-framerate','25','-i',join(tmp,name+'-%02d.png'),'-c:v','libvpx-vp9','-pix_fmt','yuva420p','-b:v','0','-crf','30','-deadline','good','-cpu-used','2','-row-mt','1','-auto-alt-ref','0','-an',`v4/objects/${name}.webm`])
   console.log(name,Math.round(statSync(`v4/objects/${name}.webm`).size/1024),'KiB')
  }
 }))
}finally{await browser.close();rmSync(tmp,{recursive:true})}
