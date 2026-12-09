import { useState } from 'react'
import { Check, Container } from '../components/ui.jsx'
import { Lines, Reveal, draw, useInView } from '../components/motion.jsx'
import { CONTACT_EMAIL } from '../content.js'

const roles = ['sales operations', 'sales compensation', 'finance', 'sales leadership', 'consulting', 'another team']
const topics = ['Plan design', 'Plan diagnostics', 'Quota setting', 'Capacity planning', 'Payout administration', 'Ascent platform']
const models = ['Your team runs it', 'Fully managed by us', 'Not sure yet']

export default function GetStarted() {
  const [sent, setSent] = useState(null)
  return (
    <>
      <section id="form" className="bg-cream pb-24 pt-28 sm:pb-32 sm:pt-36 lg:pt-40">
        <Container>{sent ? <Sent {...sent} /> : <Form onSent={setSent} />}</Container>
      </section>
      <NextSteps />
    </>
  )
}

/* ---------------------------------------------------------------- Form: a sentence to complete */

const blank =
  'mx-1 inline-block max-w-full rounded-none border-0 border-b-2 border-navy/25 bg-transparent px-1 pb-0.5 align-baseline text-navy transition-colors placeholder:text-navy/30 focus:border-gold focus:outline-none focus:ring-0'

function Blank({ label, width, ...rest }) {
  return (
    <label className="inline">
      <span className="sr-only">{label}</span>
      <input required className={blank} style={{ width }} {...rest} />
    </label>
  )
}

