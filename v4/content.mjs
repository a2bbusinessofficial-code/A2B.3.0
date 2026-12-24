import {sources} from './when.mjs'
// Each offer carries its own fit, boundaries and handoff into the assessment.
export const offers = [
 ['claude-team-setup','Claude for your team','Give everyone the same starting point for the questions they answer every day.','plan',
 'A colleague needs to draft a proposal, check a policy or answer a support question. You already have examples of good work and someone who can approve the source material.',
 'Bring three tasks and a small set of approved documents to a 45-minute discovery session. We set up Claude projects, access rules, reusable instructions, skills and supported integrations. You get recorded training, a playbook and a day-14 check-in.',
 'A customer asks for weekend support.','The proposal draft quotes the weekday policy, links to the source and leaves weekend coverage open for approval.',
 'A team lead checks every commitment against the current policy. Conflicting guides go back to their owner.',
 'Give a colleague a new request and only the playbook. Can they produce a draft, verify the facts and flag what needs approval?',
 'Approved guides and a workspace owner','Focused setup',0],
 ['automated-client-reporting','Automated client reporting','Have the figures ready when your analyst sits down to explain what changed.','connect',
 'Your team rebuilds the same search and traffic report for each client. The date range, properties and metrics are already agreed.',
 'We connect Search Console and Google Analytics 4 through n8n, match the reporting periods and schedule a branded draft for an internal inbox.',
 'Monday’s report covers the last complete week.','The draft puts search clicks beside site visits, with a separate comparison for each. A missing day holds the report for review.',
 'An analyst reconciles the totals and adds the explanation before sharing anything with a client.',
 'Compare a closed week against both source accounts. Then withhold one day and check that the analyst gets a warning instead of a misleading zero.',
 'Read access to both properties and a review inbox','Multiple data sources',0],
 ['missed-call-recovery','Missed call recovery','Give dispatch one callback to own, even when a customer rings three times.','gears',
 'A busy team shares a phone line and misses calls on site. Someone on duty can review incoming requests and call back.',
 'We connect one line to a callback log, agree the response, check messaging eligibility and group repeat events. Dispatch gets an alert with the available details.',
 'Two missed calls from the same number. A reply asks for a repair after four.','One open callback shows the requested time, postcode and who is handling it.',
 'Dispatch checks urgency and confirms the visit. Keep an independent route for emergencies.',
 'Simulate a missed call, a repeat, an answered call and an opt-out. Check the assigned task and confirm that blocked numbers receive no texts.',
 'Call records, messaging permissions and a dispatcher','Phone and task integration',1],
 ['lead-reactivation','Lead reactivation','Find out which open quotes still need a conversation.','discover',
 'You have a list of old enquiries, and someone in sales ready to talk when people reply.',
 'We sort the list and leave out closed deals and anyone who hasn’t agreed to hear from you. You approve the message. When someone replies, reminders stop and a person takes over.',
 'A customer replies to an old quote asking about a smaller job.','The original quote stays attached to a new sales task. Further reminders stop.',
 'Sales approves the audience and wording, checks uncertain replies and decides what to offer.',
 'Include an opted-out record, a closed deal and an interested reply in a sample list. Only the eligible record should enter the sequence.',
 'A current contact list with permission and deal status','Data review and routing',9],
 ['appointment-recovery','Appointment recovery','Give reception a clear way to fill a cancellation without promising the same time twice.','run',
 'You keep a waitlist with contact preferences. Reception can verify a cancellation and confirm a replacement.',
 'We connect your calendar and waitlist, put the replies in order and warn reception if two bookings clash.',
 'Two people reply to the same opening.','Reception sees one available slot and both replies in order. A calendar change pauses the offer.',
 'Staff check availability again and confirm one booking. Clinical decisions stay outside this workflow.',
 'Use a sample calendar. Try two replies, then take the slot off the calendar before confirmation. Verify that no second booking is possible.',
 'A synced calendar, an eligible waitlist and a booking owner','Concurrent calendar updates',2]
].map(([slug,title,intro,art,fit,scope,input,output,review,test,needs,complexity,reel],i)=>({slug,title,intro,art,fit,scope,input,output,review,test,needs,complexity,reel,pilot:i>1,path:'/solutions/'+slug+'/'}))

