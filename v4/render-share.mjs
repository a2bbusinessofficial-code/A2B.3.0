// Makes one 1200 x 630 picture per page except the homepage (made from share-home/white.html) for WhatsApp, LinkedIn and X. Run after a build, then build again.
import {createRequire} from 'node:module'
import {readFileSync,mkdirSync} from 'node:fs'
import {trail} from './enquiry.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const paths=[...readFileSync('dist-v4/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]).pathname).filter(p=>p!=='/'&&!p.startsWith('/legal/')&&(!process.argv[2]||p===process.argv[2]))
mkdirSync('v4/share',{recursive:true})
const b=await chromium.launch({channel:'chrome'})
await Promise.all([1,2,3].map(async()=>{
 const p=await b.newPage({viewport:{width:1200,height:630}})
 while(paths.length){
  const path=paths.shift(),html=readFileSync('dist-v4'+path+'index.html','utf8')
  const title=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<br>/g,' ')
  const film=html.match(/poster="([^"]+)"/)?.[1]
  const photo=path==='/about/'?'/images/about-working.webp':''
  const object=path==='/contact/'?'chat':html.match(/data-object="([^"]+)"/)?.[1]
  const kicker=trail(path,'').slice(1,-1).map(x=>x[0]).join('')
  await p.goto('http://127.0.0.1:4174/robots.txt')
  await p.setContent(`<style>@font-face{font-family:I;src:url(http://127.0.0.1:4174/home/inter-latin-wght-normal.woff2);font-weight:100 900}@font-face{font-family:S;src:url(http://127.0.0.1:4174/home/script.woff2)}
  *{margin:0;box-sizing:border-box}body{width:1200px;height:630px;padding:58px 64px;color:#fff;background:radial-gradient(ellipse 60% 90% at 88% 60%,#0a5c43,transparent),#0a0f0d;position:relative;overflow:hidden}
  .l{height:62px;display:block}h1{position:absolute;left:64px;bottom:118px;width:${film?560:object||photo?660:1060}px;font:400 ${title.replace(/<[^>]+>/g,'').length>42?60:72}px/1.1 I;letter-spacing:-.05em;text-wrap:balance}em{font:400 1.12em/1 S;color:#00df81;letter-spacing:0}
  p{position:absolute;left:64px;bottom:58px;font:450 25px I;color:#a9f0cf;letter-spacing:-.02em}.o{position:absolute;right:34px;top:88px;width:460px;height:460px;object-fit:contain}.f{position:absolute;right:48px;top:165px;width:520px;border-radius:20px;box-shadow:0 20px 60px #0008}.ph{position:absolute;right:0;top:0;width:470px;height:630px;object-fit:cover}</style>
  <img class="l" src="http://127.0.0.1:4174/images/primarylogo-white.webp"><h1>${title}</h1><p>${kicker?kicker+' · ':''}A2B AI Technologies</p>${photo?`<img class="ph" src="http://127.0.0.1:4174${photo}">`:film?`<img class="f" src="http://127.0.0.1:4174${film}">`:object?`<img class="o" src="http://127.0.0.1:4174/objects/${object}.webp">`:''}`,{waitUntil:'load'})
  await p.evaluate(()=>document.fonts.ready)
  await p.screenshot({path:'v4/share/'+(path==='/'?'home':path.slice(1,-1).replaceAll('/','-'))+'.jpg',type:'jpeg',quality:84})
 }
}))
await b.close()
