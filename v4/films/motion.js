// Two silent films. Seconds on this timeline are storytelling beats, never a speed test.
const cv=document.querySelector('canvas'),g=cv.getContext('2d',{alpha:false,willReadFrequently:true})
const ink='#102821',green='#006b4e',mint='#4cf2ae',cream='#f8f5e9',pale='#bdd9cb'
const clamp=x=>Math.max(0,Math.min(1,x)),out=x=>1-(1-clamp(x))**4
const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
function group(x,y,angle,scale,fn){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);fn();g.restore()
}
function fade(a,fn){g.save();g.globalAlpha*=clamp(a);fn();g.restore()}
function box(x,y,w,h,c,r=0){
 g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function stroke(pts,c,w=1){
 g.beginPath();g.moveTo(...pts[0]);for(const pt of pts.slice(1))g.lineTo(...pt)
 g.lineWidth=w;g.strokeStyle=c;g.stroke()
}
function polygon(pts,c){
 g.beginPath();for(const pt of pts)g.lineTo(...pt);g.closePath();g.fillStyle=c;g.fill()
}
function txt(s,x,y,size,c=ink,weight=500,face='Inter',spacing=-.035,align='left'){
 g.font=(weight==='i'?'italic':weight)+' '+size+'px '+face
 g.fillStyle=c;g.textAlign=align;g.letterSpacing=spacing*size+'px';g.fillText(s,x,y)
}
function mono(s,x,y,c,size=15){txt(s,x,y,size,c,600,'Consolas',.07)}
function serif(s,x,y,size,c=ink){txt(s,x,y,size,c,'i','Georgia',-.045)}
function gradient(x,y,a,b,colors){
 const fill=g.createLinearGradient(x,y,a,b)
 colors.forEach((c,i)=>fill.addColorStop(i/(colors.length-1),c))
 return fill
}
function shadow(blur,off,fn){
 g.save();g.shadowColor='#03170f60';g.shadowBlur=blur;g.shadowOffsetX=-off*.35;g.shadowOffsetY=off
 fn();g.restore()
}
function logo(dark){
 const m=window.logos[dark?0:1]
 g.drawImage(m,60,37,151,151*m.height/m.width)
}
function label(text,dark){
 logo(dark)
 txt(text,1206,70,18,dark?pale:green,500,'Inter',-.015,'right')
}
function reveal(t,x,y,h,fn){
 g.save();g.beginPath();g.rect(x-14,y-h+8,1280,h+12);g.clip()
 g.translate(0,(1-out(t/.82))*h*1.25);fn();g.restore()
}
function pen(pts,t,c,w){
 if(t<=0)return
 const count=clamp(t)*(pts.length-1),last=Math.floor(count),line=pts.slice(0,last+1)
 if(last+1<pts.length)line.push(pts[last].map((v,i)=>v+(pts[last+1][i]-v)*(count-last)))
 g.save();g.lineJoin=g.lineCap='round';stroke(line,c,w);g.restore()
}
function ring(x,y,w,h,t,c){
 pen(Array.from({length:124},(_,i)=>{
   const a=i*.055-1.36
   return [x+w*Math.cos(a)+i*.045,y+h*Math.sin(a)-w*Math.cos(a)*.07+i*.042]
 }),t,c,4)
}
// Fixed paper tooth and soft diagonal shadows from window light.
let seed=123
const noise=document.createElement('canvas')
noise.width=noise.height=320
const ctx=noise.getContext('2d'),pix=ctx.createImageData(320,320)
for(let i=0;i<pix.data.length;i+=4){
 seed=seed*16807%2147483647
 pix.data[i]=pix.data[i+1]=pix.data[i+2]=seed%255;pix.data[i+3]=255
}
ctx.putImageData(pix,0,0)
const grain=g.createPattern(noise,'repeat')
function texture(x,y,w,h,a){fade(a,()=>box(x,y,w,h,grain))}
function desk(t){
 box(0,0,1280,720,gradient(300,700,1230,0,['#041e19','#064d3b','#418568']))
 const s=80*Math.sin(t/10)
 for(let i=0;i<3;i++){
  const x=390+i*435+s
  box(0,0,1280,720,gradient(x,0,x+230,142,['#00171000','#00171042','#00171042','#00171000']))
 }
 texture(0,0,1280,720,.055)
}
const samples=[[150,175,135,220,205,150,165],[415,490,450,535,505,375,380]]
function paperBase(w,h){
 shadow(30,14,()=>box(0,0,w,h,'#cecbbb',3))
 box(0,-3,w,h,gradient(0,h,w,0,['#e4e1cf','#fffdf3','#f7f6ec']),3)
 texture(1,0,w-2,h-4,.04)
}
function sheet(which){
 const w=415,h=505
 paperBase(w,h)
 mono(which?'02   /   SITE TRAFFIC':'01   /   SEARCH',30,43,green,14)
 txt(which?'Google Analytics 4':'Search Console',30,92,34,ink,620)
 stroke([[30,116],[385,116]],ink,1.6)
 const col=which?'#16624d':'#0e8d60'
 txt(which?'Sessions':'Search clicks',30,153,19,green)
 txt(which?'3,150':'1,200',28,218,58,ink,520)
 samples[which].forEach((n,i)=>{
   const h=n/(which?535:220)*114
   box(31+i*52,365-h,37,h,col,1)
   txt(['M','T','W','T','F','S','S'][i],50+i*52,391,14,ink,500,'Inter',0,'center')
 })
 stroke([[30,421],[385,421]],'#91a69b')
 mono('7–13 DEC      /      SAMPLE DATA',30,462,green)
}
function stack(t){
 const close=ease((t-3.7)/1.05),merge=ease((t-7.55)/1.25)
 const a=out(t/.85),b=out((t-.28)/.9)
 group(939+30*(1-a),376+635*merge,-.12+.10*close,.94,()=>{
   shadow(58,28,()=>{box(-241,-228,498,501,'#b48b4b',10);box(-241,-265,201,67,'#d4ac69',12)})
   box(-241,-228,498,501,gradient(-241,230,235,-220,['#ba8e4a','#f0cd89']),10)
   box(-241,-265,197,60,'#edc887',10);texture(-240,-226,495,490,.095)
   mono('CLIENT REPORT',-212,-237,'#584529',14)
 })
 const front=ease((t-5.65)/.74),spread=Math.sin(front*Math.PI)
 function first(){
   group(839+182*front-80*spread+420*(1-a),335+24*front+550*merge,-.16+.32*front+.06*merge,.81+.07*(1-front),()=>group(-207,-252,0,1,()=>sheet(0)))
 }
 function second(){
   group(1031-167*front+98*spread+360*(1-b),369-31*front+550*merge,.15-.21*front+.1*(1-b),.85+.052*front,()=>group(-207,-252,0,1,()=>sheet(1)))
 }
 if(front<.5){second();first()}else{first();second()}
 group(939,408+close*135+550*merge,-.082,.98,()=>{
   shadow(22,3,()=>box(-266,-3,532,243,'#efc679',10))
   box(-266,-3,532,243,gradient(0,0,0,243,['#f1d197','#d2a05b']),10)
   texture(-264,-2,527,237,.085)
   box(-228,45,338,108,'#fff8de',3)
   mono('WEEKLY REPORT',-207,79,'#63512c')
   txt('Working files',-208,126,34,ink,570)
   for(let i=0;i<32;i++)box(149+i*2.5,55,1+Math.sin(i)*.7,84,'#68522b')
   stroke([[-245,218],[245,218]],'#916637',1)
 })
}
function report(t){
 paperBase(460,546)
 mono('7–13 DEC    /    SAMPLE DATA',32,46,green)
 txt('Weekly report',30,106,48,ink,590)
 stroke([[32,134],[428,134]],ink,2)
 for(let j=0;j<2;j++){
  const y=183+j*115
  txt(j?'Sessions':'Search clicks',32,y,21,green)
  txt(j?'3,150':'1,200',31,y+55,43,ink,510)
  txt(j?'+5%':'+20%',166,y+49,23,green,620)
  const pts=samples[j].map((v,i)=>[270+i*25,y+52-(v-(j?350:120))*(j?.32:.58)])
  stroke(pts,green,3)
  stroke([[32,y+77],[428,y+77]],'#a2b6ab')
 }
 txt('For analyst review',32,423,23,green,600)
 txt('What changed this week?',32,470,27,ink,500)
 if(t>14.8){
  ring(192,222,51,25,(t-14.8)/.63,'#1b6ad3')
  ring(186,337,45,24,(t-15.55)/.63,'#1b6ad3')
  pen([[31,485],[122,481],[211,481],[337,485],[284,488]],(t-16.3)/.72,'#1b6ad3',3)
 }
}
function envelope(t){
 const entry=out((t-7.92)/1),arrive=ease((t-9)/1.3),open=ease((t-12.8)/1.22)
 group(936,418+810*(1-entry),-.09+.11*arrive-.09*open,1,()=>{
   const y=60+open*650
   group(0,y,0,1,()=>{
    shadow(40,22,()=>polygon([[-288,-143],[0,-352],[288,-143],[288,163],[-288,163]],'#cbd4b9'))
    polygon([[-288,-143],[0,-352],[288,-143]],gradient(0,-352,0,-143,['#eeefdb','#b3bca3']))
    box(-288,-143,576,306,'#a0a88e')
   })
   g.save();g.beginPath();g.rect(-300,-600,600,759+y);g.clip()
   group(-230,-324+147*arrive-133*open,0,1,()=>report(t))
   g.restore()
   group(0,y,0,1,()=>{
    polygon([[-288,-143],[0,68],[288,-143],[288,163],[-288,163]],'#e3e4cf')
    shadow(8,-2,()=>polygon([[-288,163],[0,-35],[288,163]],gradient(0,0,0,165,['#fffef0','#e8e9d2'])))
    box(-158,28,316,87,'#fffdf3',3)
    txt('Analyst’s inbox',0,84,32,ink,590,'Inter',-.036,'center')
   })
 })
}
const script=[
 [0,['One report.','Two to three','working days.'],['That’s how long one analyst spent','preparing it by hand.']],
 [4.15,['A2B connected','both sources.'],['Our workflow collected search clicks','and website sessions for the report.']],
 [8.72,['Under 30','seconds.'],['From the start of the workflow to','a draft in the analyst’s inbox.']],
 [13.43,['The analyst','took it from','there.'],['They checked the numbers and','explained what changed.']]
]
function paper(t){
 desk(t)
 if(t<9)stack(t)
 if(t>7.92)envelope(t)
 const k=script.findLastIndex(row=>row[0]<=t),[start,lines,body]=script[k]
 const d=t-start
 fade(k===3?1:1-ease((t-script[k+1][0]+.35)/.35),()=>{
  const y=lines.length===3?236:285,size=[78,65,91,77][k]
  lines.forEach((s,i)=>{
   const base=y+i*(size+5)
   reveal(d+.18-i*.105,71,base,size*1.33,()=>{
    if(i===0)txt(s,71,base,size,cream,500,'Inter',-.067)
    else serif(s,70,base,size+2,mint)
   })
  })
  const top=y+(size+5)*(lines.length-1)+76
  fade(out((d-.24)/.7),()=>body.forEach((s,i)=>txt(s,74,top+i*40,28,'#f4f9ed',430,'Inter',-.028)))
 })
 label('Reporting   /   Illustrated case study',true)
}

function headline(s,x,y,size,c,t){
 reveal(t,x,y,size*1.35,()=>txt(s,x,y,size,c,540,'Inter',-.066))
}
function bars(t,y,title,value,change,color,w){
 const k=out(t/1.16)
 txt(title,75,y,36,ink,510)
 txt(value,75,y+49,24,green,460)
 box(356,y-33,592,80,'#d9e3d9',2)
 box(356,y-33,Math.max(1,w*k),80,color,2)
 fade(out((t-.45)/.55),()=>txt('+'+change+'%',1198,y+40,94,color,530,'Inter',-.078,'right'))
}
function numbers(t){
 const dark=t>=8.8&&t<13.2
 box(0,0,1280,720,dark?'#032f24':'#f7f6ef')
 texture(0,0,1280,720,.022)
 if(t<4.65){
  group(0,-ease((t-4.18)/.5)*580,0,1,()=>{
  headline('What changed this week?',71,221,80,ink,t+.14)
   bars(t-.32,345,'Search clicks','1,000 to 1,200',20,green,592)
   bars(t-.63,496,'Sessions','3,000 to 3,150',5,'#154fad',148)
   txt('Compared with the previous week',75,640,22,ink,450)
  })
 }else if(t<8.8){
  const d=t-4.65
  headline('Why did clicks grow',71,235,104,ink,d+.15)
  headline('faster than sessions?',71,348,104,ink,d+.03)
  pen([[78,379],[246,369],[395,370],[577,376],[501,380]],(d-.59)/.64,green,6)
  fade(out((d-.65)/.88),()=>{
   txt('The analyst needs time to investigate.',75,503,42,ink,480)
   txt('First, someone has to prepare the report.',75,565,42,ink,480)
  })
 }else if(t<13.2){
  const d=t-8.8
  headline('One analyst spent',70,211,62,cream,d+.18)
  reveal(d,62,456,262,()=>txt('2 to 3',62,456,243,mint,530,'Inter',-.055))
  fade(out((d-.35)/.7),()=>{
   txt('working days',733,350,66,cream,500,'Inter',-.055)
   txt('on prep.',733,425,66,cream,500,'Inter',-.055)
  })
  fade(out((d-.58)/.86),()=>txt('A2B connected Search Console and Google Analytics 4.',75,608,37,cream,440))
 }else{
  const d=t-13.2
  headline('The draft reached their inbox in',72,212,62,ink,d+.22)
  headline('under 30 seconds.',66,393,132,green,d+.08)
  pen([[420,425],[470,419],[559,417],[667,419],[910,427],[830,429]],(d-.69)/.83,'#154fad',6)
  fade(out((d-.63)/.83),()=>{
   txt('We timed the workflow from start to inbox.',75,534,38,ink,480)
   txt('The analyst still checked the figures and explained them.',75,594,38,ink,480)
  })
 }
 if(t<8.8&&t>4.22)box(0,720*(1-ease((t-4.22)/.43)),1280,720*(1-ease((t-4.65)/.47)),'#007652')
 if(t>=8.42&&t<9.25)box(1280*(ease((t-8.8)/.45)),0,1280*ease((t-8.42)/.38),720,mint)
 if(t>=12.8&&t<13.7)box(0,-720*ease((t-13.2)/.5),1280,720*ease((t-12.8)/.4),'#00df81')
 label(t<8.8?'Weekly report   /   Sample data':'Reporting   /   Client project',dark)
}
window.frame=(name,t)=>{
 g.setTransform(cv.width/1280,0,0,cv.height/720,0,0)
 if(name==='paper')paper(t+.17);else numbers(t+.17)
 return cv.toDataURL('image/jpeg',.963).split(',')[1]
}