export const services = [
 ['ai-strategy','Workflow assessment and AI strategy','You don’t need an AI plan for everything. You need one job that’s worth changing, and proof that it is.','discover','We follow one recent job from the first message to the last decision. We note who waited, what got copied by hand and what went wrong.','A map of the work, a short list with the best idea first and one small test. If you only need someone to own the inbox, we’ll say so.','A quote sat unanswered because nobody owned the next step.','Assign a named reviewer and check the next week of open quotes before buying software.',3],
 ['ai-automation','Workflow automation','We connect the tools you already use, so an enquiry reaches the right person without anyone copying it across.','connect','We match the details your tools share and check for records you already have. If an update fails, a named person hears about it.','Connected tools, a record of what moved where and a safe way to run a failed step again.','An enquiry arrives twice while the CRM is unavailable.','One task appears when the connection returns. A dispatcher checks any unmatched record.',2],
 ['ai-agents','AI agents','It reads your documents, drafts the answer and points to the page it came from. Your team decides what gets sent.','gears','Together we choose the questions it can answer, the documents it can read and what needs a yes from a person. Then we test it with missing and conflicting documents.','A working assistant, sample questions to practise with and one place for anything it isn’t sure about.','A buyer asks whether a late return qualifies.','The assistant finds the return window and asks a manager to decide the exception.',0],
 ['workspace','Team workspaces','Your guides, examples and instructions in one place, so nobody has to ask which file is the latest.','plan','We sort your approved documents, decide who sees what and set up the tasks your team repeats. Every document gets an owner.','A shared workspace and a training exercise. The test: can a new colleague find the right version without asking anyone?','Two versions of a proposal are in circulation.','The team works from the approved copy. A reviewer checks the scope before sending.',0],
 ['custom-ai','Custom AI development','Some jobs don’t fit any app. We build a small tool around the one decision your team makes all day.','gears','We design one screen for one decision, connect it to your information and agree what a person can approve, change or refuse.','A working tool, a record of who decided what and a manual way to carry on if the connection drops.','An order email lists a different quantity from the attachment.','The manager sees both values side by side and clears the order only after checking.',1],
 ['maintenance','Maintenance and monitoring','We fix the automations you already have, then make sure the right person hears when one stops.','run','We check your existing automations and website forms, find out why they fail and agree who gets each alert, and during which hours.','The repairs, alerts when something goes missing and a guide for fixing it. We break it on purpose once, to prove the alert works.','A scheduled report misses its usual delivery window.','The owner gets the last completed step and checks the inbox before retrying delivery.',1]
].map(([slug,title,intro,art,process,delivery,input,output,offer])=>({path:'/services/'+slug+'/',title,intro,art,process,delivery,input,output,offer}))

export const industries = [
 ['home-services','Home services','The phone rings halfway through a repair.','A technician is on a ladder. A caller leaves a postcode and asks for a visit after four.','Dispatch gets one callback with the job details. The technician can finish the repair while dispatch checks the route.','Your phone log, messaging account and dispatch calendar. Each call is checked against open jobs first, so nobody gets two callbacks.','What if the caller rings again?','Add the new details to the open callback. Route uncertain matches to dispatch and keep urgent calls on a separate staffed line.',2,[1,4,10,21]],
 ['clinics','Clinics','A cancellation at ten. An opening at eleven.','Reception confirms the cancellation and checks the short-notice list.','Eligible people can reply. Reception checks the diary and confirms one appointment.','Your booking calendar, contact preferences and an approved way to message people. Clinical details stay out of it.','What happens if the diary changes?','Pause offers and have reception reconcile the replies before confirming. The downloadable demo uses a first-yes rule. Add a staff approval step before using that pattern here.',4,[2,25,27]],
 ['real-estate','Real estate','Your next buyer writes while you’re showing a home.','A buyer wants a two-bedroom home close to the station and prefers Saturday.','The agent receives the area, budget and viewing preference together. They check the listing before confirming a time.','Your listings, enquiry inbox and the agent’s calendar. The buyer’s own message stays beside the short brief.','Can it book a viewing automatically?','The sample template can book an available time. For occupied properties, require agent confirmation and check access with the owner first.',3,[3,30]],
 ['marketing-agencies','Marketing agencies','Start Monday with a draft your analyst can check.','An account manager needs to explain why search clicks rose while visits stayed flat.','A report shows both figures for the same week. The analyst checks tracking and landing pages before suggesting a reason.','Search Console, Google Analytics 4 and the inbox where your analyst checks the draft. We agree the dates and websites first.','What happens if a source is late?','Hold the affected comparison, identify the missing day and alert the analyst. A blank day should never read as zero traffic.',1,[]],
 // These two have their own page design in journey.mjs.
 ['property-managers','Property managers','Tenants write at all hours. You open one list where every request is sorted, has a reply drafted and is ready for your yes.','Water is coming through a kitchen ceiling at ten past seven. Three more tenants write before lunch.','The leak goes straight to the on-call line. The other messages wait in one list, each with a drafted reply.','','Is a second message about the same leak a new job?','No. It joins the first request, so the manager sees one job with both messages.',2,[]],
 ['wedding-venues','Wedding venues','Couples write to you while you’re hosting someone else’s big day. You come back to replies in your voice, ready to send.','A couple asks about a June date on Saturday night, while the owner is hosting another wedding.','The reply is drafted with the venue’s own price and two tour times. The owner reads it and presses send.','','What if a couple asks for a discount?','That message is left for the owner, with the whole conversation beside it.',3,[]]
].map(([slug,title,intro,input,output,tools,question,answer,offer,reels])=>({slug,title,intro,input,output,tools,question,answer,offer,reels,path:'/industries/'+slug+'/'}))

