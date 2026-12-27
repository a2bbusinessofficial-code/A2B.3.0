// Photographs the three covers in covers.html into case-films/. Run after a build: node v4/covers/render.mjs
import {chromium} from 'playwright'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({viewport:{width:1920,height:3400}})
await p.goto(new URL('covers.html',import.meta.url).href)
await p.evaluate(()=>document.fonts.ready)
for(const id of ['seo-reporting','brand-image-system','sacred-text-publishing']){
 const png=join(tmpdir(),id+'.png')
 await p.locator('#'+id).screenshot({path:png})
 execFileSync('ffmpeg',['-y','-v','error','-i',png,'-quality','84',`v4/case-films/${id}-cover.webp`])
}
await b.close()
