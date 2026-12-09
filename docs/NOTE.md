# Design note: Falcon Incentives, Home and Ascent

**Start:** `__:__` · **Finish:** `__:__` · **Live link:** `[link]`
**Built:** Home (desktop and mobile), Ascent (desktop and mobile), and Get Started (the optional page). Stack: React, Tailwind and Vite.

## Who I designed for
I designed for a Head of Sales Compensation or RevOps leader opening the link from LinkedIn on their phone, with a CFO reading over their shoulder. They have seen many vendor sites. They trust what they can check, not adjectives.

## Three decisions I'm most sure of
1. **Show the work, don't claim it.** On Home, one seller's Q3 payout is worked out in the open: credited bookings ÷ target = attainment → payout. Each figure counts up in turn with the file it came from underneath, then the approvals draw in. On Ascent, the product views are charts, not tables. They show quota split by region, manager changes against a ±5% limit, the payout run as a timeline, and each finance total tied to its source. Everything is labelled dummy data.
2. **Big type, few words, one action.** Each section has one oversized line and little else. Every page leads to a single "Get Started", and the Get Started form reads as one sentence to complete ("My name is ___, I work in ___…") rather than a stack of boxes.
3. **The two ways to work are exact equals.** "Your team runs it" and "Fully managed by us" have the same size, weight and structure. On Ascent, a side-by-side "who does what" shows which of six tasks each side owns. Neither way is ranked or priced.

## Where I changed or overrode the AI's output
I focused on typography to bring the ideas forward, so a visitor sees what Falcon Incentives actually does at a glance. The AI's first output was text-heavy and looked much like the current site. It copied many of that site's elements. I overrode it with large type and far fewer words.

I also replaced its tables with explainer graphs and illustrations that someone outside sales compensation can follow, backed by simple, to-the-point text. I found that simpler text works better than a text-heavy, detailed page: a senior buyer gets the point in seconds and can still check the numbers.

## How this compares with falconincentives.com today
| | Live site | This version |
|---|---|---|
| **First screen** | Two buttons, neither is "Get Started" ("See how we work", "Explore our modules"), plus a long subline | One headline, two short lines, one "Get Started" |
| **Home length** | About ten sections, several with long copy | Seven sections, mostly one line each |
| **Product story** | Text cards for Ascent, SalesComp Edge, QuotaBridge, Falcon ICM and CompSignal, with free tools mixed in. Ascent is tagged "Early Access" and "New" | Ascent is one platform with three modules on one record, each shown as an animated chart |
| **Ways to work** | Not named as two options | Two equal options, with who does what each period |
| **Proof** | Real client logos, two named testimonials, certifications. About shows "0+" counters | Marked placeholders, because the brief bans invented proof. The real logos and quotes can go straight into those slots |
| **Contact** | Seven-field form, calendar link, phone | Four details as a sentence, optional topic chips |
| **Banned wording** | Uses "free" and "early" in several places | None |

## Three things I'd change on falconincentives.com today
1. **Remove the "0+" counters on About.** Empty stats ("0+ Years experience") do more damage to credibility than no stats at all.
2. **Use one name for Ascent and one product map.** The site calls Ascent "New", "Early Access" and a "Platform", and mixes in modules, free tools and services. A senior buyer can't tell what they would be buying.
3. **Use one main action instead of several.** "See how we work", "Explore our modules", "Connect with us" and "Book a walkthrough" compete with each other. A single "Get Started" makes the next step obvious.

## Trade-offs
- The Get Started form shows a success state but isn't connected to a backend yet.
- The founder photo and name, client logos, quotes and the response time are marked placeholders. The live contact page already promises a reply "within two business days", so that placeholder can be filled once confirmed.
- Brand gold (#C8932A) only reaches 2.9:1 contrast on white. I used a darker gold-ink (#8A6014) for small gold text on light backgrounds, and kept brand gold for rules, buttons and text on navy. I'd suggest adding gold-ink to the palette.
- **Honest numbers only.** The big figures on Home are 15+ years, 5 services and 3 modules, all from the brief. Product figures are invented, labelled as dummy data, and kept consistent across pages (the same seller, quota and payout totals appear everywhere).
- I dropped small section labels so the large type carries each section. The cost is less scanning help for readers who skim.
- Motion plays once as each section comes into view, and the Ascent window cycles its tabs only until someone clicks. All motion is off when the device asks for reduced motion.
- The footer fills the screen: a large Get Started link and a full-width "Falcon Incentives" wordmark set as type (the logo itself isn't altered).

## Next, with more time
Connect the form to a CRM and offer the calendar booking link in the thank-you state. Replace placeholders with the real logos and quotes the live site already has, with client approval. Add an anonymized case study, and run the copy past a RevOps leader.
