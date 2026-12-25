// Real projects only. Facts come from the client files; see REVIEW.md for permissions still to confirm.
import {offers,services} from './content.mjs'

const root='/case-studies/'
export const cases=[
 {slug:'seo-reporting',title:'From 2 to 3 days to under 30 seconds',head:'From 2 to 3 days to|under 30 seconds',
  who:'Melvin C V, freelance SEO consultant',
  intro:'Melvin prepared his monthly client report by hand. We built a system that writes the first draft and sends it to him.',
  before:['2 to 3 days','He copied figures from two Google tools, built the charts and wrote it all up. Then he did it again next month.'],
  after:['Under 30 seconds','That’s the time from starting the system to a draft in his inbox. Melvin still checks it and explains it to his client.'],
  steps:[['It collects','Search figures from Search Console and visits from Google Analytics.'],['It compares','This period beside the last one, for the same dates.'],['It writes','A first draft with charts and a short summary.'],['It delivers','A report in his inbox every week, ready to check.']],
  shot:['seoreport/n8n_seo.webp','The n8n workflow behind Melvin’s report, with data collection on the left and report creation on the right',1314,720],
  note:'It runs in n8n, a tool that connects apps. The timing covers this one project and leaves out Melvin’s own review.',
  video:['BQ773pWb5yk','1:41','How We Automated Monthly SEO Reports with n8n'],
  next:offers[1],label:'See client reporting',melvin:true},
 {slug:'brand-image-system',title:'Teaching AI a brand’s own look',head:'Teaching AI a brand’s|own look',
  who:'A creative agency',
  intro:'The agency had a style people could recognise. We built a system that learns that style and checks new images against it.',
  before:['The same brief, again','For every new image, someone had to describe the light, colour, texture and camera from scratch. Results drifted.'],
  after:['Type the idea','The system finds the closest reference and adds the style. If an image misses the brand rules, it says what to fix.'],
  steps:[['It studies','More than 15 reference images, for light, colour, texture and camera.'],['It matches','A new idea with the closest reference.'],['It creates','An image from a brief that carries the agency’s style.'],['It checks','The result against the brand guidelines.']],
  shot:['imagegeneration/image_n8n.jpg','The n8n workflow, with style study, reference matching and image creation in three groups',1454,512],
  note:'We didn’t measure the time saved on this project, so we won’t quote a number. The client stays unnamed.',
  video:['ipdADlClD0I','1:13','How We Keep AI Product Photos Consistent Across a Brand'],
  next:services[4],label:'See custom AI development'},
 {slug:'sacred-text-publishing',title:'A 1,500-page sacred text, made into short videos',head:'A 1,500-page sacred text, made into|short videos',
  who:'Religious and educational publishing',
  intro:'The aim was to bring a sacred text to younger people through social media. Making each video by hand would have taken months.',
  before:['One video at a time','For 1,500 pages, that meant months of work. Each passage needed a video of the verse and another explaining it. A paid video service would charge for every one.'],
  after:['1 to 1.5 minutes each','That’s how long the system takes to make one video. It runs on a local computer, with no video service to pay.'],
  steps:[['It reads','Each page in its original Gurmukhi script.'],['It separates','The verse from its explanation.'],['It makes','Two videos, each with its own style.'],['It remembers','Where it stopped, so the next run carries on.']],
  shot:['SacredTextPublishing/img2.webp','The n8n workflow, with page reading, verse videos, explanation videos and file naming in separate groups',1686,572],
  note:'The system was built for a 1,500-page source. The time is for making one video and doesn’t include checking the text.',
  quote:['Using A2B for my automations in n8n was the best decision I have ever taken.','Siddhant Gupta'],
  video:['fcWQ85Lw1CQ','1:07','How We Turn a 1,500-Page Sacred Text into Short Videos'],
  next:services[1],label:'See workflow automation'}
].map(c=>({...c,path:root+c.slug+'/'}))
export const caseShots=cases.map(c=>'assets/casestudy/'+c.shot[0])
export const filmFiles=[...cases.map(c=>c.slug+'.webp'),'melvin.mp4','melvin.webp']

// The cover links to YouTube. site.js swaps it for the player on click, so nothing loads from YouTube before then.
// data-poster is read by render-share.mjs.
export function film(c,extra=''){
 const [id,length]=c.video
 return `<figure class="reading-note gift film ${extra}"><a class="watch" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" data-youtube="${id}" data-title="${c.title}" data-poster="/films/${c.slug}.webp" aria-label="Play the video: ${c.title}, ${length}"><img src="/films/${c.slug}.webp" alt="" width="1280" height="720"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 20 12 7 20Z"/></svg>${length}</span></a>
 <figcaption>The whole project in one video. It has sound, and it plays from YouTube.</figcaption></figure>`
}
export const videoData=(c,site)=>({'@type':'VideoObject',name:c.video[2],description:c.intro,thumbnailUrl:site+'/films/'+c.slug+'.webp',uploadDate:'2026-12-23',duration:'PT'+c.video[1].replace(':','M')+'S',embedUrl:'https://www.youtube.com/embed/'+c.video[0]})
export const melvin=`<figure class="melvin"><video controls playsinline preload="none" width="478" height="850" poster="/films/melvin.webp" aria-label="Melvin C V talks about working with A2B, 58 seconds"><source src="/films/melvin.mp4" type="video/mp4"></video></figure>`

export function caseList(){
 return `<section class="case-list" id="cases">${cases.map(c=>`<article><a class="case-poster" href="${c.path}" tabindex="-1" aria-hidden="true"><img src="/films/${c.slug}.webp" alt="" width="1280" height="720" loading="lazy"><span><svg viewBox="0 0 24 24"><path d="M7 4 20 12 7 20Z"/></svg>${c.video[1]}</span></a>
 <div><p class="case-who">${c.who}</p><h2><a href="${c.path}">${c.title}</a></h2><p>${c.intro}</p><a class="more" href="${c.path}">Watch the case study ↗</a></div></article>`).join('')}</section>`
}
export function caseStudy(c,more){
 const [src,alt,w,h]=c.shot
 return `<section class="swap" id="story"><h2>What <em>changed</em></h2><div><article><h3>Before</h3><strong>${c.before[0]}</strong><p>${c.before[1]}</p><i aria-hidden="true">A</i></article><article><i aria-hidden="true">B</i><h3>Now</h3><strong>${c.after[0]}</strong><p>${c.after[1]}</p></article></div></section>
 <section class="built"><h2>What <em>we built</em></h2><ol>${c.steps.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
 <details><summary>See the real system</summary><img src="/assets/casestudy/${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy"><p>${c.note}</p></details></section>
 ${c.melvin?`<section class="said">${melvin}<div><h2>In Melvin’s <em>own words</em></h2><blockquote>“Earlier, it used to take me 2 to 3 days to prepare a monthly SEO report. Now, it takes just minutes. That’s a huge time saver.”</blockquote><p>Melvin C V, freelance SEO consultant, Kochi</p></div></section>`:''}
 ${c.quote?`<section class="said said-text"><blockquote>“${c.quote[0]}”</blockquote><p>${c.quote[1]}</p></section>`:''}
 <section class="case-next"><h2>Have a job <em>like this?</em></h2><div><p>See what we’d build for your team and what you’d receive.</p>${more(c.next.path,c.label)}${more('/case-studies/','See all case studies')}</div></section>`
}
