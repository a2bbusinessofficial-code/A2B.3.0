# Website 4.0 log

- 2026-12-27 | Contact page is now only the form, on the first screen of phones and laptops ([enquiry.mjs](enquiry.mjs), [spacing.css](spacing.css)). Rahul found "Show us one job, reply within 24 hours" weak. Headline: "Give us the job your team hates"; button: "Tell me what you'd build"; phone button on every page: "Give us the job you hate". The 24 hour line is gone from the buttons, contact page and footer; it stays on the thank-you page and the free sample offers. FAQ moved off this page (it is on `/faq/`). [enquiry.test.mjs](enquiry.test.mjs) checks the form stays on the first screen. All ten tests pass. Published as `dbd80ab` on Rahul's yes, on top of `00878cc`; the privacy line, mail pictures and `/water/` stay unpublished.
- 2026-12-27 | Case study videos fit a laptop screen ([show.css](show.css)): from 1000 px wide, the text sits beside the video, on the list and on each case page. Checked at 1024 to 1920 wide; the phone view is unchanged. Published as `00878cc`: the live styles plus only these rules, because the contact form redesign in this folder was unfinished.
- 2026-12-27 | Case study videos start on one click ([site.js](site.js)). YouTube's player now loads behind the cover first, on hover or on screen, and the cover stays with a loading ring until the film runs. Before, YouTube's own play button showed for about 3 seconds. Rahul wants the films kept on YouTube, so no self-hosted copies. Cookie page wording updated to match. All ten tests pass; not checked on a real iPhone. Published as `c3c8edf`, then `ecc87e4` for a fix found on the live check: commands sent before YouTube says it is ready break its player.
- 2026-12-26 | Case study videos redesigned after Rahul's feedback ([cases.mjs](cases.mjs), [show.css](show.css), [site.js](site.js)): three designed covers ([covers.html](covers/covers.html)), a white play button, the length in the corner, and full-width players on the case studies page and on each case page. They play in place, one at a time. His first review rejected a "Watch with sound" bar and covers cut from video frames. New share pictures. All ten tests pass. Published as `5a0bf4a`, the four case study pages and their files only; the privacy line, mail pictures and `/water/` stay unpublished.
- 2026-12-26 | Added six `images/mail-*` pictures for the form reply email and one privacy line about it ([build.mjs](build.mjs)). All ten tests pass. Not published: ready on the local branch `form-reply-email`.
- 2026-12-26 | Homepage now carries `WebSite` data with the name "A2B AI Technologies" ([build.mjs](build.mjs)), so Google can show the company name in place of `a2baitech.com`. [enquiry.test.mjs](enquiry.test.mjs) checks it. All ten tests pass. Published as `67a0708`, the homepage only.

