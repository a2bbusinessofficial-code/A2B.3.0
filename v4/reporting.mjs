// Two fictional Monday to Sunday periods. Missing days are never coerced to zero.
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const data=[
 {source:'Search Console',metric:'Search clicks',previous:[120,145,130,180,165,125,135],current:[150,175,135,220,205,150,165]},
 {source:'Google Analytics 4',metric:'Sessions',previous:[390,460,420,510,475,370,375],current:[415,490,450,535,505,375,380]}
]
const sum=values=>values.includes(null)?null:values.reduce((a,b)=>a+b,0)
const format=n=>n===null?'On hold':n.toLocaleString('en-US')
function metric({metric,source,previous,current},late){
 const values=late?[...current.slice(0,6),null]:current
 const now=sum(values),before=sum(previous)
 const change=now===null?'Sunday missing':'+'+Math.round((now/before-1)*100)+'%'
 return `<section class="figure${late?' incomplete':''}">
 <h4>${metric}</h4><p>${source}</p>
 <strong>${format(now)}</strong><span>${change}</span>
 <div class="bars" aria-hidden="true">${values.map((v,i)=>`<div><i style="height:${previous[i]/Math.max(...current)*100}%"></i>${v===null?'<b class="gap"></b>':`<b style="height:${v/Math.max(...current)*100}%"></b>`}</div>`).join('')}</div>
 <div class="axis" aria-hidden="true">${days.map(d=>`<span>${d[0]}</span>`).join('')}</div>
 </section>`
}
function report(late){
 const status=late?'Delivery paused':'Ready for review'
 const partial=sum(data[1].current.slice(0,6))
 const apparentDrop=((1-partial/sum(data[1].previous))*100).toFixed(1)
 return `<article class="report-paper${late?' late':''}" aria-label="Sample report · ${status}">
 <div class="print-heading"><img src="/assets/logos/primarylogo-black.png" alt="A2B AI Technologies">Analyst review copy</div>
 <header><div><h3>Sample weekly report</h3></div>
 <span class="status">${status}</span></header>
 <div class="periods"><span>7–13 Dec 2026</span><span>30 Nov–6 Dec 2026</span></div>
 <div class="figures">${data.map((d,i)=>metric(d,late&&i===1)).join('')}</div>
 <div class="review">
 <p>${late?`Six days total ${format(partial)} sessions. Counting Sunday as zero would suggest a ${apparentDrop}% drop. The workflow alerts the analyst and waits for Sunday’s export.`:'Search clicks rose 20% and sessions rose 5%. Check the landing pages and traffic sources before explaining the difference.'}</p></div>
 <details class="audit"><summary>Check the daily figures</summary>
 <p>Each row compares the same weekday in both weeks. The percentage change uses the earlier week as its baseline.</p>
 <div class="tables">${data.map(({metric,source,current,previous},i)=>{
 const series=late&&i===1?[...current.slice(0,6),null]:current
 return `<table><caption>${metric} · ${source}</caption>
 <thead><tr><th scope="col">Day</th><th scope="col">7–13 Dec</th><th scope="col">Prior week</th></tr></thead>
 <tbody>${days.map((d,j)=>`<tr><th scope="row">${d}</th><td>${series[j]??'Missing'}</td><td>${previous[j]}</td></tr>`).join('')}</tbody>
 <tfoot><tr><th scope="row">Total</th><td>${format(sum(series))}</td><td>${format(sum(previous))}</td></tr></tfoot></table>`
 }).join('')}</div></details>
 <div class="print-check"><h4>Before sharing</h4><p>Confirm the client properties, dates and filters. Reconcile both totals with the source accounts. Resolve missing data and add your explanation before sending.</p><p>Analyst ____________________ &nbsp; Review date ____________________</p></div>
 </article>`
}
const steps=[
 ['Map the sources','We confirm which Search Console and GA4 properties belong to each client. You choose the metrics, filters and reporting period.'],
 ['Build the draft','We connect the sources through n8n, align dates and lay out the figures in your brand. We agree when to run it and who receives it.'],
 ['Test a closed week','Your analyst checks each total against its source. We then withhold a day to verify that the workflow stops delivery and alerts the right person.'],
 ['Take over reporting','You get the schedule, sample report and instructions for handling a failed run. Your analyst adds context and approves the client version.']
]
const faq=[
 ['Which teams is this for?','This setup suits agencies and in-house analysts rebuilding the same search and traffic reports across accounts. If the questions change every week, start by agreeing which figures are worth repeating.'],
 ['What access will you need?','We agree which properties to read, where to run the workflow and which internal inbox should receive drafts. Your account owner grants the agreed permissions. Keep passwords and client records out of the first call.'],
 ['Why don’t clicks match sessions?','Search Console counts clicks from Google Search. GA4 tracks sessions on the site, which may include other channels. Compare each figure with its own source and prior period.'],
 ['What if a source is late?','We agree a cutoff and retry schedule with you. If a required day is missing, the draft stays on hold and the report owner gets an alert. They can check the source before rerunning it.'],
 ['Can we keep our reporting format?','Bring a blank template or a redacted report. We’ll check which sections can be populated from the sources, which need analyst commentary and what other connections would be required.'],
 ['Does the client get the draft automatically?','The workflow described here ends in an internal inbox. A person checks the figures, explains the changes and decides what to send. Any direct client delivery would need a separate approval process.']
]
export function reporting({header,action,cal,illustration}){
 return `<div class="setup reporting"><div class="opening">${header}
 <main id="content">
 <div class="hero-wash"><section class="wrap setup-hero">
  <div>
  <h1>Your client report,<br><em>ready for review.</em></h1>
  <p>We connect Search Console and Google Analytics 4 to prepare a branded draft on schedule. Your analyst checks the numbers and explains what changed.</p>
  <div class="actions">${action('#sample','Explore a report')}<a href="#client-work">Client story ↓</a></div></div>
  ${illustration}
 </section></div>
 <div class="fold demo" id="sample"><section class="wrap columns">
  <div class="demo-intro">
   
   <h2>What if Sunday’s<br><em>data is missing?</em></h2>
   <p>A missing day can look like a drop in traffic. Remove Sunday’s figures to see why the workflow holds the report. Restore them to see the full week.</p>
   <label class="scenario" hidden><input type="checkbox" role="switch">Remove Sunday’s GA4 data</label>
   <p class="note">Fictional data. No live accounts are connected.</p>
   <button class="print-report" hidden>Print or save this sample ↓</button>
  </div>
  <div class="samples">${report(false)}${report(true)}<span role="status" class="announcement"></span></div>
 </section></div>
 <div class="fold delivery">
  <section class="wrap proof" id="client-work">
   
   <h2>One analyst’s <em>reporting routine.</em></h2>
   <div class="timings">
    <div><h3>2–3 working days</h3><p>The analyst spent this time gathering figures and preparing one report by hand.</p></div>
    <div><h3>Under 30 seconds</h3><p>For this client, we timed the n8n workflow from trigger to draft delivery in the analyst’s inbox.</p></div>
   </div>
   <div class="boundary"><p>The timer stopped at the inbox. Checking the figures, writing recommendations and sending the report came afterwards.</p>
   <a href="/case-studies/seo-reporting/">Read the case study ↗</a></div>
  </section>
  <section class="wrap process"><h2>From two sources to <em>one draft.</em></h2>
   <ol>${steps.map(([title,copy],i)=>`<li><span aria-hidden="true">0${i+1}</span><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}</ol>
   <a href="/guides/reporting-periods/">How to compare the same week in both tools ↗</a>
  </section>
 </div>
 <div class="fold answers"><section class="wrap columns">
  <div><h2>Questions about<br><em>your reports.</em></h2></div>
  <div>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
 </section>
 <section class="wrap close-setup"><div><h2>Which report do you<br><em>keep rebuilding?</em></h2>
 <p>Bring a blank report and a list of the tools behind it. We’ll map what can run on schedule and where your analyst needs to step in.</p>
 <div class="actions">${action(cal,'Discuss reporting')}<a href="mailto:info@a2b.services?subject=Automated%20client%20reporting">info@a2b.services</a></div></div>
 <img src="/assets/logos/newlogo-white.png" width="144" height="144" alt=""></section></div>
 </main></div></div>`
}
