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
 'You have old enquiries with a known contact history and a sales team ready to handle replies.',
 'We segment the list, exclude closed deals and people without permission, then set up an approved follow-up. Replies stop the sequence and route to an owner.',
 'A customer replies to an old quote asking about a smaller job.','The original quote stays attached to a new sales task. Further reminders stop.',
 'Sales approves the audience and wording, checks uncertain replies and decides what to offer.',
 'Include an opted-out record, a closed deal and an interested reply in a sample list. Only the eligible record should enter the sequence.',
 'A current contact list with permission and deal status','Data review and routing',9],
 ['appointment-recovery','Appointment recovery','Give reception a clear way to fill a cancellation without promising the same time twice.','run',
 'You keep a waitlist with contact preferences. Reception can verify a cancellation and confirm a replacement.',
 'We connect the calendar, check eligibility, collect replies and flag conflicts. Clinic examples use fictional scheduling details only.',
 'Two people reply to the same opening.','Reception sees one available slot and both replies in order. A calendar change pauses the offer.',
 'Staff check availability again and confirm one booking. Clinical decisions stay outside this workflow.',
 'Use a sample calendar. Try two replies, then take the slot off the calendar before confirmation. Verify that no second booking is possible.',
 'A synced calendar, an eligible waitlist and a booking owner','Concurrent calendar updates',2]
].map(([slug,title,intro,art,fit,scope,input,output,review,test,needs,complexity,reel],i)=>({slug,title,intro,art,fit,scope,input,output,review,test,needs,complexity,reel,pilot:i>1,path:'/solutions/'+slug+'/'}))

export const services = [
 ['ai-strategy','Workflow assessment and AI strategy','Pick the first task worth changing.','discover','Follow one recent job from the first message to the final decision. Record who waited, where staff copied details and how they fixed mistakes.','You get a map of the work, a ranked shortlist and a first test. If assigning an inbox owner solves the problem, start there.','A quote sat unanswered because nobody owned the next step.','Assign a named reviewer and check the next week of open quotes before buying software.',3],
 ['ai-automation','Workflow automation','Move the details of an enquiry from the inbox to the person who owns it.','connect','We map the fields your tools share, match existing records and define when to retry. Failed updates go to a named member of staff.','You get connected tools, a record of each handoff and a way to replay a failed step safely.','An enquiry arrives twice while the CRM is unavailable.','One task appears when the connection returns. A dispatcher checks any unmatched record.',2],
 ['ai-agents','AI agents','Let a focused assistant draft an answer and show where it found it.','gears','We define the questions it may answer, the documents it can read and which actions require confirmation. We test missing and contradictory sources.','Your team gets a working assistant, sample questions and a queue for exceptions. A staff member approves sensitive replies.','A buyer asks whether a late return qualifies.','The assistant finds the return window and asks a manager to decide the exception.',0],
 ['workspace','Team workspaces','Put the current guide, examples and instructions where staff do the work.','plan','We sort approved material by role, set permissions and build reusable tasks for the team. Each source gets an owner.','You receive a shared workspace and a training exercise. A new colleague should be able to find the right version and verify an answer.','Two versions of a proposal are in circulation.','The team works from the approved copy. A reviewer checks the scope before sending.',0],
 ['custom-ai','Custom AI development','Build the missing step between an order and dispatch.','gears','We design the screen around one decision, connect the order feed and define what a person can approve, edit or reject.','You get a working tool with access controls, a decision history and a manual fallback when the feed fails.','An order email lists a different quantity from the attachment.','The manager sees both values side by side and clears the order only after checking.',1],
 ['maintenance','Maintenance and monitoring','Know which handoff failed and who can restart it.','run','We review existing workflows and website forms, trace failed runs and agree who receives each alert. Monitoring hours and escalation routes are set with your team.','You get repairs, checks for missing events and a recovery guide. We test a controlled failure before handing it over.','A scheduled report misses its usual delivery window.','The owner gets the last completed step and checks the inbox before retrying delivery.',1]
].map(([slug,title,intro,art,process,delivery,input,output,offer])=>({path:'/services/'+slug+'/',title,intro,art,process,delivery,input,output,offer}))

