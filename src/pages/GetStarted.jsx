import { useState } from 'react'
import { Button, Check, Container } from '../components/ui.jsx'
import { CONTACT_EMAIL } from '../content.js'

const roles = [
  'Sales operations / RevOps',
  'Sales compensation / Total Rewards',
  'Finance / FP&A',
  'Sales leadership',
  'Consulting firm',
  'Other',
]
const topics = ['Plan design', 'Plan diagnostics', 'Quota setting', 'Capacity planning', 'Payout administration', 'Ascent platform']
const models = ['Your team runs it', 'Fully managed by us', 'Not sure yet']

const next = [
  { t: 'Your note reaches our team', d: `It goes to ${CONTACT_EMAIL}, read by people who work on sales compensation.` },
  { t: 'We reply to set up a first call', d: 'We reply within [response time] with a few times that suit you.' },
  { t: 'We talk through your plans', d: 'Your current plans, quota process and payout cycle, and what you want to change.' },
]

const field =
  'mt-2 block w-full rounded-md border-0 bg-white px-3.5 py-3 text-[0.9375rem] text-navy ring-1 ring-inset ring-line-strong placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-gold'

export default function GetStarted() {
  const [sent, setSent] = useState(false)
  const [picked, setPicked] = useState([])
  const toggle = (t) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))

  return (
    <section className="relative isolate bg-cream">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[31rem] bg-navy sm:h-[30rem] lg:h-[31rem]" />
      <Container className="grid gap-12 pb-20 pt-28 sm:pb-28 sm:pt-36 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16 lg:gap-y-0">
        <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
          <h1 className="display text-[2.75rem] text-white sm:text-[4rem]">Start a conversation about your sales compensation</h1>
          <p className="mt-5 text-white/75 sm:text-lg">A few short questions. Tell us where you are, and we’ll come back to set up a call.</p>
        </div>

        <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2 lg:mt-20">
          <h2 className="font-display text-[1.25rem]">What happens after you send it</h2>
          <ol className="mt-6 space-y-7">
            {next.map((n, i) => (
              <li key={n.t} className="grid grid-cols-[2.25rem_1fr] gap-4">
                <span className="num grid size-9 place-items-center rounded-full font-display text-sm font-semibold text-gold-ink ring-1 ring-inset ring-gold">{i + 1}</span>
                <div>
                  <p className="font-display text-lg font-semibold">{n.t}</p>
                  <p className="mt-1 text-[0.9375rem] text-muted">{n.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-2 lg:order-none rounded-[12px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start bg-white p-6 shadow-lift ring-1 ring-line sm:p-10">
          {sent ? (
            <div role="status" className="py-10">
              <span className="grid size-12 place-items-center rounded-full bg-navy text-white"><Check className="size-5" /></span>
              <h2 className="mt-6 text-[2rem]">Sent to Falcon Incentives</h2>
              <p className="mt-4 max-w-md text-muted">
                Thank you. We’ll reply to the work email you gave us to set up a first call. If anything is urgent, write to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">{CONTACT_EMAIL}</a>.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="grid gap-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="text-[0.875rem] font-semibold">
                  Full name
                  <input required name="name" autoComplete="name" className={field} />
                </label>
                <label className="text-[0.875rem] font-semibold">
                  Work email
                  <input required type="email" name="email" autoComplete="email" className={field} />
                </label>
                <label className="text-[0.875rem] font-semibold">
                  Company
                  <input required name="company" autoComplete="organization" className={field} />
                </label>
                <label className="text-[0.875rem] font-semibold">
                  Your role
                  <select required name="role" defaultValue="" className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22><path d=%22M6 8l4 4 4-4%22 fill=%22none%22 stroke=%22%235A6A7E%22 stroke-width=%221.6%22/></svg>')] bg-[length:1.1rem] bg-[right_0.8rem_center] bg-no-repeat pr-10`}>
                    <option value="" disabled>Choose one</option>
                    {roles.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </label>
              </div>

              <fieldset>
                <legend className="text-[0.875rem] font-semibold">What would you like to talk about?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topics.map((t) => {
                    const on = picked.includes(t)
                    return (
                      <label key={t} className={`cursor-pointer rounded-md px-3.5 py-2 text-[0.875rem] ring-1 ring-inset transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold ${on ? 'bg-navy text-white ring-navy' : 'bg-white ring-line-strong hover:ring-navy/50'}`}>
                        <input type="checkbox" name="topics" value={t} checked={on} onChange={() => toggle(t)} className="sr-only" />
                        {t}
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-[0.875rem] font-semibold">How would you like to run it? <span className="font-normal text-muted">Optional</span></legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {models.map((m) => (
                    <label key={m} className="flex cursor-pointer items-center gap-3 rounded-md px-3.5 py-3 text-[0.875rem] ring-1 ring-inset ring-line-strong has-[:checked]:bg-gold-pale has-[:checked]:ring-gold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold">
                      <input type="radio" name="model" value={m} className="size-4 accent-[#0B1F3A]" />
                      {m}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.8125rem] text-muted">We use these details only to reply to you.</p>
                <Button type="submit" size="lg">Send to Falcon Incentives</Button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  )
}
