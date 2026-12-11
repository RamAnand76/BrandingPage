# Key points to remember

Decisions about the Rhevez site and business that are not obvious from the code. Update this file when a decision changes.

## Release flow

- Feature work goes on its own branch, then into `stage`.
- `stage` is checked first. Only after it looks right is it merged into `main`.
- Merging into `main` makes the changes live. Never push straight to `main`.

## Company facts

- Rhevez LLP is a partnership firm, founded in 2026. There is no single lead or CEO face on the site.
- Co-founders: Ram, Thejas, Jithu Francis, Kesavadas, Kiran Rajeev.
- Partners: B. Vishnu Narayanan and Arjun Kumar VS. Their roles are not decided yet.
- Contact: +91 70124 45960 (phone and WhatsApp), info@rhevez.com.
- Team capacity: 2 to 3 people full-time on a project.

## Pricing (decided December 2026)

- Position: mid-range, above freelancers and below big agencies.
- Audience: small Indian businesses, Indian startups, mid-size companies and clients abroad.
- On the site: a starting price ("from") per package. The final price is set after a short scoping call.
- Clients abroad get separate USD prices.
- Payment: large builds are billed monthly; smaller fixed-price jobs take 50% upfront (suggested).
- Past jobs (Haven, Sleazy and others) sold for under ₹25k. The new prices are deliberately higher.

| Solution | Entry | Middle | Top |
|---|---|---|---|
| Business Website | Landing page: from ₹20,000 / $500 | Business website: from ₹45,000 / $1,200 | Web platform: from ₹1,20,000 / $3,000 |
| AI Assistant & Automation | Assistant pilot (a simple assistant on a ready AI model): from ₹20,000 / $500 | Workflow automation: custom quote | AI system: custom quote |
| MVP & Web App | Prototype: talk with our team | MVP: talk with our team | Full product: talk with our team |
| Brand Identity | Logo & basics: from ₹12,000 / $300 | Brand kit: from ₹30,000 / $800 | Launch campaign: from ₹60,000 / $1,500 |

- Monthly support: from ₹8,000 / $200 a month (hosting care, updates, small fixes).
- Prices live in `src/lib/solutions.ts` (`from` for a price, `priceNote` for text such as "Custom quote").

## Content rules

- Never state anything we can't back up: no invented stats, client counts, guarantees, SLAs, named integrations or testimonials.
- Removed claims that should stay removed (December 2026): the About stats, "market dominance", "accelerate valuation", the FAQ's Slack channel and 2-hour fix promise, named Salesforce, HubSpot and SAP integrations, the AI cost answer, and "SLA-backed" retainers.
- Testimonials and case study results go in only when they are real.
- Avoid AI-looking design: glowing dot labels, numbered lists like 01/02/03, gradient words.
- Write for the client: plain language about what they get, not slogans about us.

## Site setup

- The Solutions pages stay hidden from search (`SOLUTIONS_APPROVED = false` in `src/lib/solutions.ts`) until the team approves their copy. Ads can still link to them.
- Analytics and ad tags load only after cookie consent. Their IDs are set in hosting settings: `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GADS_ID`, `NEXT_PUBLIC_GADS_LEAD_LABEL`, `NEXT_PUBLIC_META_PIXEL_ID` (see `.env.example`).
- A lead submission goes to `/thank-you`, which records the conversion.
- Visitors arriving from an ad link (`gclid`, `fbclid` or `utm_`) skip the intro animation.
- The contact form sends email through Web3Forms.

## Before running ads

1. Create Google Ads (with a "Lead" conversion), GA4, and a Meta Pixel if running Meta. Put the IDs in hosting settings for stage and live.
2. Test one lead from an ad-style link on stage and confirm the conversion is recorded.
3. Merge `stage` into `main`.
4. Start with one small Google Search campaign pointing at a Solutions page.