function Form({ onSent }) {
  const [picked, setPicked] = useState([])
  const [model, setModel] = useState('')
  const [role, setRole] = useState('')
  const toggle = (t) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        onSent({ name: String(f.get('name')).trim().split(' ')[0], email: f.get('email') })
      }}
    >
      <div className="mb-14 flex flex-col gap-5 border-b border-navy/15 pb-10 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <Lines
          as="h1"
          immediate
          delay={80}
          className="display text-[3.75rem] text-navy sm:text-[5.5rem] lg:text-[7.5rem]"
          lines={['Get Started']}
        />
        <Reveal immediate delay={350}>
          <p className="max-w-xs text-lg text-muted lg:mb-3 lg:max-w-[17rem] lg:text-right">Tell us a little about you, and we’ll set up a first call.</p>
        </Reveal>
      </div>

      <Reveal immediate delay={450}>
        <p className="display text-[2.125rem] leading-[1.35] text-navy sm:text-[3rem] lg:text-[3.75rem] lg:leading-[1.3]">
          My name is <Blank label="Your name" name="name" autoComplete="name" placeholder="your name" width="9.5ch" />,
          I work in{' '}
          <label className="relative inline-block">
            <span className="sr-only">Your team</span>
            <select
              required
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ width: `${(role || 'your team').length * 0.43 + 1.5}em` }}
              className={`${blank} cursor-pointer appearance-none pr-[1.1em] invalid:text-navy/30`}
            >
              <option value="" disabled>your team</option>
              {roles.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute bottom-[0.35em] right-1 size-[0.45em] text-gold" fill="none" aria-hidden>
              <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </label>{' '}
          at <Blank label="Company" name="company" autoComplete="organization" placeholder="company" width="8ch" />.
          You can reach me at <Blank label="Work email" name="email" type="email" autoComplete="email" placeholder="work email" width="12ch" />.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-12 border-t border-navy/15 pt-10 lg:grid-cols-12 lg:gap-10">
        <Reveal as="fieldset" className="lg:col-span-7">
          <legend className="text-[0.9375rem] text-muted">I’d like to talk about</legend>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {topics.map((t) => {
              const on = picked.includes(t)
              return (
                <label
                  key={t}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[0.9375rem] font-medium ring-1 ring-inset transition-all duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold ${
                    on ? 'bg-navy text-white ring-navy' : 'bg-white text-navy ring-navy/20 hover:ring-navy/50'
                  }`}
                >
                  <input type="checkbox" name="topics" value={t} checked={on} onChange={() => toggle(t)} className="sr-only" />
                  <span className={`grid place-items-center overflow-hidden transition-all duration-300 ${on ? 'w-3.5 opacity-100' : 'w-0 opacity-0'}`}>
                    <Check className="size-3.5 text-gold" />
                  </span>
                  {t}
                </label>
              )
            })}
          </div>
        </Reveal>

        <Reveal as="fieldset" delay={100} className="lg:col-span-5">
          <legend className="text-[0.9375rem] text-muted">How you’d run it <span className="text-navy/40">· optional</span></legend>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {models.map((m) => (
              <label
                key={m}
                className={`inline-flex cursor-pointer items-center rounded-full px-5 py-2.5 text-[0.9375rem] font-medium ring-1 ring-inset transition-all duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold ${
                  model === m ? 'bg-gold text-navy ring-gold' : 'bg-white text-navy ring-navy/20 hover:ring-navy/50'
                }`}
              >
                <input type="radio" name="model" value={m} checked={model === m} onChange={() => setModel(m)} className="sr-only" />
                {m}
              </label>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-navy/15 pt-10 sm:flex-row sm:items-center">
        <p className="max-w-md text-[0.9375rem] text-muted">
          We use these details only to reply to you. Or write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-navy underline decoration-gold decoration-2 underline-offset-4">{CONTACT_EMAIL}</a>
        </p>
        <button
          type="submit"
          className="group inline-flex h-16 items-center gap-4 rounded-full bg-navy pl-8 pr-3 text-lg font-semibold text-white transition-colors hover:bg-navy-mid"
        >
          Get Started
          <span className="grid size-11 place-items-center rounded-full bg-gold text-navy transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
              <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </Reveal>
    </form>
  )
}

/* ---------------------------------------------------------------- Sent */

function Sent({ name, email }) {
  return (
    <div role="status" className="py-6">
      <Lines
        immediate
        as="p"
        className="display text-[3rem] text-navy sm:text-[4.5rem] lg:text-[6rem]"
        lines={[`Thank you${name ? `, ${name}` : ''}.`, 'It’s on its way.']}
        lineClass={['', 'lg:pl-[8vw] text-gold-ink']}
      />
      <Reveal immediate delay={500}>
        <p className="mt-10 max-w-lg text-lg text-muted">
          We’ll reply to <span className="font-semibold text-navy">{email}</span> to set up a first call. Here’s what happens next.
        </p>
      </Reveal>
    </div>
  )
}

/* ---------------------------------------------------------------- What happens next */

const next = [
  { t: 'Your note reaches our team', d: 'Read by people who work on sales compensation.' },
  { t: 'We reply to set up a call', d: 'Within [response time], with a few times that suit you.' },
  { t: 'We talk through your plans', d: 'Your plans, quota process and payout cycle, and what you want to change.' },
]

function NextSteps() {
  const [ref, on] = useInView({ threshold: 0.35 })
  return (
    <section className="bg-navy py-24 text-white sm:py-32">
      <Container>
        <Lines className="display text-[3rem] sm:text-[4.5rem]" lines={['What happens next']} />
        <div ref={ref} className="relative mt-16">
          <svg aria-hidden viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute left-0 top-[1.3rem] hidden h-[2px] w-full md:block">
            <path d="M0,1 L100,1" pathLength="1" stroke="#C8932A" strokeOpacity="0.7" strokeWidth="1.5" style={draw(on, 150, 1800)} />
          </svg>
          <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
            {next.map((n, i) => (
              <li
                key={n.t}
                className="relative transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(14px)', transitionDelay: `${300 + i * 500}ms` }}
              >
                <span className="relative grid size-11 place-items-center rounded-full bg-navy font-display text-lg font-semibold text-gold ring-1 ring-gold">{i + 1}</span>
                <p className="display mt-8 text-[1.875rem] sm:text-[2.25rem]">{n.t}</p>
                <p className="mt-3 max-w-xs text-white/60">{n.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