const guideSources={
 'first-recurring-task':'Once the task runs by itself, decide who hears about it when a run fails. '+sources.n8nErrors+' shows how to set that up.',
 'reporting-periods':'Clicks and sessions are counted in different ways, so the two totals won’t match. '+sources.google+' explains why.',
 'repeat-missed-calls':'How a provider retries a notification is set in its own system. '+sources.twilio+' lists the retry settings and headers.'
}
export const guides=[
 ['first-recurring-task','Which recurring task should you automate first?','Choose a task you can recognise, repeat and check.',0,4,[
 ['Follow the last three examples','Ask the person doing the work to show you three recent jobs. For each, write down the trigger, the information they copied, where it went and who decided the job was finished. Look for the step that stayed the same.'],
 ['Separate the rule from the decision','An unanswered quote is easy to find if the date and reply status are reliable. Deciding whether to offer a discount belongs to the person handling the sale. Start by preparing a list for that person.'],
 ['Run a small comparison','For one week, keep the usual process and generate a separate draft list. Count missed replies, duplicate reminders and time spent correcting the draft. If the team spends longer checking than preparing, fix the source records first.']]],
 ['reporting-periods','How to compare GA4 and Search Console for the same week','Check the dates before you explain the numbers.',1,0,[
 ['Write the date range on the report','For a Monday review, choose a completed Monday through Sunday. Record both properties, the reporting time zones, the extraction time and any filters. Search Console reports in Pacific Time by default and you can’t change it. In Analytics you choose the time zone. If Sunday is incomplete, wait or label a shorter matching period in both sources.'],
 ['Match each figure to its source','Compare Search Console clicks with the clicks in the original property. Compare GA4 sessions with the same filtered view in Analytics. Clicks and sessions measure different events. Equal totals are a poor acceptance test.'],
 ['Check the comparison week too','If you can only use Monday through Friday, compare with the same five weekdays. Flag a missing export and check tracking changes before interpreting a drop. Send the draft to an analyst with the exceptions visible.']]],
 ['repeat-missed-calls','How to handle repeat missed calls','Keep one owner on the callback until the job is resolved.',2,1,[
 ['Separate retries from new calls','Store the call provider’s event reference. A repeated notification with the same reference should do nothing. Twilio, for example, marks its retries with a header called I-Twilio-Idempotency-Token. A different call from the same number may add useful information.'],
 ['Check the open task','Match the number to an open job and check the address. If two households share a phone or the request concerns a different property, ask dispatch to separate the jobs. Keep the first request time visible.'],
 ['Test the exceptions','Replay one event, then simulate another call, an opt-out and a call after closure. Check for one open task per job and no further messages after an opt-out. Give dispatch a separate way to handle emergencies.']]]
].map(([slug,title,intro,offer,reel,sections])=>({path:'/guides/'+slug+'/',title,intro,offer,reel,sections,source:guideSources[slug]}))