- 2026-12-26 | Free HVAC missed call workflow (01 CALLBACK) replaced: STOP is ignored, one booking link, emergency customers get a reply, and the owner hears about failed sends. Wording corrected on its page, the roofer page and the missed call guide ([details.mjs](details.mjs), [articles.mjs](articles.mjs)). 17 workflow cases pass in n8n 2.50.8 with a fake Twilio; all ten site tests pass. Published as `03372ff`, those four files only.
- 2026-12-26 | Built `/ztrike/` ([build.mjs](build.mjs)): our own analytics app, for the AWS Activate review. Linked from Company, with a [share picture](share/ztrike.jpg). All ten tests pass. Published as `d16b39b`, those pages only.
- 2026-12-26 | Booking buttons now open `https://cal.id/rahulvk/show-us-one-job` ([build.mjs](build.mjs), [assessment.js](assessment.js)). All ten tests pass. Published as `e663d6e`, the link only.
- 2026-12-26 | Public email is now `info@a2baitech.com` ([footer.mjs](footer.mjs)). All ten tests pass. Published as `df9c201`, the address only.
- 2026-12-25 | About page and `llms.txt` now say "A2B AI Technologies moved from a2b.services to a2baitech.com in December 2026." ([people.mjs](people.mjs), [build.mjs](build.mjs)). All ten tests pass. Published as `9e3fb4c`, those two files only; `/water/` stays unpublished.
- 2026-12-25 | Built `/water/` ([water.mjs](water.mjs), [water.js](water.js)): the page people get after commenting WATER on the drive-thru reel. Kept out of search, the sitemap and the menu. Not published; needs Rahul's yes.
- 2026-12-25 | Cookie notice reworded after Rahul's feedback ([consent.js](consent.js)): Accept all and More options in the US and India, with Decline inside More options; Accept all and Essential only side by side everywhere else, and whenever the country is unknown. The country comes from Cloudflare's `/cdn-cgi/trace`. Preview with `?consent=us` or `?consent=gb`. All ten tests pass. Published as `830b77c`.
- 2026-12-25 | New analytics question ([consent.js](consent.js)): plain reason, equal Yes and No buttons, and on phones it waits for a scroll or five seconds so it no longer covers the main button. Google's ad features are switched off in the tag. All ten tests pass. Published as `8ec0bb0`; Rahul then asked for a more professional version (above).
- 2026-12-25 | Case study pages play the YouTube videos (V016, V017, V018) in place of the silent 30-second films. Nothing loads from YouTube until someone presses play ([cases.mjs](cases.mjs), [site.js](site.js)). Added VideoObject data and a cookies page line. All ten tests pass. Published as `9bf90f5`, without the unpublished homepage link preview below.
- 2026-12-25 | Homepage link preview is now a message, "Give us the job your team hates", in brand colours and fonts ([share-home/white.html](share-home/white.html), with a [black version](share-home/black.html)); the shared layout was picking up Melvin's video cover. New description and alt text. The picture address ends in `?v=2`: raise it in [build.mjs](build.mjs) whenever the picture changes. All ten tests pass. Published as `06ad317`.
- 2026-12-25 | Workflow pages: 18 of the 38 now show the text each file sends, its timings and its limits ([details.mjs](details.mjs)), and the repeated blocks on all 38 are shorter. Unique text per page: average 38% to 54%, lowest 20% to 43%. All ten tests pass. Published as `b659f26`.
- 2026-12-25 | Free roofer workflow (21 CALLBACK): the missed call step now returns empty TwiML, like the HVAC one. Tested old and new in a separate n8n 2.50.8 with pretend calls. Published as `3e9fe5a`.
- 2026-12-24 | Phone homepage below the demo: more space, a light to-do list, separate workflow cards, and Melvin's heading above his video ([spacing.css](spacing.css)). The one-screen height check now covers laptops and tablets only. All ten tests pass. Published as `1ee6376`. [Plan](../../Company%20Knowledge/03_plans/website/2026-12-24-mobile-spacing-plan.md).
- 2026-12-23 | Second long article, `/guides/missed-call-text-back-automation/` ([articles.mjs](articles.mjs)), with a share picture. Article tables now show their headings on phones ([pages.css](pages.css)). All ten tests pass. Published 24 December as `b822bc6`.
- 2026-12-23 | First long article, `/guides/automate-client-reporting/` ([articles.mjs](articles.mjs)), with its share picture and a link from the reporting-periods guide. All ten tests pass. Published as `bfae0cc`.
- 2026-12-23 | Cookies page says Cloudflare counts page views on every visit, without cookies. Published as `e232034`.
- 2026-12-23 | Founder LinkedIn links, correct founding dates (5 Nov 2025, registered 27 Feb 2026), outside sources in guides and workflow pages, a US and UK answer in the FAQ, and when-to-use answers on all 38 workflows ([when.mjs](when.mjs)). All ten tests pass. Published as `32ede7f`.
- 2026-12-23 | Phones: the headline now fills the first screen, stacked in short centred lines, and the examples start on scroll ([reading.css](reading.css)). Script links carry a version, after a cached old `home.js` hid the example tabs ([build.mjs](build.mjs)). Published to `main` (b53657e).
- 2026-12-23 | Added search titles for pages with vague headings, four fuller descriptions ([enquiry.mjs](enquiry.mjs)) and a generated `llms.txt` ([build.mjs](build.mjs)). Page text is unchanged. All ten tests pass. Published as `b284b88` on top of `fd80346`, with no other local changes.

