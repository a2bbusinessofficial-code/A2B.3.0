# Website 4.0 review

Needs review · 22 December 2026 · Local only

Open [the review site](http://127.0.0.1:4174/). Run these commands in A2B.3.0. Run the tests from a second terminal while the preview is running. Rebuild after source changes. The original dev and build commands still target 3.0.

```powershell
npm.cmd run build:v4
npm.cmd run preview:v4
npm.cmd run test:v4
node v4/pages.test.mjs
node v4/show.test.mjs
node v4/solutions.test.mjs
node v4/services.test.mjs
node v4/industries.test.mjs
node v4/claude.test.mjs
node v4/reporting.test.mjs
node v4/missed-calls.test.mjs
```

The build generates 75 pages, 38 inactive exports, an error page and separate admin and campaign entries in dist-v4. The site uses the existing local [studio assets](../scrollcraft/00_INDEX.md) and the adjacent workspace’s website search plan and free-workflows register. A clean clone alone cannot rebuild this preview. Include the selected fonts, licences, scripts, styles and five renders in any checkpoint. Prepare a reviewed public export bundle before moving to independent CI.

## Case studies and films

[cases.mjs](cases.mjs) holds the three case studies. Run `node v4/render-films.mjs` to remake their silent 30-second films in [case-films](case-films/). To use a recording instead, replace the MP4 and its WebP poster, then remove `muted` and the "No sound needed" caption.

Before launch, confirm:

- Melvin is happy with his name, video and quote on this site.
- The creative agency (unnamed) and Siddhant Gupta are happy with their case studies.
- `info@a2baitech.com` works (confirmed 26 Dec 2026). It is set once in [footer.mjs](footer.mjs).

## 3D objects

Run `node v4/render-objects.mjs phone house` to remake named objects, or leave the names out for all 18 (about a minute, needs ffmpeg). Each has a still picture and a transparent video. The video loads only for visitors using a mouse who haven’t asked for reduced motion. Safari shows the still picture.

The build joins each page’s styles into one file in `dist-v4/css/`. A new tool logo in `home.html` also needs a small copy in `v4/images/`.

## Project films

Open the [comparison](films/index.html) directly, or run `npm.cmd exec -- vite preview --host 127.0.0.1 --port 4175 --strictPort --outDir v4/films` in A2B.3.0. This preview is separate from the website build.

Run `node v4/films/render.mjs` with Chrome and FFmpeg installed to regenerate both videos and posters. Add `paper` or `numbers` to render one cut. Each film is silent and lasts 19 seconds. The [sample figures](reporting.mjs) illustrate an analyst’s question. The [reporting case](http://127.0.0.1:4174/case-studies/seo-reporting/) supplies the timing. Confirm public wording before release.

## Homepage and industry examples

The [homepage](http://127.0.0.1:4174/) starts on Bookings. Orders appears after 10 seconds, Reports after 20 and Bookings again after 30. The headline stays in place. Each example shows a customer request and the work ready for staff review. The reporting case further down the page describes an actual implementation.

Focusing or choosing a tab stops the rotation until the page reloads. Use the left and right arrow keys to change examples. The timer stops when the example leaves the screen or the browser tab is hidden. Reduced motion starts paused. With scripts disabled the booking example remains visible.

Run `node v4/render-story.mjs` from the website root to rebuild the five posters and WebP frame sheets. The [renderer](render-story.mjs) needs Chrome and the local Three.js and precision studio scripts under `scrollcraft/builds/studio/`. The homepage stopped showing these models on 22 December. The build still copies them.

Follow the main button to the assessment. Hover over the tool logos or use Tab to pause them. Under the logos, check the "From your to-do list to done" section: four messages at A, four deliverables at B. Each deliverable opens its solution page and the button opens the reporting case study. It should fit one screen on desktop and phone.

On desktop, scroll through the [reporting case](http://127.0.0.1:4174/#examples) in both directions. The two sources become a draft and arrive in the analyst’s inbox. On phones and with reduced motion, the case is readable in one view. Check that reduced motion also stops the logos. The film studies stay outside the website build.

On [Industries](http://127.0.0.1:4174/industries/), use the four questions to open industry pages. The examples below explain what happens when a second call, booking or missing figure changes the outcome. Check that each assessment link carries the right industry.

## People and navigation

- Check the [Industries footer](http://127.0.0.1:4174/industries/#footer) on desktop and phone. The [profile links](footer.mjs) come from the previous [Find Us page](../find-us/index.html). Confirm all five destinations and the booking calendar before release.

- Open [About](http://127.0.0.1:4174/about/). Names, founding date and photos come from the [earlier site](https://a2b-3-0.pages.dev/about/). Check the public responsibilities with the founders before release. The old leadership titles differ from the internal working agreement.
- Try the comparison on [Solutions](http://127.0.0.1:4174/solutions/), [Services](http://127.0.0.1:4174/services/) and the industry links. Phones use a native select for solution and service comparisons. Confirm the light theme under a dark system setting and read the reporting case on a phone.

## Review the new pages

- Try a withdrawn permission on [lead reactivation](http://127.0.0.1:4174/solutions/lead-reactivation/) and a calendar conflict on [appointment recovery](http://127.0.0.1:4174/solutions/appointment-recovery/). Scenarios illustrate proposed behaviour with fictional data.
- Check a [service](http://127.0.0.1:4174/services/) and an [industry](http://127.0.0.1:4174/industries/). Each has a second situation to test. Compare the clock boundaries in the [case study](http://127.0.0.1:4174/case-studies/seo-reporting/).
- Print a [guide](http://127.0.0.1:4174/guides/), search [templates](http://127.0.0.1:4174/workflows/) and expand a branch. Node lists reflect the downloaded files. They exclude sticky notes and show connections in file order.
- [Contact](http://127.0.0.1:4174/contact/) prepares an email locally. Selecting the email link hands the draft to the visitor’s email app.

## Review before release

- Start at the homepage, follow an industry into the assessment, then compare [CALLBACK 01](http://127.0.0.1:4174/workflows/01-callback-hvac/) and [CALLBACK 21](http://127.0.0.1:4174/workflows/21-callback-roofer/). The assessment asks about one primary tool. Results and text downloads work locally.
- Chrome checks cover 73 routes, internal links, metadata, downloads, all 720 assessment combinations, sample redirects, 404 responses, reporting examples, reduced motion, unavailable storage, keyboard controls and selected layouts at 320, 390, 768, 1024, 1181, 1280 and 1440 pixels. Repeat on physical phones, Safari and Firefox, at 200% zoom and on slow connections. Confirm touch targets on physical phones.
- Confirm reporting wording, tool permissions, company details, actual team responsibilities and legal drafts. Review the booking calendar and domain renewal with Rahul. Test booking changes and cancellations in a controlled account. Do not use real patient details.
- Email delivery, CRM routing, consent and tracking remain unconnected. Confirm providers, retention and owners before enabling these. Keep local results through failures. Confirm live tool connections separately and test each reel on a phone before switching Drive links.
- The preview is excluded from indexing. The sitemap is a candidate inventory. Verify canonical host, HTTPS, consent settings, analytics and migration against actual inbound links before release. Leave the existing build and rollback path available.

## Legacy sitemap inventory

The existing blog generator and sources remain intact in 3.0. Review articles individually for unsupported results, stale links and permissions before carrying them over. Held URLs return 404 in this review. No legacy URL changes have gone live.

| Prior URL | Review build |
|---|---|
| `/` | Preserved |
| `/services/` | Preserved |
| `/about/` | Preserved |
| `/contact/` | Preserved |
| `/find-us` | Redirect to /contact/ |
| `/blog/` | Blog migration pending |
| `/faq/` | Preserved |
| `/services/dormant-lead-recovery/` | Redirect to /solutions/lead-reactivation/ |
| `/services/ai-automation/` | Preserved |
| `/services/ai-agents/` | Preserved |
| `/services/custom-ai/` | Preserved |
| `/services/ai-strategy/` | Preserved |
| `/labs/` | Product deferred |
| `/labs/ztrike/` | Product deferred |
| `/labs/roastmysnap/` | Product deferred |
| `/labs/gitart/` | Product deferred |
| `/blog/post/n8n-v2-0/` | Blog migration pending |
| `/blog/post/built-50-automations-that-clients-never-used/` | Blog migration pending |
| `/blog/post/learn-n8n-in-2026/` | Blog migration pending |
| `/blog/post/i-wasted-6-months-building-automations-that-kept-breaking-here-s-what-actually-fixed-them/` | Blog migration pending |
| `/blog/post/debugging-a-workflow-that-had-zero-error-logs-and-lost-1200/` | Blog migration pending |
| `/blog/post/built-a-system-that-does-500-in-the-time-i-used-to-do-5/` | Blog migration pending |
| `/blog/post/automated-faceless-youtube-channel-reddit/` | Blog migration pending |
| `/blog/post/ai-brand-aesthetic-dna-image-generation/` | Blog migration pending |
| `/blog/post/seo-reporting-3-days-to-30-seconds/` | Redirect to /case-studies/seo-reporting/ |
| `/blog/post/sacred-text-to-social-videos-100x-faster/` | Blog migration pending |
| `/blog/post/ai-agents-vs-orchestration/` | Blog migration pending |
| `/blog/post/database-reactivation-at-scale/` | Blog migration pending |
| `/blog/post/real-cost-of-a-slow-reply/` | Blog migration pending |
| `/blog/post/ai-for-clinics-automated-reminders-cut-no-shows/` | Blog migration pending |
| `/blog/post/3-things-business-owners-get-wrong-about-ai-automation/` | Blog migration pending |
| `/blog/post/ai-automation-company-vs-in-house/` | Blog migration pending |
| `/blog/post/ai-automation-agency-vs-freelance-builder/` | Blog migration pending |
| `/case-studies/` | Preserved |
| `/case-studies/sacred-text-publishing/` | Evidence review |
| `/case-studies/medical-consultation/` | Evidence review |
| `/case-studies/image-generation/` | Evidence review |
| `/case-studies/knowledge-agent/` | Evidence review |
| `/case-studies/seo-reporting/` | Preserved |
| `/case-studies/visual-brand-intelligence/` | Evidence review |
| `/case-studies/reddit-youtube/` | Evidence review |
| `/legal/privacy/` | Preserved |
| `/legal/cookies/` | Preserved |
| `/legal/terms/` | Preserved |
| `/blog/post/database-reactivation/` | Blog migration pending |
| `/blog/post/complete-guide-to-ai-agents-2026/` | Blog migration pending |
