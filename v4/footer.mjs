import {industries} from './content.mjs'

// One place to change the public address. Switch to info@a2baitech.com once that inbox works.
export const email='a2b.business.official@gmail.com'

// Company profiles from the original Find Us page. Keep these separate from founder accounts.
export const socials=[
 ['LinkedIn','https://www.linkedin.com/company/a2bai','<circle cx="4" cy="4" r="2.3"/><path d="M2 8h4v14H2zm7 0h4v2c1-1.6 2.6-2.4 4.4-2.4 3.7 0 4.6 2.5 4.6 6V22h-4v-7.5c0-2-.5-3.2-2.2-3.2-2 0-2.8 1.4-2.8 3.4V22H9z"/>'],
 ['Instagram','https://www.instagram.com/a2bai.tech','<g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.7"/></g><circle cx="18" cy="6" r="1.35"/>'],
 ['YouTube','https://www.youtube.com/@A2BAITechnologies','<path fill-rule="evenodd" d="M12 3.6c-10.8 0-11.7.5-11.7 8.4s.9 8.4 11.7 8.4 11.7-.5 11.7-8.4S22.8 3.6 12 3.6ZM10 8l6.7 4-6.7 4Z"/>'],
 ['Facebook','https://www.facebook.com/a2baitechnologies','<path d="M14 23v-10h3.5l.6-4H14V6.7c0-1.3.4-2 2.1-2h2.2V1.2A26 26 0 0 0 15 1c-3.4 0-5.3 2-5.3 5.4V9H6v4h3.7v10Z"/>'],
 ['X','https://x.com/a2baitech','<path fill-rule="evenodd" d="M2 2h6.4l5.1 6.9L19.4 2H22l-7.3 8.5L23 22h-6.4l-5.7-7.8L4.2 22H1.6l8.1-9.4ZM5.6 3.8l12 16.4h1.9L7.5 3.8Z"/>']
]

export function footer(logo,anchors,links,extra){
 const profiles=socials.map(([name,url,icon])=>
  `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="A2B on ${name} (opens in a new tab)" title="${name}"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">${icon}</svg></a>`
 ).join('')
 const group=(heading,items)=>`<nav aria-label="Footer ${heading}"><h2>${heading}</h2>${anchors(items)}</nav>`
 const [solutions,services,sectors,work,templates]=links
 const [assessment,guides,resources,about,contact,faq,company,...legal]=extra
 return `<div class="wrap foot-grid">
  <div class="foot-brand">${logo}
   <p>Thiruvananthapuram, India</p>
   <a href="mailto:${email}">${email} <span aria-hidden="true">↗</span></a>
   <p class="promise">We reply within 24 hours</p>
   <nav class="profiles" aria-label="A2B on social media">${profiles}</nav>
  </div>
  ${group('Explore',[solutions,services,sectors,work])}
  ${group('Industries',industries.map(i=>[i.title,i.path]))}
  ${group('Resources',[templates,assessment,guides,['All resources',resources[1]]])}
  ${group('Company',[about,['How it works','/how-it-works/'],['Company details',company[1]],faq,contact])}
 </div>
 <div class="wrap foot-base">
  <small>© ${new Date().getFullYear()} A2B AI Technologies</small>
  <nav aria-label="Legal">${anchors(legal)}</nav>
  <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
 </div>`
}