- 2026-12-23 | Phone homepage hero: more room, three equal tabs, and the message, AI step and reply aligned on one A to B rail; arrow and calendar kept ([reading.css](reading.css)). Published to `main` the same day (55de2e6).
- 2026-12-23 | Published the pause button removal and lower desktop hero alone (`main` fd80346), leaving the unfinished title and `llms.txt` work local.
- 2026-12-23 | Removed the pause button from the [homepage](home.html) examples and moved the hero down to sit centred above the fold, via padding in [reading.css](reading.css).
- 2026-12-23 | Published to a2baitech.com. `main` serves a finished copy in `live/` (see `LIVE-SITE.md` there). To publish again: `node v4/build.mjs --live`, copy `dist-live` over `live/`, push `main`. Contact email is set once in [footer.mjs](footer.mjs).

- 2026-12-23 | Form keys are in `.env` and the `--live` build works. All three forms pass with sending blocked. Old blog and labs pages without a match now forward to Guides and Case studies (302, [build.mjs](build.mjs)).

- 2026-12-23 | Switched the public address and email to a2baitech.com ([build.mjs](build.mjs), [footer.mjs](footer.mjs)). All ten tests pass. Built copy is on the `preview/website-4` branch for the Cloudflare preview.

- 2026-12-23 | Site-wide spacing pass after Rahul called pages overcrowded: wider section gaps, one shared two-column grid, and the sample form beside its steps ([spacing.css](spacing.css)). Not too tight, not too empty.

- 2026-12-23 | Rahul found the menu overcrowded: How it works now lives in the footer only ([build.mjs](build.mjs)). Its page has shorter steps and wider spacing ([spacing.css](spacing.css)).

- 2026-12-23 | Added forms, thank-you page, breadcrumbs, phone button, consented Google Analytics, share pictures, business and FAQ schema, privacy text and a `--live` build ([enquiry.mjs](enquiry.mjs)). Form keys are not on this computer; tests fake every request.
- 2026-12-23 | Phone pass on all 78 pages: footer groups, industry stories, the Claude exercise and the missed-call checklist fold behind a tap ([site.js](site.js)); the library starts with eight cards; tiny labels enlarged ([spacing.css](spacing.css)).

- 2026-12-23 | Replaced "What clients can expect" on [About](people.mjs) with three honest answers and Melvin’s quote. Rahul wants it genuine and humble, with no hype.

- 2026-12-23 | Replaced the three event cards on [About](people.mjs) with a seven-photo wall. Rahul confirmed the Anoop P Ambika photo. Founder cards now show only name and title.

- 2026-12-23 | Rewrote [About](people.mjs) after Rahul rejected the wording: full titles, new photos, iLEAD and Infosys results from the content drafts.

- 2026-12-23 | Added [How it works and the two outreach pages](journey.mjs), rebuilt [About](people.mjs) and rendered three more [objects](render-objects.mjs). All nine tests pass.

- 2026-12-22 | Added [one spacing rule](spacing.css) for every page and one page width. Cut the Solutions dropdown to [five plain links](solutions.mjs); the industries keep their own menu item.

- 2026-12-22 | Rebuilt the Solutions dropdown as one smaller card with industry tiles ([markup](solutions.mjs), [styles](solutions.css)). Remaining lag is the browser’s first-scroll graphics warm-up; no single effect stands out.

- 2026-12-22 | Moved the hover panels above the report story. Made the site lighter: objects play as [transparent video](render-objects.mjs), logos use [small copies](images/), and the [build](build.mjs) joins styles into one file.

- 2026-12-22 | On Rahul’s feedback, replaced the text cards in [page openings](gifts.mjs) with [18 moving 3D objects](render-objects.mjs). Swapped the homepage team section for four hover panels and moved Melvin’s testimonial to the end.

