# Falcon Incentives: design exercise plan

**Budget:** 2 hours total. Write the start time here: `__:__`. Write the finish time here: `__:__`.
**Goal order:** (1) a senior buyer clicks **Get Started**, (2) they leave convinced that Falcon Incentives knows sales compensation.

---

## 0. Do this in the first 15 minutes: questions on WhatsApp

The brief only accepts questions in the first 15 minutes. Send these:

1. The brief says the logo files (navy, white and icon) are attached, but the PDF only has the white logo. Can you send the navy logo and the icon? *(We can't recolour the logo ourselves.)*
2. Can we use the founder's name and photo from the live site, or should we use a placeholder?
3. Which do you want: a live Vercel link, a zip, or both?

---

## 1. Stack and structure

- **Vite + React + Tailwind v4 + react-router.** The brief allows this stack, it builds fast, and Vercel deploys it in one command.
- The brand tokens live in Tailwind `@theme`: navy `#0B1F3A`, navy-mid `#152E52`, gold `#C8932A`, gold-pale `#FDF3E3`, cream `#FAFAF7`, muted `#5A6A7E`.
- Fonts: **Bricolage Grotesque** for headlines and **Plus Jakarta Sans** for body text, both loaded from Google Fonts. Every number uses `tabular-nums`.

```
falcon-incentives/
  src/
    components/   Nav, Footer, Button, Eyebrow, Section, DummyDataTag
    visuals/      PayoutStatement, QuotaView, PlanDiagnostics, ApprovalQueue   ← product screens built in code, not images
    pages/        Home, Ascent, GetStarted
  docs/           PLAN.md, NOTE.md
  screenshots/
```

## 2. Design direction

The look is a **calm, editorial "statement" style**, like a well-set annual report crossed with a payout statement. There's lots of white and cream space, thin hairline rules, small gold eyebrow labels and navy headlines. The real hero is the work product itself: a precisely typeset payout statement whose figures trace back to source files. That is how the page shows evidence instead of making claims. Motion is limited to a soft fade-up and a statement that draws its lines in one at a time.

---

## 3. Page content

### Home (desktop and mobile, required)
| # | Section | What it shows |
|---|---|---|
| 1 | Nav | Logo · Services · Ascent platform · How we work · **Get Started** (on mobile the button stays visible in the bar) |
| 2 | Hero (navy) | Eyebrow "Sales compensation consulting & platform". The headline says what the firm does and for whom. The subline is "Built for your team to run, or fully managed by us." Buttons are **Get Started** and *See Ascent*. The visual is a payout statement tagged "Dummy data · Falcon Incentives". **A visitor gets what, who and next within the first screen on a 375px phone.** |
| 3 | Credibility bar | "More than 15 years in sales compensation." · "Every figure ties back to your own files." |
| 4 | Who it's for | Five roles (RevOps, Comp/Total Rewards, Finance, CRO, Consulting firms), each with what they care about, using the wording from the brief |
| 5 | Services | Five numbered services: plan design, diagnostics, quota setting, capacity planning, payout administration |
| 6 | Evidence | A labelled payout statement: source file → calculation → tiered approval → statement |
| 7 | Ascent teaser | Three modules: QuotaBridge, Falcon ICM, SalesComp Edge → link to the Ascent page |
| 8 | Two ways to work | Two **equal** cards side by side, with nothing implying one is better or cheaper |
| 9 | Industries + proof | Technology, life sciences, industrial, distribution, consulting partners, a neutral `[Client logo]` strip and a `[Client quote]` placeholder |
| 10 | Final CTA | **Get Started** + contact@falconincentives.com |
| 11 | Footer | |

### Ascent platform (desktop required, mobile if time allows)
| # | Section | What it shows |
|---|---|---|
| 1 | Hero | What Ascent does in one line, plus a platform window with module tabs |
| 2 | Three modules | Each module has one real-looking screen with dummy data: **QuotaBridge** (quota and territory table), **Falcon ICM** (seller payout statement), **SalesComp Edge** (attainment distribution and plan diagnostics) |
| 3 | What a user sees | Role switcher: Seller → statement · Comp admin → approval queue · Finance → tie-out to source |
| 4 | How a period runs | Import source files → calculate → review → tiered approvals → publish statements |
| 5 | Two ways to run it | Equal columns: "Your team runs it" / "Fully managed by us", plus a neutral "who does what" table |
| 6 | CTA | **Get Started** |

### Get Started (optional: only if we reach 1:35 on time)
A short form (name, work email, company, role, topic, preferred way of working) alongside "What happens after you submit" in three steps, plus a success state. **We do not promise any response time we can't back up.**

---

## 4. Timeline (120 min)

| Time | Work |
|---|---|
| 0:00–0:15 | Send the WhatsApp questions · scaffold Vite/Tailwind · tokens, fonts · pull copy from falconincentives.com |
| 0:15–0:30 | Shared components + the **PayoutStatement** visual (reused in three places) |
| 0:30–1:05 | **Home**, desktop and mobile, every section |
| 1:05–1:35 | **Ascent**: the remaining visuals (QuotaView, Diagnostics, ApprovalQueue) + sections |
| 1:35–1:45 | Get Started, *only if on time*. Otherwise CTAs go to a `mailto:` link and we say so in the note |
| 1:45–1:55 | QA at 375 / 768 / 1440 · copy compliance pass · screenshots · deploy to Vercel |
| 1:55–2:00 | Write NOTE.md (half a page) |

**Cut order if we fall behind:** Get Started page → Ascent mobile polish → the role switcher becomes static → motion.

---

## 5. Compliance checklist (run this before shipping)

- [ ] Always "Falcon Incentives", never "Falcon" alone
- [ ] Use "payouts", not "pay". Use "sales compensation plan", "quota", "capacity planning"
- [ ] Every main button says **Get Started**
- [ ] Never use "free", "early access" or "mid-market"
- [ ] No invented numbers, client counts, testimonials or awards; use `[Metric]`, `[Client quote]` and `[Client logo]` instead
- [ ] Every product screen carries "Dummy data · Falcon Incentives"
- [ ] Show the two operating models as equals, and never suggest a client can't run it themselves
- [ ] No red for numbers · no bright blue with navy · no emojis, stock clichés or heavy gradients
- [ ] The logo isn't redrawn or recoloured
- [ ] US English throughout ("behavior", "optimize")

## 6. NOTE.md outline (the deliverable)
Who we designed for · the three decisions we're most sure of · **where you overrode the AI's output (you must write this part yourself)** · three changes to falconincentives.com and why · what we'd do next · start and finish times.
