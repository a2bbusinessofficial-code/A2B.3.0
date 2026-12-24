// Renders the three silent 30-second case study films and their posters into case-films/.
// Needs Chrome and ffmpeg. Run from A2B.3.0: node v4/render-films.mjs
import {chromium} from 'playwright'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const font=(name,file)=>`@font-face{font-family:${name};src:url(data:font/woff2;base64,${readFileSync('scrollcraft/builds/home/'+file).toString('base64')});font-weight:100 900}`
const shot=file=>`data:image/${file.endsWith('webp')?'webp':'jpeg'};base64,`+readFileSync('public/assets/casestudy/'+file).toString('base64')
const logo='data:image/png;base64,'+readFileSync('public/assets/logos/primarylogo-white.png').toString('base64')
const photo=(file,crop='')=>`<div class="shot"><img src="${shot(file)}" style="${crop}"></div>`
const cards=items=>`<div class="cards">${items.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>`
const swap=(a,b)=>`<div class="swap"><s>${a}</s><i>→</i><strong>${b}</strong></div>`

const films={
 'seo-reporting':[
  ['The problem','Melvin’s monthly report took <em>2 to 3 days.</em>',cards([['Search Console','Copy the numbers'],['Google Analytics','Copy them again'],['Spreadsheet','Build the charts'],['Document','Write it all up']])],
  ['What we built','One system that collects the numbers <em>for him.</em>',photo('seoreport/n8n_seo.webp')],
  ['What we built','It compares the dates and writes <em>a first draft.</em>',cards([['Weekly report','Draft'],['Search clicks','Compared'],['Site visits','Compared'],['Summary','Written']])],
  ['What happens now','The draft lands in his inbox <em>every week.</em>',cards([['Monday morning','Report ready to check']])],
  ['What changed','',swap('2 to 3 days','under 30 seconds')+'<p>From starting the system to a draft in his inbox. Melvin still checks it.</p>'],
  ['In his words','','<h1>“That’s a huge <em>time saver.”</em></h1><p>Melvin C V, freelance SEO consultant, Kochi</p>']
 ],
 'brand-image-system':[
  ['The problem','A creative agency had a look <em>all of its own.</em>',cards([['Light','Warm and low'],['Colour','A set palette'],['Texture','Film grain'],['Camera','Always the same feel']])],
  ['The problem','Every new image meant describing that look <em>again.</em>',cards([['New image','Write the prompt'],['Not quite right','Write it again']])],
  ['What we built','It studies the agency’s <em>reference images.</em>',photo('imagegeneration/image_n8n.jpg')],
  ['What we built','Someone types an idea. It adds the light, colour <em>and camera.</em>',cards([['The team types','“A quiet breakfast table”'],['The system adds','The agency’s own style']])],
  ['What we built','Then it checks each image against the <em>brand rules.</em>',photo('Visual Brand/image 5.jpeg')],
  ['What changed','Off brand? It says <em>what to fix.</em>',cards([['Check','Did not pass'],['Fix','Use the approved colour']])]
 ],
 'sacred-text-publishing':[
  ['The problem','A sacred text, <em>1,500 pages long.</em>',cards([['The goal','Short videos for social media'],['By hand','Months of work']])],
  ['What we built','It reads each page in its <em>original script.</em>',photo('SacredTextPublishing/img2.webp')],
  ['What we built','Each passage becomes <em>two videos.</em>',cards([['Video one','The verse'],['Video two','What it means']])],
  ['What we built','A tracker remembers <em>where it stopped.</em>',cards([['Finished','Saved and numbered'],['Next','Picks up from here']])],
  ['What changed','',swap('By hand','1 to 1.5 minutes')+'<p>The time the system takes to make one video.</p>'],
  ['What changed','It runs on a local computer, with <em>no fee per video.</em>','']
 ]
}
const css=`${font('Inter','inter-latin-wght-normal.woff2')}${font('Urbanist','urbanist-latin-wght-normal.woff2')}${font('Dancing','script.woff2')}
*{box-sizing:border-box;margin:0}body{width:1280px;height:720px;overflow:hidden;color:#fff;background:radial-gradient(ellipse 62% 80% at 92% 104%,#005a41,transparent 88%),#0a0a0a;font:500 34px/1.35 Urbanist}
header{position:absolute;left:64px;right:64px;top:44px;display:flex;justify-content:space-between;align-items:center;font:500 27px Inter;color:#7df0bd}header img{width:150px}
main{position:absolute;inset:120px 64px 74px;display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}main.one{grid-template-columns:1fr}
h1{font:400 63px/1.1 Inter;letter-spacing:-.055em}em{display:block;font:540 1.17em/1.12 Dancing;letter-spacing:-.02em;color:#00df81}
.cards{display:grid;gap:14px}.cards div{padding:17px 26px 19px;border:1px solid #ffffff30;border-radius:22px 22px 22px 4px;background:linear-gradient(130deg,#1c1e1d,#101513)}.cards div:last-child{border-color:#80ffc885;background:linear-gradient(125deg,#075440,#06261f)}
.cards small{display:block;font:500 24px Inter;color:#9fc7b5}.cards b{font:450 34px/1.25 Inter;letter-spacing:-.035em}
.shot{height:430px;border:1px solid #80ffc885;border-radius:22px;overflow:hidden;background:#151515;display:grid;place-items:center}.shot{position:relative}.shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.problem .cards div:last-child{border-color:#ffffff30;background:linear-gradient(130deg,#1c1e1d,#101513)}
main.wide{grid-template-columns:1fr;gap:22px;align-content:center}main.wide h1{font-size:54px}main.wide h1 em{display:inline}main.wide .shot{height:370px}
.swap{display:flex;align-items:center;gap:34px;font:400 72px/1.1 Inter;letter-spacing:-.055em}.swap s{color:#8c9993;text-decoration-thickness:4px}.swap i{font-style:normal;color:#00df81}.swap strong{font:540 92px/1.05 Dancing;letter-spacing:-.02em;color:#00df81}
p{color:#cfdcd6;font-size:36px;margin-top:30px}
footer{position:absolute;left:64px;right:64px;bottom:34px;display:grid;grid-template-columns:repeat(6,1fr);gap:10px}footer i{height:5px;border-radius:5px;background:#ffffff2b}footer i.on{background:#00df81}`
const browser=await chromium.launch({channel:'chrome'}),tmp=mkdtempSync(join(tmpdir(),'a2b-films-'))
try{
 await Promise.all(Object.entries(films).map(async([name,scenes])=>{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  for(const [i,[label,title,art]] of scenes.entries()){
   const kind=art.includes('class="shot"')?'wide':!title||!art||art.startsWith('<p')?'one':''
   await page.setContent(`<style>${css}</style><header><span>${label}</span><img src="${logo}"></header><main class="${kind} ${label==='The problem'?'problem':''}">${title?`<div><h1>${title}</h1></div>`:''}${art?`<div>${art}</div>`:''}</main><footer>${scenes.map((_,n)=>`<i class="${n<=i?'on':''}"></i>`).join('')}</footer>`)
   await page.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(x=>x.decode())]))
   if(await page.evaluate(()=>[...document.querySelectorAll('main,main *')].some(e=>e.tagName!=='IMG'&&(e.getBoundingClientRect().bottom>680||e.getBoundingClientRect().right>1282))))throw Error(name+' scene '+(i+1)+' does not fit')
   await page.screenshot({path:join(tmp,name+i+'.png')})
  }
  // Six scenes of 5.42 s with 0.5 s dissolves make 30 seconds.
  const inputs=scenes.flatMap((_,i)=>['-loop','1','-t','5.42','-i',join(tmp,name+i+'.png')])
  let chain='',last='0:v'
  for(let i=1;i<6;i++){chain+=`[${last}][${i}:v]xfade=transition=fade:duration=0.5:offset=${(i*4.92).toFixed(2)}[v${i}];`;last='v'+i}
  execFileSync('ffmpeg',['-y','-v','error',...inputs,'-filter_complex',chain+`[${last}]fps=25,format=yuv420p[o]`,'-map','[o]','-c:v','libx264','-crf','21','-preset','medium','-movflags','+faststart',`v4/case-films/${name}.mp4`])
  execFileSync('ffmpeg',['-y','-v','error','-i',join(tmp,name+'0.png'),'-quality','84',`v4/case-films/${name}.webp`])
 }))
}finally{await browser.close();rmSync(tmp,{recursive:true})}