- 2026-12-22 | Rebuilt the rest of the site from Rahul’s feedback: [page openings](gifts.mjs), [three case studies with films](cases.mjs), free library, homepage trust and team sections, plainer wording and one left edge ([styles](show.css), [checks](show.test.mjs)). Removed studio.mjs, which nothing used any more.

- 2026-12-22 | Replaced the three delivery rows on the [homepage](home.html) with the one-screen "From your to-do list to done" section ([styles](reading.css), [checks](services.test.mjs)).

- 2026-12-22 | Replaced the [homepage](home.html) section after the hero with three rows showing what A2B delivers, built in [HTML and CSS](reading.css). Updated [service](services.test.mjs) and [industry](industries.test.mjs) checks.

- 2026-12-21 | Added the approved [A to B homepage](home.html) with ten-second rotation, pause and manual controls. Updated [review steps](REVIEW.md) and [browser tests](services.test.mjs).

- 2026-12-21 | Saved the previous build at `850fd85`. Revised the [homepage](home.html) to follow one sale through operations and finance, keeping the five models and animations.

- 2026-12-21 | Reworked the [homepage](home.html) around one customer request and how the same team could serve more people. Rendered [five new 3D models](render-story.mjs) and added [interaction tests](services.test.mjs).

- 2026-12-21 | Linked [five business outcomes](home.html) to their matching solutions. Adapted the arrow for phones and extended [browser checks](services.test.mjs).

- 2026-12-21 | Broadened the [homepage](home.html) to bookings, orders and reporting. Updated [layout and link checks](services.test.mjs) and kept the existing animations.

- 2026-12-21 | Simplified the [homepage](home.html) to one quote follow-up example. Restored the [moving logos, 3D objects and scroll-driven report](home.js).

- 2026-12-21 | Made the [rising arrow](studio.mjs) tell one story per task. Added [touch and keyboard tests](services.test.mjs) for all 25 steps.

- 2026-12-21 | Connected the [five studio objects](studio.mjs) to buyer tasks, solution examples and the assessment. Replaced the street scene with [industry questions and examples](industries.mjs).

- 2026-12-21 | Added [two reporting films](films/index.html) for local comparison. Kept the public page templates unchanged.

- 2026-12-21 | Added the [shared footer](footer.mjs) with five company profiles, contact details and direct industry links. Added [browser checks](test.mjs) for keyboard navigation and phone layouts.

- 2026-12-19 | Checkpoint 5d1bb44. Added [industry examples](industries.mjs), [offline 3D renders](render-instruments.mjs) and [divider checks](industries.test.mjs). Removed the floating animation control.

- 2026-12-19 | Checkpoint 8abe381. Rebuilt [Services](services.mjs) and the shared menu, centered the homepage and added [animated instruments](studio.mjs) with [layout and motion tests](services.test.mjs).

- 2026-12-19 | Checkpoint dbf105c. Reworked [Solutions](solutions.mjs) around five buyer scenarios and added [navigation and motion](solutions.css) with [browser checks](solutions.test.mjs).

- 2026-12-19 | Checkpoint da69a54. Added [founders and comparisons](people.mjs), integrated the footer, removed theme switching and simplified [mobile scrolling](mobile.css).

- 2026-12-19 | Extended [V4](pages.mjs) across the remaining public pages with pilot examples, template exploration, guided checks and local email drafts. Added [browser coverage](pages.test.mjs).

- 2026-12-19 | Built [Missed Call Recovery](missed-calls.mjs) and removed eyebrow headings across [V4](build.mjs). Kept fictional examples separate from other offers.

- 2026-12-19 | Redesigned [Automated Client Reporting](reporting.mjs) with a printable weekly report, missing-day demo and [browser tests](reporting.test.mjs). Local review only.

- 2026-12-19 | Added draft comparisons, a printable [Claude playbook and exercise](claude.mjs), and [copy, print and decision checks](claude.test.mjs).

- 2026-12-19 | Redesigned [Claude Team Setup](claude.mjs) with three interactive examples and [responsive tests](claude.test.mjs). Local review only.

- 2026-12-19 | Built and tested the [local review site](REVIEW.md) with 73 routes and 38 workflow downloads.
