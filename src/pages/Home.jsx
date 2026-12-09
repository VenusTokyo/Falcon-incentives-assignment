import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Container, DummyTag, TextLink } from '../components/ui.jsx'
import { CountUp, Lines, Reveal, draw, useInView } from '../components/motion.jsx'
import { AllocationBars, Histogram, PayoutCurve } from '../visuals/Charts.jsx'
import Trace from '../visuals/Trace.jsx'
import HeroBackdrop from '../visuals/HeroBackdrop.jsx'
import { CONTACT_EMAIL, FOUNDER } from '../content.js'

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <TraceSection />
      <Services />
      <AscentSection />
      <TwoWays />
      <Proof />
      <Conversation />
    </>
  )
}

/* ---------------------------------------------------------------- Hero */

function HeroCurve() {
  const [ref, on] = useInView({ threshold: 0 })
  // A payout curve drawn in the open space of the hero: steady, accelerating past target, then easing.
  const kinks = [
    { x: 520, y: 300, t: '100% of target', d: 1700 },
    { x: 800, y: 110, t: '150%', d: 2300 },
  ]
  return (
    <div aria-hidden className="pointer-events-none absolute bottom-[132px] right-0 hidden h-[34%] w-[62%] [mask-image:linear-gradient(to_right,transparent,black_22%)] md:block lg:bottom-[140px]">
      <svg ref={ref} viewBox="0 0 1000 400" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path
          d="M0,390 L520,300 L800,110 L1000,70"
          pathLength="1"
          fill="none"
          stroke="#C8932A"
          strokeOpacity="0.5"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          style={draw(on, 600, 2600)}
        />
      </svg>
      {kinks.map((k) => (
        <span
          key={k.t}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 transition-opacity duration-700"
          style={{ left: `${k.x / 10}%`, top: `${k.y / 4}%`, opacity: on ? 1 : 0, transitionDelay: `${k.d}ms` }}
        >
          <span className="size-1.5 rounded-full bg-gold/80 ring-4 ring-gold/10" />
        </span>
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy text-white">
      <HeroBackdrop />
      <HeroCurve />
      <Container className="relative flex flex-1 flex-col pb-8 pt-32 sm:pt-36 lg:pb-10 lg:pt-40">
        <Lines
          as="h1"
          immediate
          delay={150}
          step={130}
          className="display text-[3.4rem] sm:text-[5.5rem] lg:text-[min(8.6vw,8.75rem)]"
          lines={['Plans sellers trust.', 'Payouts finance', 'can trace.']}
          lineClass={['', 'lg:pl-[14vw]', 'lg:pl-[5vw] text-gold']}
        />

        <div className="mt-auto grid gap-8 border-t border-white/15 bg-gradient-to-b from-navy/70 to-navy/0 pt-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <Reveal immediate delay={700} className="lg:col-span-4">
            <p className="text-white/70">For global companies with large sales teams.</p>
          </Reveal>
          <Reveal immediate delay={800} className="lg:col-span-4">
            <p className="text-white/70">Built for your team to run, or fully managed by us.</p>
          </Reveal>
          <Reveal immediate delay={900} className="flex flex-wrap items-center gap-5 sm:col-span-2 lg:col-span-4 lg:justify-end">
            <Button to="/get-started" variant="light" size="lg">Get Started</Button>
            <TextLink to="/ascent" dark>See Ascent</TextLink>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Intro + numbers */

const roles = ['Sales operations and RevOps', 'Sales compensation and Total Rewards', 'Finance and FP&A', 'CROs and sales leaders', 'Consulting partners']

function Stat({ to, suffix, label, className = '' }) {
  return (
    <Reveal className={`flex min-h-[13rem] flex-col justify-between gap-6 border-t border-line-strong p-6 sm:min-h-[15rem] lg:p-7 ${className}`}>
      <p className="max-w-[13rem] text-[0.9375rem] text-muted">{label}</p>
      <p className="display-num self-end text-[6rem] text-navy sm:text-[7.5rem]">
        <CountUp to={to} suffix={suffix} />
      </p>
    </Reveal>
  )
}

function Intro() {
  return (
    <section className="bg-cream py-24 sm:py-36">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Lines
            className="display text-navy"
            lines={[
              <span key="a" className="flex items-baseline gap-4">
                <span className="text-[1.25rem] tracking-normal text-muted">At</span>
                <span className="text-[3.25rem] sm:text-[4.75rem]">Falcon</span>
              </span>,
              <span key="b" className="text-[3.25rem] sm:text-[4.75rem]">Incentives,</span>,
            ]}
          />
          <Reveal delay={200}>
            <p className="mt-10 max-w-md text-[1.1875rem] leading-relaxed text-navy sm:text-[1.3125rem]">
              we design how sellers earn, set quotas they accept, and run payouts accurately every period.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-14">
            <p className="text-[0.9375rem] text-muted">Built for</p>
            <ul className="mt-4 space-y-2 text-[1.0625rem] text-navy">
              {roles.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:col-span-7 lg:mt-40">
          <Stat to={15} suffix="+" label="Years in sales compensation" className="sm:border-r" />
          <Stat to={5} label="Services, from plan design to payout administration" />
          <Stat to={3} label="Ascent modules on one shared record" className="sm:border-r" />
          <Reveal className="flex min-h-[15rem] flex-col justify-between gap-6 bg-navy p-6 text-white lg:p-7">
            <p className="font-display text-[1.5rem] font-medium leading-tight tracking-[-0.02em] sm:text-[1.75rem]">
              Every figure ties back to your own files.
            </p>
            <Link to="/#trace" className="inline-flex items-center gap-2 text-[0.9375rem] text-white/80 hover:text-white">
              See how
              <svg viewBox="0 0 24 24" className="size-4 text-gold" fill="none" aria-hidden><path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Trace */

function TraceSection() {
  return (
    <section id="trace" className="scroll-mt-16 overflow-hidden bg-navy py-24 text-white sm:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Lines
            className="display text-[3rem] sm:text-[4.5rem] lg:col-span-8 lg:text-[6rem]"
            lines={['Every figure', 'ties back to', 'your own files.']}
            lineClass={['', 'lg:pl-[8vw]', 'text-gold']}
          />
          <Reveal className="lg:col-span-4 lg:pb-3">
            <p className="max-w-xs text-white/65">One seller’s Q3 payout, traced to the files it came from.</p>
          </Reveal>
        </div>
        <div className="mt-16 lg:mt-24">
          <Trace />
        </div>
        <Reveal className="mt-8 flex justify-end">
          <DummyTag dark />
        </Reveal>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Services */

const services = [
  { name: 'Plan design', body: 'How sellers earn, what is measured, how it pays.' },
  { name: 'Plan diagnostics', body: 'Do current plans pay for the results you want?', module: 'SalesComp Edge' },
  { name: 'Quota setting', body: 'Fair, achievable targets each year.', module: 'QuotaBridge' },
  { name: 'Capacity planning', body: 'How many sellers you need, and where.' },
  { name: 'Payout administration', body: 'Every period, with tiered approvals.', module: 'Falcon ICM' },
]

function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-white py-24 sm:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Lines className="display text-[3rem] text-navy sm:text-[4.5rem]" lines={['What we do']} />
          </div>
          <Reveal>
            <p className="max-w-[16rem] text-muted sm:text-right">Each runs on its own, or together.</p>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-navy">
          {services.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 70} className="group border-b border-line-strong">
              <div className="grid items-baseline gap-2 py-7 sm:py-9 lg:grid-cols-12 lg:gap-8">
                <h3 className="display flex items-center gap-4 text-[2.25rem] text-navy transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 sm:text-[3rem] lg:col-span-7 lg:text-[3.75rem]">
                  <span aria-hidden className="h-[3px] w-0 bg-gold transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-10" />
                  {s.name}
                </h3>
                <p className="text-muted lg:col-span-3">{s.body}</p>
                <p className="text-[0.8125rem] lg:col-span-2 lg:text-right">
                  {s.module && (<><span className="text-muted">Runs on </span><span className="font-semibold text-navy">{s.module}</span></>)}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Ascent */

function ModuleCard({ name, line, children, delay }) {
  return (
    <Reveal delay={delay} className="flex flex-col rounded-[14px] bg-white p-6 ring-1 ring-line sm:p-7">
      <p className="font-display text-[1.625rem] font-semibold tracking-[-0.02em] text-navy">{name}</p>
      <p className="mt-1 text-[0.9375rem] text-muted">{line}</p>
      <div className="mt-8 flex flex-1 flex-col justify-end">{children}</div>
    </Reveal>
  )
}

function AscentSection() {
  return (
    <section className="bg-cream py-24 sm:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Lines
              className="display text-[3rem] text-navy sm:text-[4.5rem] lg:text-[6rem]"
              lines={['Three modules.', 'One record.']}
              lineClass={['', 'lg:pl-[10vw]']}
            />
          </div>
          <Reveal className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end lg:pb-3 lg:text-right">
            <p className="max-w-xs text-muted">The quota you set is the quota you pay against.</p>
            <TextLink to="/ascent">Explore Ascent</TextLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          <ModuleCard name="QuotaBridge" line="Quota and territory planning" delay={0}>
            <AllocationBars />
          </ModuleCard>
          <ModuleCard name="Falcon ICM" line="Incentive calculation and statements" delay={120}>
            <PayoutCurve />
          </ModuleCard>
          <ModuleCard name="SalesComp Edge" line="Compensation plan diagnostics" delay={240}>
            <Histogram />
          </ModuleCard>
        </div>
        <Reveal className="mt-6"><DummyTag /></Reveal>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Two ways */

const ways = [
  { lines: ['Your team', 'runs it.'], items: ['We design the plan', 'We set up Ascent on your data', 'Your team runs each period'] },
  { lines: ['Fully managed', 'by us.'], items: ['We design the plan', 'We set up Ascent on your data', 'We run each period for you'] },
]

export function TwoWays({ id = 'ways-to-work' }) {
  return (
    <section id={id} className="scroll-mt-16 bg-navy py-24 text-white sm:py-36">
      <Container>
        <Reveal>
          <p className="max-w-md text-lg text-white/65">Same plan design, same platform, same audit trail. Your team approves every payout.</p>
        </Reveal>
        <div className="mt-12 grid border-t border-white/20 md:grid-cols-2">
          {ways.map((w, i) => (
            <div key={i} className={`py-10 md:py-14 ${i === 0 ? 'md:pr-12' : 'border-t border-white/20 md:border-l md:border-t-0 md:pl-12'}`}>
              <Lines className="display text-[3rem] sm:text-[4rem] lg:text-[5rem]" lines={w.lines} delay={i * 120} />
              <Reveal delay={200 + i * 120}>
                <ul className="mt-10 space-y-3">
                  {w.items.map((x) => (
                    <li key={x} className="flex items-center gap-3 text-white/80">
                      <span aria-hidden className="h-px w-5 bg-gold" />
                      {x}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Proof */

function QuoteCard({ delay }) {
  return (
    <Reveal delay={delay} className="flex min-h-[18rem] flex-col justify-between rounded-[14px] p-7 ring-1 ring-line-strong sm:p-9">
      <div className="flex gap-6">
        <span aria-hidden className="display -mt-2 text-[6rem] leading-[0.75] text-gold">“</span>
        <blockquote className="text-[1.125rem] leading-relaxed text-navy">
          [Client quote: one sentence from a sales compensation or RevOps leader about payout accuracy or disputes.]
        </blockquote>
      </div>
      <p className="mt-8 pl-[4.5rem] text-[0.875rem] text-muted">[Name], [Title]<br />[Industry]</p>
    </Reveal>
  )
}

function Proof() {
  const initials = FOUNDER.name.startsWith('[') ? 'FI' : FOUNDER.name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return (
    <section id="about" className="scroll-mt-16 bg-white py-24 sm:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Lines
              className="display text-[3rem] text-navy sm:text-[4.25rem]"
              lines={['More than 15', 'years in sales', 'compensation.']}
            />
            <Reveal delay={200} className="mt-10 flex items-center gap-5">
              {FOUNDER.photo ? (
                <img src={FOUNDER.photo} alt={FOUNDER.name} className="size-20 rounded-full object-cover" />
              ) : (
                <span aria-hidden className="grid size-20 place-items-center rounded-full bg-cream font-display text-xl font-semibold text-navy/50 ring-1 ring-line">{initials}</span>
              )}
              <div>
                <p className="font-display text-xl font-semibold">{FOUNDER.name}</p>
                <p className="text-[0.9375rem] text-muted">{FOUNDER.role}</p>
              </div>
            </Reveal>
          </div>
          <div className="grid content-end gap-4 sm:grid-cols-2 lg:col-span-7">
            <QuoteCard delay={0} />
            <QuoteCard delay={120} />
          </div>
        </div>

        <Reveal className="mt-20 grid grid-cols-2 border-t border-line-strong sm:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`grid h-24 place-items-center text-[0.8125rem] text-muted ${i > 0 ? 'sm:border-l sm:border-line' : ''}`}>[Client logo]</div>
          ))}
        </Reveal>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Conversation */

const underline =
  'block w-full border-0 border-b border-navy/25 bg-transparent px-0 pb-3 pt-2 text-lg text-navy placeholder:text-navy/45 focus:border-gold focus:outline-none focus:ring-0'

function Conversation() {
  const [sent, setSent] = useState(false)
  return (
    <section className="bg-cream py-24 sm:py-36">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Lines
            className="display text-[2.625rem] text-navy sm:text-[4.5rem] lg:text-[5.75rem]"
            lines={['Tell us how', 'your sellers are', 'paid today.']}
            lineClass={['', 'lg:pl-[6vw]', '']}
          />
        </div>
        <Reveal delay={200} className="lg:col-span-5 lg:pt-16">
          {sent ? (
            <div role="status">
              <p className="display text-[2.5rem] text-navy">Sent.</p>
              <p className="mt-4 text-muted">We’ll reply to your work email to set up a first call.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
              <p className="max-w-sm text-muted">Leave your details and we’ll reply to set up a first conversation.</p>
              <div className="mt-8 space-y-6">
                <label className="block"><span className="sr-only">Your name</span><input required name="name" autoComplete="name" placeholder="Your name" className={underline} /></label>
                <label className="block"><span className="sr-only">Work email</span><input required type="email" name="email" autoComplete="email" placeholder="Work email" className={underline} /></label>
                <label className="block"><span className="sr-only">Company</span><input required name="company" autoComplete="organization" placeholder="Company" className={underline} /></label>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[0.875rem] text-muted hover:text-navy">{CONTACT_EMAIL}</a>
                <Button type="submit" variant="navy" size="lg">Get Started</Button>
              </div>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
