import {readFileSync} from 'node:fs'
import {basename} from 'node:path'

// Keep the reel-specific promises and test cases together.
const copy = `Reply to a missed HVAC call|Route a repair request to a booking link and flag urgent words for the on-call technician.|Try a missed call and a routine repair reply. Check the urgent route separately with a test number. Never rely on keywords for emergency cover.
Fill a dental cancellation|Offer an opening to eligible waitlist members, using a short-notice list for slots less than two hours away.|Send two fictional YES replies. Check who gets the slot and how the second response is handled.
Arrange a property viewing|Match area and budget against listings and check the agent’s calendar before confirming.|Try two buyers for one time. Check both the reservation and the calendar.
Follow up on a roofing quote|Check for a reply after 48 hours and route price questions to the roofer.|Reply before the reminder and check it stops. Try a request to follow up next week.
Request an auto repair review|Send the review link to everyone eligible and alert the owner to low scores.|Compare a score of two with five. Both customers should get the link.
Confirm tomorrow’s chiropractic visits|Handle confirmation or rescheduling replies and flag unanswered reminders at 5 pm.|Try C, R and no response with fictional bookings.
Rebook a missed med spa visit|Offer this week’s available times and use a deposit link for repeat misses.|Test an empty calendar and a second missed visit with a dummy deposit link.
Check unpaid electrical invoices|Check balances on days seven and fourteen and email a list of calls for the owner.|Record payment between checks. Confirm the paid invoice drops out.
Reconnect with seasonal HVAC customers|Limit April outreach to 20 texts a day and check availability before a later offer.|Load 21 fictional eligible records. Confirm the cap and test an opt-out.
Get a plumber’s evening summary|At 6 pm, text the owner the jobs, payments, missed calls and next day’s first visit.|Duplicate a payment row and leave tomorrow empty. Check the total and the missing visit.
Route plumbing calls and photos|Sort repair and quote replies and pass images to the plumber for a manual response.|Send a sample photo with a caption. Check handset access and keep a staffed emergency line.
Offer a med spa opening|Reserve a cancellation for the first eligible person who replies YES.|Simulate two replies and a stale opening. Check the diary separately.
Arrange a law firm intake call|Ask two intake questions and offer a consultation time.|Use a fictional enquiry and an occupied slot. Keep legal advice with a qualified person.
Send a landscaping example after a quote|Match a project photo to an unanswered quote and ask one follow-up question.|Use a licensed image and test a reply before the 72-hour check.
Request a review after a clean|Wait for the job to finish and the customer’s expected return home before texting.|Cancel a sample job and check it receives no request.
Confirm a vet appointment|Include the pet’s name and let owners confirm or ask for alternatives.|Try replies 1 and 2 for two pets sharing a number.
Rebook a personal training session|Offer three times the morning after a second missed session.|Check a first miss, a second miss and a week with fewer than three openings.
Send a kitchen project invoice|Send a hosted invoice at stage approval and remind once if unpaid after 72 hours.|Replay a sign-off and void the invoice before the reminder.
Invite pest control customers back|Invite eligible customers from last ant season once in May.|Add a current booking and check it suppresses the invitation.
Combine restaurant closing reports|Send one 9 pm summary across locations and identify missing returns.|Leave one branch blank and give another zero sales. Confirm the distinction.
Offer roofing inspection times|Reply to missed calls with three inspection links and route urgent replies.|Check all three manually maintained links and an opted-out caller. Keep one copy of these routes.
Notify barber shop walk-ins|Alert a customer once when three or fewer cuts remain ahead of them.|Move a ticket from fourth to third and repeat the update.
Prepare a solar enquiry estimate|Use roof area and the electricity bill for an illustrative estimate and offer a call.|Replace the sample rates and test invalid inputs. Have an installer verify the estimate.
Follow up on a kitchen quote|Invite questions after 48 hours if the quote is still open and unanswered.|Sync a reply before the check. Test the 72-hour cutoff.
Send a dental review link|Send one review invitation after checkout that evening.|Use two fictional visits for the same person and check for one message.
Send a physio appointment reminder|Send tomorrow’s time with an existing staff-approved exercise link and a change option.|Use fictional details and a missing link. Staff supply all instructions.
Offer dental check-up times|Check for an existing booking five months after a visit before offering three times.|Try an existing appointment and a calendar with too few slots.
Follow up on accounting invoices|Send a hosted invoice at completion and check for payment before two reminders.|Void one invoice and pay another before the next check.
Schedule pool openings|Invite last autumn’s customers four weeks before the season starts.|Set the opening date and remove past slots from the sample diary.
Prepare an estate agency morning brief|Email each agent their viewings, leads and unresolved buyer questions at 8 am.|Cancel a viewing and leave a question open across two days.
Answer bakery opening hours|Answer routine WhatsApp and Instagram questions and email the owner anything unfamiliar.|Replace the sample opening times. Ask about a special order and check the owner’s inbox.
Reply to salon enquiries on Instagram|Send a private reply with prices and a booking link after a comment or direct message.|Replace prices and test an expired appointment. Check for duplicate replies.
Offer a gym trial class|Save a sign-up and send an available trial or a link to the timetable.|Replay a sign-up and try one without SMS permission.
Reorder café oat milk|Deduct stock per drink and ask the owner before ordering below two crates.|Check exactly two crates, then one less. Decline the order and check the supplier receives nothing.
File shop invoices from email|Save PDF attachments to Drive, log labelled totals in Sheets and email uncertain cases for review.|Compare a text PDF with a scan. Scans require manual review.
Cover a restaurant shift|Hold a shift for the first eligible reply and ask a manager to approve.|Try two replies and decline the first hold. Check the rota.
Resume a driving lesson booking|Send one private link after an hour if the lesson is still available.|Close a draft before the check and take another lesson off the calendar.
Invite guests for a birthday dessert|Send a reservation link to opted-in guests on the first day of their birthday month.|Replace the reservation link. Test a withdrawal and a repeated monthly run.`.split('\n')

const root='../Company Knowledge/03_plans/website/'
const plan=readFileSync(root+'website-seo-aeo-strategy.md','utf8')
export const workflows=[...plan.matchAll(/^\|(\d\d)\|(\/workflows\/[^|]+)\|.*?\]\(([^)]+\.json)\)/gm)].map(([,id,path,source],index)=>{
 const data=JSON.parse(readFileSync(root+source,'utf8').replace(/^\uFEFF/,''))
 if (+id!==index+1 || data.active || data.nodes.some(n=>n.credentials) || data.pinData && Object.keys(data.pinData).length || !data.nodes.some(n=>n.type.endsWith('stickyNote'))) throw Error('Review export '+id)
 const file=basename(source)
 const keyword=file.replace(/^\d+-/,'').split('-')[0]
 const trade=path.slice(15+keyword.length,-1).replaceAll('-',' ')
 const [title,intro,test]=copy[index].split('|')
 const tools={postgres:'PostgreSQL',googleSheets:'Google Sheets',googleCalendar:'Google Calendar',googleDrive:'Google Drive',twilio:'Twilio',emailSend:'SMTP email',emailReadImap:'IMAP inbox',webhook:'verified event feed'}
 const stack=new Set(data.nodes.map(n=>tools[n.type.split('.').pop()]).filter(Boolean))
 if(+id===31)stack.add('WhatsApp')
 if([31,32].includes(+id))stack.add('Instagram')
 return {id,path,file,keyword,trade,title,intro,test,tools:[...stack].join(', '),data:{...data,active:false}}
})
if(workflows.length!==copy.length)throw Error('Incomplete reel map')

