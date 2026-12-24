// When each free workflow fits and when to skip it, in reel order. One line per workflow: use it when | skip it when.
const lines=`An HVAC company misses calls while its technicians are on a job, and those callers ring someone else|Someone answers every call already, or you need cover for real emergencies. Keep a staffed line for those
A dental practice keeps a waitlist but fills cancelled slots by ringing people one at a time|You have no waitlist, or patients haven’t agreed to be texted
A real estate agent gets buyer leads faster than they can match homes and check a calendar|Your listings aren’t kept in one up-to-date place
A roofer sends quotes and rarely finds the time to ask whether the customer decided|You send only a few quotes a month and already ring each customer
An auto repair shop does good work but forgets to ask for reviews|You only want to ask happy customers. This sends the review link to everyone eligible
A chiropractor’s front desk spends the day before ringing round to confirm visits|Your booking software already sends reminders and records the replies
A med spa loses clients after one missed visit because nobody rebooks them|Your open times aren’t available online for the workflow to read
An electrician finds out about unpaid invoices only at the end of the month|Your accounting software already chases unpaid balances
An HVAC company has past customers it hasn’t spoken to since last season|Your list is old or you can’t show that people agreed to texts
A plumber does the day’s totals at the kitchen table every evening|Your jobs, payments and calls aren’t recorded in Google Sheets or somewhere it can read
A plumber gets missed calls and photos of leaks while both hands are busy|You want software to diagnose the photo. This passes it to a person
A med spa needs to fill a cancelled slot quickly without booking two people into it|You prefer to choose who gets the opening yourself
A law firm loses enquiries because nobody replies until the next morning|You want it to give legal advice. It only asks two questions and offers a time
A landscaper’s quotes go quiet and a photo of similar work would help the customer picture it|You don’t have photos you’re allowed to share
A cleaning company wants more reviews without texting people while the cleaner is still there|Jobs aren’t marked as finished in your records
A vet’s reception team rings owners to confirm each pet’s appointment|You see only a few booked patients a day
A personal trainer has clients who miss two sessions and then drift away|You’d rather ring them. A call from their trainer may work better
A kitchen contractor waits weeks for stage payments because the invoice goes out late|Your contracts don’t have clear stages that the customer signs off
A pest control company treats the same homes each ant season but waits for them to call|You don’t know who came to you last season
A restaurant owner with several locations collects closing figures from different messages|You run one location and see the figures yourself
A roofer misses inspection requests while up on a roof|You can’t keep the three inspection links up to date
A barber shop has walk-ins who leave because they can’t tell how long the wait is|You work by appointment only
A solar installer types out the same rough estimate for every new enquiry|You need a final quote. An installer still has to check the numbers
A kitchen remodeler sends detailed quotes and hears nothing for days|You already follow up on every quote within two days
A dental practice wants reviews from patients while the visit is still fresh|Patients haven’t agreed to receive this kind of message
A physio clinic has patients who miss sessions or arrive without doing their exercises|Your staff haven’t approved the exercise links. The workflow never writes instructions
A dental clinic has patients who are nearly due for a check-up and haven’t booked|Your booking system already recalls patients
An accountant finishes the work and then waits to be paid|You bill clients on a fixed monthly plan
A pool company opens the same pools each spring and wants the diary full early|You’re already fully booked for opening season
An estate agency manager starts each day by asking who has viewings and who needs a reply|Your property software already sends this report
A bakery answers the same question about opening hours all day on WhatsApp and Instagram|Most of your messages are custom orders. Those need a person
A hair salon gets price questions on Instagram while everyone is with a client|You quote a price only after seeing the client’s hair
A gym collects trial sign-ups and nobody replies until the next day|You don’t collect permission to text on the sign-up form
A café runs out of oat milk because nobody counted the crates|Your till doesn’t record each drink sold
A shop owner retypes supplier invoices from email into a spreadsheet|Most of your invoices are scans or photos. Those go to manual review
A restaurant manager messages the whole team one by one when someone calls in sick|You want shifts filled without a manager’s approval. This always asks one
A driving school has learners who start a booking and don’t finish it|You take bookings by phone only
A restaurant holds guest birthdays and never uses them|Guests gave you the date for another reason and haven’t agreed to offers`.split('\n').map(line=>line.split('|'))
// Staff-only texts: evening summary, closing reports, shift cover.
const staffOnly=['10','20','36']
const out=(url,text)=>`<a href="${url}" target="_blank" rel="noopener">${text}</a>`
export const sources={
 fcc:out('https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts','FCC’s guide to calls and texts'),
 pecr:out('https://www.legislation.gov.uk/uksi/2003/2426/regulation/22','regulation 22 of the UK’s electronic marketing rules'),
 n8nImport:out('https://docs.n8n.io/build/manage-workflows/export-and-import','n8n’s import guide'),
 n8nErrors:out('https://docs.n8n.io/build/flow-logic/handle-errors-gracefully','n8n’s guide to handling errors'),
 google:out('https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console','Google’s guide to using both tools'),
 twilio:out('https://www.twilio.com/docs/usage/webhooks/webhooks-connection-overrides','Twilio’s webhook documentation')
}
export function when(w){
 const [use,skip]=lines[w.id-1]
 return `<strong>Use it when:</strong> ${use[0].toLowerCase()+use.slice(1)}.<br><strong>Skip it when:</strong> ${skip[0].toLowerCase()+skip.slice(1)}.`
}
export const textsCustomers=w=>w.tools.includes('Twilio')&&!staffOnly.includes(w.id)
export const texting=`In the US, commercial texts need the customer’s written consent, and people can opt out at any time. See the ${sources.fcc}. In the UK, check ${sources.pecr} before you send marketing texts. Ask a lawyer if you’re unsure.`
if(lines.length!==38||lines.some(x=>x.length!==2))throw Error('Each workflow needs a use and a skip line')
