// Long articles written for one search each. Every outside fact links to its source; every A2B fact comes from a published project.
import {cases} from './cases.mjs'

const out=(url,text)=>`<a href="${url}" target="_blank" rel="noopener">${text}</a>`
const to=(url,text)=>`<a href="${url}">${text}</a>`
const table=(head,rows)=>`<div class="scroll" role="region" aria-label="${head[0]} table" tabindex="0"><table><thead><tr>${head.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(([first,...rest])=>`<tr><th scope="row">${first}</th>${rest.map((x,i)=>`<td data-head="${head[i+1]}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const list=(tag,items)=>`<${tag}>${items.map(x=>`<li>${x}</li>`).join('')}</${tag}>`
const p=(...copy)=>copy.map(x=>`<p>${x}</p>`).join('')
const code=text=>`<pre tabindex="0" aria-label="Code to copy"><code>${text.replaceAll('<','&lt;').replaceAll('>','&gt;')}</code></pre>`
const report=cases[0], [shot,alt,width,height]=report.shot

export const articles=[{
 path:'/guides/automate-client-reporting/',
 title:'How to automate client reporting',
 head:'How to automate|client reporting',
 intro:'Let software collect the figures, compare the dates and write a first draft. Keep the checking and the explaining for yourself.',
 summary:'How to automate client reporting: what to hand over, three ways to build it, what each costs, and a real setup that took a report from 2 to 3 days to a draft.',
 searchTitle:'How to automate client reporting, with a real example | A2B',
 published:'2026-12-23',
 gift:['report','2 to 3 days','became a draft in under 30 seconds',report.path],
 cta:['#ways','Compare the three ways'],
 ask:['Want us to look at yours?','Send us one report you make every month. We’ll tell you which steps can go, and if a free dashboard would do, we’ll say so.','/contact/?topic=automated-client-reporting','Show us your report','/solutions/automated-client-reporting/','See how the service works'],
 parts:[
 ['What is automated client reporting?','what',p(
  'Automated client reporting means software pulls the numbers from your tools on a schedule, puts them in a report and sends it. Nobody copies figures by hand.',
  'The best setups stop one step early. They send the draft to you, and you send it to the client.')],
 ['What should you automate, and what should you keep?','keep',p('Hand over the steps that are the same every time. Keep the ones that need someone who knows the client.')+table(['Step','Who does it','Why'],[
  ['Collect the figures','Software','Same tools and same clicks, every period'],
  ['Compare with the last period','Software','It’s arithmetic, and people slip when they’re tired'],
  ['Make the charts and layout','Software','The template doesn’t change'],
  ['Write the first summary','AI, as a draft','It’s quick, but it doesn’t know what happened at the client’s business'],
  ['Explain why a number moved','You','The cause is often outside the data, such as a closed shop or a new price'],
  ['Decide what to do next','You','That’s what the client pays for']])],
 ['Which way should you build it?','ways',p('There are three common ways. Start with the cheapest one that does the job.')+table(['Way','Good for','What it costs','Where it stops'],[
  ['A Google dashboard','One to three clients who are happy to open a link',out('https://lookerstudio.google.com/overview','Data Studio')+' is free','It shows the numbers. You still write the explanation'],
  ['A reporting tool','Agencies with many clients and the same report for each',out('https://agencyanalytics.com/pricing','AgencyAnalytics')+', for example, is $20 a client each month, billed yearly','You work inside its templates, and the bill grows with every client'],
  ['Your own workflow','A report with your own layout, rules and wording',out('https://n8n.io/pricing/','n8n')+' starts at €20 a month, billed yearly. You can also run it free on your own server','Someone has to build it and fix it when a connection breaks']])+p('Prices were checked on 23 December 2026. AI use and PDF tools can add a small cost to your own workflow.')],
 ['What does a working setup look like?','example',p(
  'Melvin C V is a freelance SEO consultant. His monthly client report used to take him 2 to 3 days. We built him a workflow in n8n, a tool that connects apps, and a draft now reaches his inbox in under 30 seconds. That time leaves out his own review.',
  'This is what happens each Monday at 8am:')+list('ol',[
  '<strong>It sets the dates.</strong> One step holds the website address and the date range, so every figure uses the same period.',
  '<strong>It collects the data.</strong> Ten requests run: nine to Search Console and one to Google Analytics. They cover searches, pages, devices and countries, plus the previous month.',
  '<strong>It puts everything together.</strong> The ten answers are cleaned up and joined into one set.',
  '<strong>It writes a summary.</strong> An AI model reads the figures and drafts the main points.',
  '<strong>It builds the report.</strong> The page becomes a PDF.',
  '<strong>It sends the draft.</strong> The PDF goes to Melvin’s inbox. He checks it and explains it to his client.'])+
  `<figure class="shot"><a href="/assets/casestudy/${shot}" aria-label="Open the workflow picture at full size"><img src="/assets/casestudy/${shot}" alt="${alt}" width="${width}" height="${height}" loading="lazy"></a><figcaption>Melvin’s workflow. Data collection is on the left, report creation is on the right.</figcaption></figure>`+
  p(to(report.path,'See the full case study')+' and hear Melvin talk about it.')],
 ['What usually goes wrong?','problems',p('Mostly dates. The report runs without an error, looks fine and is wrong.')+list('ul',[
  `<strong>The days don’t line up.</strong> Search Console’s data service reads your dates in ${out('https://developers.google.com/webmaster-tools/v1/searchanalytics/query','Pacific Time')}. A UK agency’s Monday starts eight hours earlier for most of the year.`,
  `<strong>The report runs too early.</strong> Google Analytics can take ${out('https://support.google.com/analytics/answer/11198161','24 to 48 hours')} to finish processing a day. Leave two full days between the end of the period and the report.`,
  `<strong>Clicks and sessions don’t match.</strong> They never will. Google says the two tools ${out('https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console','use different metrics and systems')}. Show them separately and tell the client once.`,
  `<strong>The schedule is in the wrong time zone.</strong> If you run n8n on your own server, its clock is set to ${out('https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/','New York')} until you change it.`,
  '<strong>The long tail goes missing.</strong> Search Console sends 1,000 rows unless you ask for more. The limit is 25,000 a request, so a big site needs several.',
  '<strong>The AI invents a reason.</strong> It sees a drop and writes “due to seasonality”. Tell it to describe the change and leave the cause blank for you.'])],
 ['How do you test it before a client sees it?','test',p('Run it beside your normal report for two periods. Don’t switch until both agree.')+list('ol',[
  'Pick one client and a finished month.',
  'Make the report your usual way, then run the automatic one for the same dates.',
  'Check five numbers against the original tools: clicks, impressions, sessions, the top page and the top search.',
  'Disconnect one account on purpose. The report should say the data is missing. It should never show a zero.',
  'Work out the percentages in the workflow, not in the AI. Then check that the summary only uses numbers from the table.',
  'Send the draft to yourself for the first month, even if everything matches.'])+p(`Our short guide on ${to('/guides/reporting-periods/','comparing GA4 and Search Console for the same week')} covers the date checks.`)],
 ['When isn’t it worth it?','skip',p(
  'Keep doing it by hand if you have one or two clients and the report takes an hour. Setting this up takes time, and connections need looking after.',
  'A quick way to decide: multiply the hours one report takes by your number of clients, then by what an hour of your time is worth. If that’s less than the monthly cost, leave it alone.',
  'It also won’t help if every client gets a different report. Agree on one layout first.')]
 ],
 questions:[
 ['Can AI write client reports?','It can write a good first draft of the summary. It shouldn’t do the arithmetic or explain causes. Work out the numbers first, give the AI only those numbers, and have a person check the draft.'],
 ['Can I automate client reports for free?','Yes, for simple ones. Google’s Data Studio is free and connects to Search Console and Google Analytics. You’ll still write the explanation yourself.'],
 ['Should the report go straight to the client?','Send it to yourself first. One wrong number costs more trust than a report that arrives an hour later.'],
 ['How long does it take to set up?','It depends on how many tools and layouts you have. Plan for two reporting periods of running the old and new reports side by side before you rely on it.']]
},{
 path:'/guides/missed-call-text-back-automation/',
 title:'How to build a missed call text back',
 head:'How to build a|missed call text back',
 intro:'When nobody picks up, the caller gets a text asking what they need. Here’s how to set it up with our free n8n file, what it costs and where it breaks.',
 summary:'How missed call text back automation works, with a free n8n file, the Twilio setup, US and UK costs, texts you can copy and the mistakes we found in testing.',
 searchTitle:'Missed call text back automation: free n8n file | A2B',
 published:'2026-12-24',
 gift:['phone','Nobody picks up.','The caller still hears from you','#setup'],
 cta:['#setup','Go to the setup'],
 ask:['Not sure it’s worth it for you?','Send us one week of missed calls with the names and numbers removed. We’ll tell you if a text back would help, and if your phone system can already do it, we’ll say so.','/contact/?topic=missed-call-recovery','Show us your missed calls','/solutions/missed-call-recovery/','See how the service works'],
 parts:[
 ['What is missed call text back?','what',p(
  'Missed call text back is an automation that texts a caller when nobody answers the phone. It says who you are and asks what they need, so they can reply without waiting for you to ring.',
  'It suits businesses whose phone rings while their hands are busy: on a roof, under a sink or with a patient.')],
 ['Which way should you set it up?','ways',p('Check the phone system you already pay for first. If it has this feature, switch it on and you’re done.')+table(['Way','Good for','What it costs','Where it stops'],[
  ['Your current phone system','Anyone who hasn’t looked yet','Ask your provider. Search its settings for “missed call” or “auto reply”','You usually get one fixed message'],
  ['An all-in-one tool','Businesses that also want a customer list, booking and email in one place',out('https://www.gohighlevel.com/pricing','HighLevel')+', for example, starts at $97 a month','You pay for the whole tool, even if you only use the text'],
  ['Your own workflow','Your own wording, and rules such as “urgent jobs ring the engineer”','Phone costs, plus '+out('https://n8n.io/pricing/','n8n')+' from €20 a month, billed yearly. You can also run n8n free on your own server','Someone has to look after it']])+p('Prices were checked on 23 December 2026.')],
 ['How does the workflow run?','how',p('Our '+to('/workflows/01-callback-hvac/','free missed call workflow')+' uses two tools. Twilio handles the calls and texts. n8n, a tool that connects apps, decides what happens next. We wrote it for a heating and cooling company, and you can change the words.')+list('ol',[
  '<strong>Your phone rings.</strong> The customer calls your Twilio number, which rings your office phone for a set time.',
  '<strong>Nobody answers.</strong> Twilio tells n8n how the call ended. The workflow carries on if the call was unanswered, busy, failed or cancelled.',
  '<strong>The caller gets a text.</strong> “Sorry we missed your call to Cool Air HVAC. How can we help?”',
  '<strong>The caller replies.</strong> A word list sorts the reply into urgent, quote or repair. There’s no AI in this step, so it costs nothing to run.',
  '<strong>It goes to the right place.</strong> Urgent replies ring the engineer on duty. The others get your booking link once, and anything they text later goes to you.'])],
 ['How do you set it up?','setup',p('You need a Twilio account and n8n. In the US, start with the registration, because the rest has to wait for it.')+list('ol',[
  `<strong>Get a number that can text.</strong> In the US, register your business with Twilio first. It ${out('https://www.twilio.com/docs/api/errors/30034','blocks texts from unregistered local numbers')}, and a review takes ${out('https://www.twilio.com/docs/messaging/compliance/a2p-10dlc/quickstart','up to five business days')}. In the UK, choose a mobile number.`,
  `<strong>Import the workflow.</strong> Download it from the ${to('/workflows/01-callback-hvac/','workflow page')}, open it in n8n and connect your Twilio account to every Twilio step.`,
  '<strong>Fill in the Settings step.</strong> Add your business name, your Twilio number, the phone of whoever is on duty, the owner’s phone and your booking link. Check the emergency message too, because it mentions 911.',
  '<strong>Tell Twilio to ring your phone.</strong> In Twilio, make a TwiML Bin, which is a small saved instruction, and paste this in. Use your own office number, and the production address from the “Missed call” step in n8n.'+code('<Response>\n  <Dial timeout="15" action="YOUR MISSED CALL ADDRESS">\n    +15550100000\n  </Dial>\n</Response>'),
  '<strong>Connect the number.</strong> Set its voice option to that TwiML Bin. Set its messaging option to the production address from the “Text reply” step.',
  '<strong>Switch the workflow on.</strong> Then test it with the checks further down before any customer uses it.'])],
 ['What should the text say?','texts',p('Say who you are, and ask one question. Leave out offers and discounts, because those can turn a helpful reply into marketing.')+table(['When','Text you can copy'],[
  ['Any business','Hi, it’s Cool Air. Sorry we missed your call. What do you need help with? Reply STOP to opt out.'],
  ['You’re out on a job','Hi, it’s Cool Air. We’re on a job right now. What’s the problem, and what’s the address? Reply STOP to opt out.'],
  ['You’re closed','Hi, it’s Cool Air. We’re closed until 8am. Tell us what you need and we’ll call you in the morning. Reply STOP to opt out.'],
  ['A clinic','Hi, it’s Park Dental. Sorry we missed you. When is a good time to call? Please don’t text medical details. Reply STOP to opt out.']])+p('Only promise a time you’ll keep. If nobody calls at 8am, the text has made things worse.')],
 ['What does it cost to run?','cost',p('The texts are cheap. These are Twilio’s own prices, checked on 23 December 2026.')+table(['Cost','US','UK'],[
  ['Phone number',out('https://www.twilio.com/en-us/voice/pricing/us','$1.15 a month'),out('https://www.twilio.com/en-us/sms/pricing/gb','$2.50 a month')+' for a mobile number'],
  ['Registration',out('https://help.twilio.com/articles/1260803965530','$4.50 and $15 once')+', then $1.50 to $2 a month for a small business','Not part of this US scheme'],
  ['One text',out('https://www.twilio.com/en-us/sms/pricing/us','$0.0083')+', plus a phone company fee of about half a cent','$0.056'],
  ['100 missed calls, one text each','Under $2','$5.60']])+p('Watch the call cost too. Every call now goes through Twilio, including the ones you answer. In the US you pay $0.0085 a minute for the call coming in and $0.014 for the call to your phone. Ten hours of calls is about $13.50.')],
 ['What usually goes wrong?','problems',p('We ran our own file through n8n with pretend calls and replies, and several of these problems showed up. We fixed what we could in the file on 26 December 2026, so if your copy is older, download it again.')+list('ul',[
  `<strong>Your voicemail answers first.</strong> To Twilio, voicemail picking up looks like a person answering, so no text goes out. Make the ring time shorter than your voicemail’s. Twilio ${out('https://www.twilio.com/docs/voice/twiml/dial','adds about five seconds')} to the number you set.`,
  `<strong>n8n gives Twilio the wrong kind of reply.</strong> After a missed call, Twilio asks n8n what to do next with the caller. By default n8n sends back a message Twilio can’t read. Twilio records ${out('https://www.twilio.com/docs/api/errors/12300','error 12300')}, and the caller may hear an error. Our file had this mistake, and it’s fixed.`,
  '<strong>The word list gets it wrong.</strong> In our first test, “hot water needs a new gasket” rang the engineer, because “gasket” contains “gas”. The file now matches whole words, but “how much is a gas furnace?” still rings them. It can also miss a real emergency. Have a person read the replies, and never use this as your emergency line.',
  `<strong>STOP is treated like any other reply.</strong> Our first file sorted it as a repair and tried to send the booking link. Now it sends nothing. Twilio also ${out('https://www.twilio.com/docs/messaging/tutorials/advanced-opt-out','handles STOP and similar words')} by default and ${out('https://www.twilio.com/docs/api/errors/21610','refuses the next text')}. It won’t understand “please don’t text me”, so someone has to act on that.`,
  `<strong>The caller is on a landline.</strong> The text ${out('https://www.twilio.com/docs/api/errors/21614','fails')}, and in many setups nobody finds out. Our file texts the owner the caller’s number, so you can ring them.`,
  `<strong>One person calls three times.</strong> A simple setup sends three texts. Ours sends one an hour at most. Our guide to ${to('/guides/repeat-missed-calls/','repeat missed calls')} shows how to keep one person on the callback.`])],
 ['Are you allowed to text people who call you?','rules',p(
  `A call to your business doesn’t give you permission to send marketing. In the US, the ${out('https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts','FCC says')} automatic texts need consent, and commercial texts need it in writing. In the UK, ${out('https://www.legislation.gov.uk/uksi/2003/2426/regulation/22','regulation 22')} covers marketing texts people didn’t ask for.`,
  'Keep the text about the call they just made, say who you are, and stop when they ask. Don’t add the number to a marketing list. This is general information, so ask a lawyer about your own case.')],
 ['How do you test it before customers use it?','test',p('Use a second phone that isn’t your office line.')+list('ol',[
  'Call and let it ring. Check that the text arrives and that you hear no error on the call.',
  'Call and answer it. No text should arrive.',
  'Call and hang up after two rings. Decide if you want those people to get a text.',
  'Reply “no heat”. The phone on duty should ring.',
  'Reply “can I get a quote”. The booking link should arrive and open.',
  'Reply STOP, then call again. No text should arrive.',
  'Call from a landline. Check that the missed call still reaches a person.'])+p('Our own test covered the steps inside n8n. It didn’t send real texts, so do run these with your own Twilio account.')],
 ['When isn’t it worth it?','skip',p(
  'Look at last week’s call log. If you missed fewer than five calls, ring those people back yourself.',
  'Skip it too if most of your callers use landlines, or if someone already answers every call. For real emergencies, keep a line with a person on it.')]
 ],
 questions:[
 ['Can I automatically text someone who calls me?','Yes. Some phone systems have it built in, or you can connect a number to a workflow that sends the text when a call isn’t answered. The caller needs a mobile number, and texting rules still apply.'],
 ['Can I keep my current business number?','Often, yes. You can ask to move it to Twilio. You can also ask your phone company to forward unanswered calls to a new number, but our file needs a small change for that, because every call that arrives has already been missed.'],
 ['Do I need AI for missed call text back?','No. The first text is the same every time, and a word list can sort simple replies. AI helps when replies are long or unclear, but it adds cost and it can also get things wrong.'],
 ['Is the n8n file free?','Yes. You can download it without giving an email address. You still pay Twilio for the number, calls and texts, and for n8n unless you run it on your own server.']]
}]
const block=(title,id,body)=>`<section id="${id}"><h2>${title}</h2>${body}</section>`
export function article(a,action,more){
 return `<article class="longread">${a.parts.map(x=>block(...x)).join('')}
 <section id="questions"><h2>Common questions</h2>${a.questions.map(([q,t])=>`<details class="faq"><summary>${q}</summary><p>${t}</p></details>`).join('')}</section>
 <section class="ask"><h2>${a.ask[0]}</h2><p>${a.ask[1]}</p>${action(a.ask[2],a.ask[3])}${more(a.ask[4],a.ask[5])}</section></article>`
}
