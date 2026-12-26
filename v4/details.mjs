// What each workflow really does, read from its file: the texts it sends, its timings and where it falls short.
// Keep this in step with the exports. Each entry is [heading, ...paragraphs]; text() shows a message the file sends.
const text=t=>({text:t})
export const details={
'01':[
 ['What does the caller get?',text('Sorry we missed your call to Cool Air HVAC. How can we help?'),'If they reply about a repair or a price, they get your booking link once: “Thanks, we can help. Pick a time that suits you.” Anything they text later goes to the owner. Someone who rings again within an hour doesn’t get a second text.'],
 ['How does it spot an urgent reply?','It looks for 20 words and phrases, such as “no heat”, “leak”, “smoke”, “gas” and “baby”. One match rings the technician on duty, reads the message out loud and sends it to them as a text. The customer hears that you’re calling the technician. That message mentions 911, so change it if you’re outside the US.'],
 ['Which replies does it get wrong?','“How much is a gas furnace?” rings the technician, because “gas” is checked before price. A real emergency described in other words only gets the booking link. Edit the word lists in the “Decide what to do” step.','It sends nothing when someone replies STOP, but leave Twilio’s own opt-out handling on too.'],
 ['What if a text can’t be sent?','The owner gets a text with the caller’s number, so they can ring back. This happens with landlines, which can’t receive texts.','Downloaded this before 26 December 2026? Get it again. The older file tried to send the booking link to people who replied STOP. The <a href="/guides/missed-call-text-back-automation/">missed call text back guide</a> covers setup, costs and testing.']],
'21':[
 ['What does the homeowner get?',text('Sorry I missed you, I’m on a roof. Here are three inspection times, tap one. Tue 9 AM [link] Wed 1 PM [link] Thu 3 PM [link]'),'They can book without waiting for you to come down.'],
 ['How is it different from the HVAC version?','The <a href="/workflows/01-callback-hvac/">HVAC workflow</a> asks how it can help first. This one offers three times straight away. Its urgent list is about roofs, with words like “leak”, “drip”, “tarp” and “collapsed”. Both ignore STOP and similar replies.'],
 ['Who keeps the three times current?','You do. They’re typed into the Settings step, so Tuesday 9 AM is still offered on Wednesday until you change it. Two people can also tap the same time, so your booking page has to refuse the second one.'],
 ['Why does it need a relay?','A relay is a small service between Twilio and n8n. It checks that each request really came from Twilio, then answers Twilio during the call. If you don’t have a developer to set one up, start with the HVAC version, which connects to Twilio directly.']],
'15':[
 ['What does the customer get?',text('Hope you love coming home to it. Got thirty seconds to tell others? [review link]')],
 ['Why does it wait until they’re home?','Each job has two times: when your team finished and when the customer expects to be back. The text goes out after the later one. If you finish at 2 pm and they’re home at 5:30, it sends at about 5:30.'],
 ['When does it send nothing?','It skips cancelled jobs, people who haven’t agreed to texts and anyone already asked about that job. It also gives up two hours after the later time. If a 2 pm finish only reaches your records the next morning, that customer never gets a request.'],
 ['Does it only ask happy customers?','No. Everyone eligible gets the same link. Read any complaint before you reply, and don’t expect this to hide it.']],
'25':[
 ['What does the patient get?',text('Thanks for coming in today. How did we do? Tap here to leave a review: [review link]'),'It never mentions the treatment.'],
 ['Why 6 pm?','By then most visits are checked out. It looks again every five minutes until just before 10 pm, so a late checkout is still included. Nothing goes out the next day.'],
 ['Could one patient be asked twice?','Two visits on the same day bring one text. A check-up on Monday and a filling on Thursday bring two, one each evening. If that feels like too many, ask us or a developer to add a longer gap.'],
 ['What should you keep out of the table?','Names and treatments. The file needs only a visit number, a patient number, a phone number, the checkout time and your review link. Limit who can open it, and decide how long you keep it.']],
'16':[
 ['What does the owner get?',text('Biscuit’s check-up is tomorrow at 10:30 AM. Reply 1 to confirm or 2 to change it.'),'Reply 1 and they’re told Biscuit is confirmed. Reply 2 and they get up to three other times, each with its own link. The first booking stays until they pick a new one.'],
 ['When does the reminder go out?','Once, between 6 and 8 pm the evening before. Replies count until midnight.'],
 ['What about two pets on one number?','If both are booked for the same day, neither gets a reminder. A reply of 1 couldn’t show which pet it meant. Reception should ring those owners.'],
 ['Who follows up on a 2?','Your team. If there are no free times, the owner is asked to call. Check the change requests each evening, because the old slot is still held.']],
'26':[
 ['What does the patient get?',text('See you tomorrow at 10:00 AM. Tonight: [exercise] Video: [link] Tap to move your time: [link]')],
 ['Who writes the exercise?','Your physio. The workflow copies the instruction and video your staff saved for that session. It never writes or chooses one.'],
 ['Which patients get no reminder?','Anyone whose session is missing the exercise, the video or the change link. It sends nothing at all, even though the time is known. Check tomorrow’s list for gaps before 6 pm, when the texts start.'],
 ['What if the session moves?','If the new time is also tomorrow, the patient gets a fresh reminder that evening, up to about 10 pm. Mark cancelled sessions as not booked, or they’ll be reminded about a visit that isn’t happening.']],
'17':[
 ['What does the client get?',text('Missed you! Here are three slots this week. Pick one and I’ll go easy on you. Thu 7:00 AM [link] / Fri 6:00 PM [link] / Sat 9:00 AM [link]')],
 ['What counts as drifting away?','Two missed sessions within 30 days. The text goes out between 8 am and noon on the day after the second one. A third miss in that time doesn’t send another, so ring that client yourself.'],
 ['Who does it leave alone?','Clients who’ve trained since, already have a session booked or haven’t agreed to texts.'],
 ['What if your week is nearly full?','It needs three open times before Monday. With two, it sends nothing. A client who misses on Saturday would be texted on Sunday, when there’s rarely that much left, so check your weekend misses by hand.']],
'27':[
 ['What does the patient get?',text('Hi Sam, your check-up is due next month. Tap a time: [three dates and times, each with a link]')],
 ['How does it pick the month?','It works on a six-month recall. A patient seen on 10 January is texted on 10 June and offered the first three open times in July. It runs once a day at 10 am.'],
 ['What if July is already full?','It tries again every day until the end of June, then stops. It never sends one or two times on their own. Look at the unsent list in the last week of each month and ring those patients.'],
 ['Who shouldn’t be on this list?','Patients your clinicians want to see sooner. The five-month wait is fixed in the file, so someone on a three-month recall would hear from you too late.']],
'18':[
 ['What does the customer get?',text('Thanks for signing off. Here is your halfway kitchen invoice. Tap to pay: [invoice link]'),'The stage changes with the job: deposit, halfway or final.'],
 ['What sets it off?','The customer’s sign-off, sent from your job or billing system. The invoice goes out straight away. Signing off the same stage twice doesn’t send it twice.'],
 ['How often does it chase?','Once, after 72 hours, if the invoice is still open. After that it’s quiet, so ring anyone who still hasn’t paid.'],
 ['How could it chase someone who has paid?','It only knows what your billing system tells it. If the payment arrives there late, the reminder still goes out. Compare the two lists before you turn reminders on.']],
'28':[
 ['What does the client get?',text('Your work is complete. View your invoice and pay here: [invoice link]'),'The last reminder is softer: “Just checking in on your outstanding invoice. Please reply with any questions or pay here.”'],
 ['When do the reminders go out?','The first is 72 hours after the invoice, and the second is seven days after that. For work finished on the 1st, that’s the 4th and the 11th. Paying or cancelling the invoice stops both.'],
 ['Can it text late at night?','Yes. There’s no quiet time in the file. Mark a job complete at 11 pm and the invoice, and later the reminder, go out at about 11 pm. Finish jobs in office hours or add a time check first.'],
 ['Who answers the replies?','A person has to. The second reminder asks for questions, but the workflow doesn’t read replies. Use a number your team checks.']],
'19':[
 ['What does the customer get?',text('Ant season starts in a few weeks. Want your treatment booked before they show up? [booking link]'),'It doesn’t say who it’s from. Add your business name before you use it.'],
 ['Who gets invited?','People you treated for ants last year who haven’t booked this year, once each spring. Someone last treated two years ago isn’t included.'],
 ['How many texts go out at once?','All of them. It runs at 10 am every day in May, so on 1 May it texts your whole list. If you have 300 customers and two vans, split the list first. The <a href="/workflows/09-revive-hvac/">HVAC version</a> stops at 20 a day.'],
 ['What if your ants come earlier?','Change the month in two places: the schedule and the database step. If you change only one, nothing is sent.']],
'29':[
 ['What does the customer get?',text('Hi, it’s Danny. Pool season starts Apr 01. Want your opening clean booked? Pick a free day: [up to three days, each with a link]'),'Danny is a sample name. Change it in the database step.'],
 ['When does it start?','Four weeks before the opening date you set. For 1 April, that’s 4 March at 10 am. You enter a new date each year.'],
 ['Who gets invited?','Customers whose pool you closed last autumn and who haven’t booked an opening yet. Each gets one invitation a year.'],
 ['What happens if everyone picks the same day?','Everyone texted that morning sees the same three days. With 100 customers, those fill quickly and later taps find them gone. Make sure the booking page shows other free days, or invite people in smaller groups.']],
'24':[
 ['What does the customer get?',text('Anything in the quote I can explain? No question is too small.'),'There’s no link and no name in it. Add your name, or they may not know who’s asking.'],
 ['When does it ask?','Once, 48 hours after you send the quote. A quote sent at 9 pm gets its question at 9 pm, so watch when you send them.'],
 ['When does it stay quiet?','When the customer has replied, or the quote is accepted, declined or out of date. It also skips quotes more than 72 hours old, so switching it on won’t text your old quotes.'],
 ['What if they rang you instead?','Record it. The workflow can’t hear a phone call. If nobody marks the quote as answered, the customer is asked about something you’ve already discussed.']],
'37':[
 ['What does the learner get?',text('Looks like you didn’t finish booking. Tuesday Mar 09 04:00 PM is still free. Tap to finish: [private link]'),'The link takes them back to the lesson they picked, so they don’t start again.'],
 ['When does it go out?','About an hour after they stop, and only once for each attempt. If your system was down and more than 75 minutes have passed, it stays quiet.'],
 ['What stops the text?','Finishing the booking, cancelling it, or someone else taking the lesson. Your booking page has to report each of these. If it doesn’t report a finished booking, a learner who has already booked gets this text.'],
 ['Does it work at any hour?','Yes, and that may be a problem. Someone who leaves the form at 11 pm is texted at midnight. Many learners are teenagers, so ask a developer to add quiet hours before you use it.']],
'38':[
 ['What does the guest get?',text('Happy birthday month! Dessert is on us. Tap to book a table: [reservation link]'),'The offer is written into the file. Change the wording if you don’t want to give away a dessert, and add your restaurant’s name.'],
 ['When does it go out?','At 10 am on the first of the month, to everyone with a birthday that month. Each guest gets it once a year.'],
 ['What if someone joins mid-month?','A guest who signs up on 3 May with a May birthday waits until next year. Have your staff offer the dessert in person instead.'],
 ['What do you need to ask guests?','Their birthday month, their phone number and separate permission for offers. You don’t need the day or the year. When someone withdraws permission, send that change to the workflow so it stops.']],
'33':[
 ['What does the new lead get?',text('Hi Mike, welcome! Your free week starts now. Beginner Spin on Tue Mar 09 6:00 PM? Tap to book: [link]'),'The free week is part of the sample text. Take it out if you don’t offer one.'],
 ['Which class does it suggest?','The earliest trial class tomorrow. If there’s none, it offers the next one within seven days. If the week is empty, it sends a link to your timetable.'],
 ['What about people who don’t tick the SMS box?','They’re saved in your list, but no text goes out. Someone at the gym has to email or ring them.'],
 ['Can one person get two texts?','Yes, if they fill in the form twice and your form gives each entry a new number. The file spots a repeated entry, not a repeated person.']],
'20':[
 ['What does the owner get?',text('Harbour / Ana: 64 tables, 3120 takings, 3 no-shows, 45 refunded, 2 new reviews. Dishwasher leaking. Mill Road / Tom: MISSING REPORT'),'There’s one line for each restaurant, with the manager’s name so you know who to ring. These figures are made up.'],
 ['What’s the difference between zero and missing?','A quiet day shows zeros. A restaurant that sent nothing shows MISSING REPORT. If a manager forgets, you’ll see it that night instead of assuming a bad day.'],
 ['What if a report arrives at 9:15?','It’s too late for that night. The text goes out once at 9 pm and isn’t sent again. Set your managers an earlier deadline, such as 8:45.'],
 ['Does it add up the totals?','No. It lists each restaurant separately and doesn’t compare the figures with your till or bank. Text over 1,500 characters is cut short, so ask managers to keep notes brief.']],
'23':[
 ['What does the customer get?',text('Rough monthly electricity savings for 30 m²: USD 56 to 94. Actual savings depend on shade and tariff. Book a call: [link]'),'That’s what the sample settings give for a 30 m² roof and a $150 bill.'],
 ['How does it work out the savings?','It estimates the size of system the roof could hold, then a low and a high month of power. It multiplies those by your price per unit. The result can’t be more than the part of the bill that changes with use.'],
 ['What does the estimate leave out?','The cost of the system, finance and any payment for power sent back to the grid. It doesn’t know which way the roof faces either.'],
 ['What must you change first?','All the rates. The file uses a price of $0.20 per unit and a $15 fixed charge as examples. Ask your installer to check the output figures for your area, because a wrong number here goes straight to a customer. For the UK, change the currency too.']]
}
const show=x=>x.text?`<blockquote class="sms">${x.text}</blockquote>`:`<p>${x}</p>`
export const detail=w=>(details[w.id]||[]).map(([title,...parts])=>`<section class="slice"><h2>${title}</h2><div>${parts.map(show).join('')}</div></section>`).join('')
// 01 and 21 were run in n8n with pretend calls on 24 and 25 December 2026. The rest have only been imported.
export const tested=w=>['01','21'].includes(w.id)?'We ran this one in n8n with pretend calls. No real calls or texts were sent.':'We’ve checked that it imports into n8n, but haven’t run it with live accounts.'
const plain={PostgreSQL:'a PostgreSQL database','verified event feed':'a way for your other systems to send updates to n8n (a webhook)','IMAP inbox':'an email inbox n8n can read','SMTP email':'an email account to send from'}
export const needs=w=>new Intl.ListFormat('en',{type:'conjunction'}).format(w.tools.split(', ').map(t=>plain[t]||t).sort((a,b)=>a.length-b.length))
