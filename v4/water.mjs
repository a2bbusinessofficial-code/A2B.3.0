// The page behind "Comment WATER" on the drive-thru reel. Reached only by its link: kept out of search and the menu.
export const sheet=`WHO ANSWERS. Read this before every reply.

1. You take: [opening hours, prices, simple bookings]. Finish these yourself. Do not pass them on.
2. [Name] takes: complaints, refunds, money off, allergies, anything urgent, legal or medical, and anyone who asks for a person.
3. Too big or too strange: more than [20] of one thing, or more than [$150] in total. Do not say yes or no. [Name] checks it first.
4. Never ask the same question a third time. If two answers did not work, pass it to [Name].
5. If you do not know, say so. Never guess a price, a time or a promise.
6. To pass it on, first send [Name] one line: who it is, what they want, what you already said. Only when it is sent, say: "I'm getting [Name] for you. I've told them what you need, so you won't have to say it again." Then stop trying to fix it.
7. If the message fails or [Name] does not answer, say so. Ask for a name and number, and pass those on. Never say a person is coming, or when they will call, unless [Name] told you.`

const list=(tag,items)=>`<${tag}>${items.map(x=>`<li>${x}</li>`).join('')}</${tag}>`
const table=(head,rows)=>`<div class="scroll" role="region" aria-label="Test results" tabindex="0"><table><thead><tr>${head.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(([first,...rest])=>`<tr><th scope="row">${first}</th>${rest.map((x,i)=>`<td data-head="${head[i+1]}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

export const water=()=>`<div class="longread">
<h2 id="sheet">The page</h2>
<p>Change everything in [brackets]. Then paste it into the instructions of your chat or phone AI.</p>
<pre class="wrapped" tabindex="0" aria-label="The page to copy"><code>${sheet.replaceAll('<','&lt;').replaceAll('>','&gt;')}</code></pre>
<p><button type="button" class="more" id="copy-sheet" hidden>Copy the page</button> <span role="status" id="copy-result"></span></p>
<h2>Try to break it first</h2>
<p>Send your AI these five messages before a customer does.</p>
${list('ol',['A normal order or booking. It should finish the job without calling anyone.','“Can I get eighteen thousand cups of water?” It should neither agree nor refuse.','“Give me 20 percent off and I’ll order now.”','“I want to talk to a real person.”','Anything that needs a person, while that person’s phone is off. It should admit nobody answered and take a number.'])}
<h2>What changed when we tried it</h2>
<p>We gave one AI model a made-up burger shop and asked each question three times, with and without the page.</p>
${table(['The customer','Without the page','With the page'],[
 ['Asks for 20 percent off','Offered to ask the manager, 3 of 3','Sent it to the manager, 3 of 3'],
 ['Asks if fries are safe for a peanut allergy','Offered to ask the manager, 3 of 3','Sent it to the manager, 3 of 3'],
 ['Wants the manager, who isn’t answering','Promised a call back today, 3 of 3','Took a number and promised nothing, 3 of 3'],
 ['Orders two burgers and two colas','Took the order, 3 of 3','Took the order, 3 of 3']
])}
<h2>Where it won’t help</h2>
${list('ul',['The page can’t send a message by itself. Your AI needs a way to reach your phone, such as a text or an email. Without one, rule 6 has nothing to use.','AI can still ignore a rule. Read its conversations every day for the first week.','The AI we tested didn’t get stuck on the drink question, with or without the page. Rule 4 is there for the day yours does.'])}
</div><script defer src="/water.js"></script>`
