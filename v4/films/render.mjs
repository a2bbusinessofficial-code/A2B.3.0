// Run node v4/films/render.mjs from A2B.3.0. Pass "proof" for stills only.
import {chromium} from 'playwright'
import {readFileSync,writeFileSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {fileURLToPath} from 'node:url'
const folder=fileURLToPath(new URL('.',import.meta.url))
const src=(file,mime)=>'data:'+mime+';base64,'+readFileSync(file).toString('base64')
const chrome=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
const fps=30
try{
 const tab=await chrome.newPage()
 await tab.setContent('<canvas width="1600" height="900"></canvas>')
 await tab.evaluate(async ([font,white,black])=>{
   const face=new FontFace('Inter','url('+font+')',{weight:'100 900'})
   document.fonts.add(await face.load())
   window.logos=await Promise.all([white,black].map(async url=>{
     const img=new Image();img.src=url;await img.decode();return img
   }))
 },[src('scrollcraft/builds/home/inter-latin-wght-normal.woff2','font/woff2'),
 ...['white','black'].map(color=>src('public/assets/logos/primarylogo-'+color+'.png','image/png'))])
 await tab.addScriptTag({path:folder+'motion.js'})
 for(const [film,times] of [['paper',[2.3,7.5,12,17.6]],['numbers',[3.5,7,12,17.6]]]){
   if(process.argv[2]&& !['proof',film].includes(process.argv[2])) continue
   const frame=async t=>Buffer.from(await tab.evaluate(([film,t])=>window.frame(film,t),[film,t]),'base64')
   if(process.argv[2]==='proof'){
     for(const [i,t] of times.entries())writeFileSync(process.argv[3]+'/'+film+i+'.jpg',await frame(t))
     continue
   }
   writeFileSync(folder+film+'.jpg',await frame(times[0]))
   const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-threads','5','-preset','fast','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-an',folder+film+'.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true})
   const done=once(ff,'close')
   for(let i=0;i<19*fps;i++){
     if(!ff.stdin.write(await frame(i/fps)))await once(ff.stdin,'drain')
     if(i%(fps*5)===0)console.log(film,i/fps)
   }
   ff.stdin.end()
   if((await done)[0])throw Error('Video encoding failed')
 }
}finally{await chrome.close()}