export const industries = [
 ['home-services','Home services','The phone rings halfway through a repair.','A technician is on a ladder. A caller leaves a postcode and asks for a visit after four.','Dispatch gets one callback with the job details. The technician can finish the repair while dispatch checks the route.','Connect the phone log, messaging account and dispatch calendar. Match calls against open jobs before creating a task.','What if the caller rings again?','Add the new details to the open callback. Route uncertain matches to dispatch and keep urgent calls on a separate staffed line.',2,[1,4,10,21]],
 ['clinics','Clinics','A cancellation at ten. An opening at eleven.','Reception confirms the cancellation and checks the short-notice list.','Eligible people can reply. Reception checks the diary and confirms one appointment.','Use a booking calendar, contact preferences and an approved messaging channel. Keep clinical details out of messages and use fictional records for testing.','What happens if the diary changes?','Pause offers and have reception reconcile the replies before confirming. The downloadable demo uses a first-yes rule. Add a staff approval step before using that pattern here.',4,[2,25,27]],
 ['real-estate','Real estate','Your next buyer writes while you’re showing a home.','A buyer wants a two-bedroom home close to the station and prefers Saturday.','The agent receives the area, budget and viewing preference together. They check the listing before confirming a time.','Connect listing records, the enquiry inbox and the agent’s calendar. Keep the original message alongside the short brief.','Can it book a viewing automatically?','The sample template can book an available time. For occupied properties, require agent confirmation and check access with the owner first.',3,[3,30]],
 ['marketing-agencies','Marketing agencies','Start Monday with a draft your analyst can check.','An account manager needs to explain why search clicks rose while visits stayed flat.','A report shows both figures for the same week. The analyst checks tracking and landing pages before suggesting a reason.','Connect Search Console, GA4 and n8n to a review inbox. Agree which properties and dates belong together.','What happens if a source is late?','Hold the affected comparison, identify the missing day and alert the analyst. A blank day should never read as zero traffic.',1,[]]
].map(([slug,title,intro,input,output,tools,question,answer,offer,reels])=>({slug,title,intro,input,output,tools,question,answer,offer,reels,path:'/industries/'+slug+'/'}))

export const guides=[
 ['first-recurring-task','Which recurring task should you automate first?','Choose a task you can recognise, repeat and check.',0,4,[
 ['Follow the last three examples','Ask the person doing the work to show you three recent jobs. For each, write down the trigger, the information they copied, where it went and who decided the job was finished. Look for the step that stayed the same.'],
 ['Separate the rule from the decision','An unanswered quote is easy to find if the date and reply status are reliable. Deciding whether to offer a discount belongs to the person handling the sale. Start by preparing a list for that person.'],
 ['Run a small comparison','For one week, keep the usual process and generate a separate draft list. Count missed replies, duplicate reminders and time spent correcting the draft. If the team spends longer checking than preparing, fix the source records first.']]],
 ['reporting-periods','How to compare GA4 and Search Console for the same week','Check the dates before you explain the numbers.',1,0,[
 ['Write the date range on the report','For a Monday review, choose a completed Monday through Sunday. Record both properties, the reporting time zones, the extraction time and any filters. If Sunday is incomplete, wait or label a shorter matching period in both sources.'],
 ['Match each figure to its source','Compare Search Console clicks with the clicks in the original property. Compare GA4 sessions with the same filtered view in Analytics. Clicks and sessions measure different events. Equal totals are a poor acceptance test.'],
 ['Check the comparison week too','If you can only use Monday through Friday, compare with the same five weekdays. Flag a missing export and check tracking changes before interpreting a drop. Send the draft to an analyst with the exceptions visible.']]],
 ['repeat-missed-calls','How to handle repeat missed calls','Keep one owner on the callback until the job is resolved.',2,1,[
 ['Separate retries from new calls','Store the call provider’s event reference. A repeated notification with the same reference should do nothing. A different call from the same number may add useful information.'],
 ['Check the open task','Match the number to an open job and check the address. If two households share a phone or the request concerns a different property, ask dispatch to separate the jobs. Keep the first request time visible.'],
 ['Test the exceptions','Replay one event, then simulate another call, an opt-out and a call after closure. Check for one open task per job and no further messages after an opt-out. Give dispatch a separate way to handle emergencies.']]]
].map(([slug,title,intro,offer,reel,sections])=>({path:'/guides/'+slug+'/',title,intro,offer,reel,sections}))
