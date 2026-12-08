# Search, AEO and GEO Measurement

**Status:** Operating notes  
**Date:** 2026-11-01  
**Governing plan:** `docs/seo-operating-plan.md`

## What is measured

SoltaSite records privacy-light first-party search attribution in Supabase:

- `page_view`
- `inquiry_click`
- `start_click`
- `checkout_submit`
- `checkout_session_created`
- `purchase`

Stored attribution fields:

- anonymous session UUID
- checkout request UUID when applicable
- current path
- first landing path
- referral hostname
- grouped source
- UTM source / medium / campaign / content / term
- timestamp

Not stored in this analytics table:

- customer name
- customer email
- IP address
- raw browser user-agent string

## Source groups

Current source groups:

- direct
- google
- bing
- other_search
- chatgpt
- perplexity
- copilot
- claude
- gemini
- social
- paid
- referral
- unknown

## Inquiry attribution

Count project-button activations using `inquiry_click`. Count received inquiries from distinct inbound project conversations in the project mailbox. Qualify a conversation when the sender is asking about commissioning an actor website. Exclude replies within an existing thread, spam and internal tests.

For a received subject containing `[ref UUID]`, look up the matching click in Supabase using a bound UUID parameter:

```sql
select created_at, landing_path, path as inquiry_page, source_group
from public.soltasite_search_events
where event_name = 'inquiry_click' and dedupe_key = 'inquiry_click:' || $1::text;
```

Report qualified threads by landing page and source. Include unmatched inquiries under unknown. A visitor may edit the subject, decline analytics, or open a draft and never send it.

## Purchase attribution

The browser records the checkout request UUID before Stripe opens.

The verified Stripe webhook records the order first, then best-effort writes a `purchase` analytics event joined to that request UUID.

Analytics failure must never block order fulfillment.

## IndexNow

Verification key file:

`/9f4c2b1a7d6e5f308c1b2a3d4e5f6071.txt`

Submission command:

`npm run indexnow`

The script reads the production sitemap and submits only canonical sitemap URLs to IndexNow.

Run after meaningful production URL or content changes. Do not use it as a replacement for Google Search Console.

## Bing Webmaster Tools / AI Performance

Once the Bing property is connected:

Track traditional search:
- indexed pages
- impressions
- clicks
- query/page performance

Track AI visibility:
- cited URLs
- grounding queries
- citations
- topic groupings
- citation share where available

## AEO review

For question-led pages, verify:
- the primary question is answered near the top,
- the first answer is concise and factual,
- supporting nuance follows,
- headings reflect real user questions naturally,
- no FAQ/schema stuffing.

## GEO review

Prioritize:
- consistent brand/entity facts,
- server-rendered content,
- sources/evidence,
- real examples,
- first-party research,
- external brand mentions.

Do not create separate GEO-only URLs.

## December 7 search and conversion baseline

Google Web, Oct 30 through Dec 5, 2026. Page totals are independent. Do not sum page impressions for a property total.

| Landing page | Web impressions | Web clicks | Average position | Google AI impressions | Google AI clicks |
| --- | ---: | ---: | ---: | ---: | ---: |
| /actor-website-cost | 23 | 0 | 9.1 | 1 | 0 |
| /actor-website-vs-linktree | 21 | 0 | 7.9 | 5 | 0 |
| /actor-website-examples | 113 | 0 | 60.0 | 3 | 0 |
| /actor-website-builder | 41 | 2 | 35.7 | 2 | 2 |

Google AI overlaps Web. Bing reported six homepage citations on November 23. Keep citations separate from clicks. Use completed 28-day windows before and after these edits, and track position changes alongside CTR. Earlier December 7 edits share the same baseline. Avoid attributing an improvement to a single edit.

Run the current read-only docs/ux-report.sql in Solta Site Supabase and copy the result as JSON to https://soltasite.com/insights. Keep the export private. Expand the inquiry matcher and enter only reference UUIDs from genuine received project emails within the reporting period, one per line. The browser compares SHA-256 digests locally. Multiple matched clicks in a session count once. No match means attribution is unknown. Track email-arranged sales separately. Online checkout visits, submissions, Stripe sessions, and paid sessions are separate counts. Paid requires a purchase event and a live order still marked paid. QA is excluded. Without analytics consent there is no session to match. Clear the report when finished.
