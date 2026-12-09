import { useEffect, useRef, useState } from 'react'
import { Button, Container, DummyTag, TextLink } from '../components/ui.jsx'
import { Lines, Reveal, draw, useInView } from '../components/motion.jsx'
import { ApprovalQueue, Diagnostics, PayoutRun, PayoutStatement, QuotaView, Switcher, TieOut } from '../visuals/Screens.jsx'
import { AllocationBars, Histogram, PayoutCurve } from '../visuals/Charts.jsx'
import { TwoWays } from './Home.jsx'

export default function Ascent() {
  return (
    <>
      <Hero />
      <Modules />
      <PlanCycle />
      <UserViews />
      <TwoWays id="run-it" />
      <WhoDoesWhat />
    </>
  )
}

/* ---------------------------------------------------------------- Hero */

function Hero() {
  return (
    <section className="relative isolate bg-white">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 bg-navy bottom-40 sm:bottom-72" />
      <Container className="pt-28 sm:pt-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Lines
            as="h1"
            immediate
            delay={100}
            step={120}
            className="display text-[3.25rem] text-white sm:text-[5rem] lg:col-span-9 lg:text-[min(7.4vw,7.5rem)]"
            lines={['Quotas, payouts', 'and diagnostics', 'on one record.']}
            lineClass={['', 'lg:pl-[9vw]', 'text-gold']}
          />
          <Reveal delay={600} className="flex flex-col items-start gap-6 lg:col-span-3 lg:pb-4">
            <p className="text-white/70">The quota a seller is given is the quota they are paid against.</p>
            <Button to="/get-started" variant="light" size="lg">Get Started</Button>
          </Reveal>
        </div>

        <Reveal delay={300} className="mt-16 rounded-[22px] bg-navy-mid p-2 shadow-lift ring-1 ring-white/10 sm:mt-24 sm:p-3">
          <div className="flex items-center justify-between px-3 pb-3 pt-2 sm:px-5 sm:pt-3">
            <img src="/brand/icon-white.png" alt="" className="h-5 w-auto opacity-90" />
            <p className="text-[0.75rem] text-white/45">FY2026 · North America</p>
          </div>
          <Switcher
            dark
            auto={7000}
            className="px-1 sm:px-2"
            tabs={[
              { label: 'QuotaBridge', sub: 'Quota and territory planning', render: (on) => <QuotaView active={on} /> },
              { label: 'Falcon ICM', sub: 'Calculation and approvals', render: (on) => <PayoutRun active={on} /> },
              { label: 'SalesComp Edge', sub: 'Plan diagnostics', render: (on) => <Diagnostics active={on} /> },
            ]}
          />
        </Reveal>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Modules */

const modules = [
  {
    name: 'QuotaBridge',
    what: 'Quota and territory planning',
    does: ['Top-down and bottom-up allocation', 'Manager changes within set limits', 'Quota letters and change history'],
    chart: (dark) => <AllocationBars dark={dark} big />,
    caption: 'FY2026 quota by region',
    figure: '$48.0M allocated',
  },
  {
    name: 'Falcon ICM',
    what: 'Incentive calculation and payout statements',
    does: ['Plan versions with version control', 'Exception queue with tiered approvals', 'A statement for every seller'],
    chart: (dark) => <PayoutCurve dark={dark} />,
    caption: 'AE plan payout curve',
    figure: 'Three tiers',
  },
  {
    name: 'SalesComp Edge',
    what: 'Compensation plan diagnostics',
    does: ['Attainment by role and region', 'Payouts compared with performance', 'Standard plan-review views'],
    chart: (dark) => <Histogram dark={dark} h="h-56" />,
    caption: 'Sellers by attainment, Q1–Q3',
    figure: '26 of 49 at target',
  },
]

/* Desktop: the text scrolls, the chart panel stays put and redraws for each module.
   Phones: each module carries its own chart. */
function Modules() {
  const [active, setActive] = useState(0)
  const blocks = useRef([])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-48% 0px -48% 0px' },
    )
    blocks.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])
  const m = modules[active]

  return (
    <section id="modules" className="scroll-mt-16 bg-white py-24 sm:py-32 lg:py-20">
      <Container>
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            {modules.map((mod, i) => (
              <article
                key={mod.name}
                className="border-t border-line-strong py-14 first:border-navy lg:flex lg:min-h-[76vh] lg:flex-col lg:justify-center lg:border-0 lg:py-0 lg:transition-opacity lg:duration-700"
                style={{ '--o': active === i ? 1 : 0.18 }}
              >
                <div data-i={i} ref={(el) => (blocks.current[i] = el)} className="lg:opacity-[var(--o)] lg:transition-opacity lg:duration-700">
                  <Lines as="h2" className="display text-[3rem] text-navy sm:text-[4.5rem] lg:text-[5rem]" lines={[mod.name]} />
                  <p className="mt-4 text-lg text-muted">{mod.what}</p>
                  <ul className="mt-10 space-y-3.5">
                    {mod.does.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-[1.0625rem]">
                        <span aria-hidden className="h-px w-6 bg-gold" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <Reveal className="mt-10 rounded-[18px] bg-navy p-6 text-white sm:p-8 lg:hidden">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.8125rem] text-white/55">{mod.caption}</p>
                      <p className="display mt-1 text-[1.75rem]">{mod.figure}</p>
                    </div>
                    <DummyTag dark />
                  </div>
                  <div className="mt-8">{mod.chart(true)}</div>
                </Reveal>
              </article>
            ))}
          </div>

          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-[calc(50vh-17.5rem)] flex h-[35rem] flex-col rounded-[24px] bg-navy p-10 text-white shadow-lift">
              <div className="flex items-start justify-between gap-6">
                <div key={active} className="panel-in">
                  <p className="text-[0.875rem] text-white/55">{m.caption}</p>
                  <p className="display mt-2 text-[2.5rem]">{m.figure}</p>
                </div>
                <DummyTag dark />
              </div>
              <div className="flex flex-1 items-center">
                <div key={active} className="w-full">{m.chart(true)}</div>
              </div>
              {/* where you are in the three modules */}
              <div className="flex gap-2" aria-hidden>
                {modules.map((mod, i) => (
                  <span key={mod.name} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/12">
                    <span className={`block h-full origin-left bg-gold transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${i <= active ? 'scale-x-100' : 'scale-x-0'}`} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Plan cycle */

const cycle = [
  { t: 'Plan capacity', m: 'Capacity planning' },
  { t: 'Set quotas', m: 'QuotaBridge' },
  { t: 'Calculate', m: 'Falcon ICM' },
  { t: 'Pay and explain', m: 'Falcon ICM' },
  { t: 'Review the plan', m: 'SalesComp Edge' },
]

function PlanCycle() {
  const [ref, on] = useInView({ threshold: 0.35 })
  return (
    <section className="overflow-hidden bg-navy py-24 text-white sm:py-36">
      <Container>
        <Lines
          className="display text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem]"
          lines={['From capacity plan', 'to payout.']}
          lineClass={['', 'lg:pl-[12vw] text-gold']}
        />
        <div ref={ref} className="relative mt-20">
          {/* the thread that joins every step */}
          <svg aria-hidden viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute left-0 right-0 top-[1.4rem] hidden h-[2px] w-full lg:block">
            <path d="M0,1 L100,1" pathLength="1" stroke="#C8932A" strokeWidth="2" style={draw(on, 100, 2200)} />
          </svg>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {cycle.map((c, i) => (
              <li
                key={c.t}
                className="relative transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(14px)', transitionDelay: `${300 + i * 380}ms` }}
              >
                <span className="relative grid size-11 place-items-center rounded-full bg-navy font-display text-lg font-semibold text-gold ring-1 ring-gold">{i + 1}</span>
                <p className="display mt-8 text-[2rem] sm:text-[2.25rem]">{c.t}</p>
                <p className="mt-3 text-[0.9375rem] text-white/55">{c.m}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- What a user sees */

function UserViews() {
  return (
    <section className="bg-cream py-24 sm:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Lines
              className="display text-[3rem] text-navy sm:text-[4.5rem] lg:text-[5.5rem]"
              lines={['Same numbers.', 'Three views.']}
              lineClass={['', 'lg:pl-[8vw]']}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:pb-3">
            <p className="text-muted">Sellers see how they were paid. Admins see what needs a decision. Finance sees whether it ties out.</p>
          </Reveal>
        </div>
        <Reveal className="mt-14">
          <Switcher
            tabs={[
              { label: 'Seller', sub: 'Payout statement', render: () => <div className="max-w-3xl"><PayoutStatement /></div> },
              { label: 'Compensation admin', sub: 'Exceptions and approvals', render: (on) => <ApprovalQueue active={on} /> },
              { label: 'Finance', sub: 'Tie-out to source', render: (on) => <TieOut active={on} /> },
            ]}
          />
        </Reveal>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- Who does what */

const rows = [
  ['Sales compensation plan design', 'Falcon Incentives', 'Falcon Incentives'],
  ['Ascent setup on your data', 'Falcon Incentives', 'Falcon Incentives'],
  ['Imports and calculations each period', 'Your team', 'Falcon Incentives'],
  ['Exception queue', 'Your team', 'Falcon Incentives'],
  ['Tiered approvals', 'Your team', 'Your team'],
  ['Seller payout statements', 'Your team', 'Falcon Incentives'],
]

const US = 'Falcon Incentives'
const ways = [
  { col: 1, t: 'Your team runs it' },
  { col: 2, t: 'Fully managed by us' },
]

function WhoDoesWhat() {
  const [ref, on] = useInView({ threshold: 0.2 })
  const ease = 'cubic-bezier(0.22,1,0.36,1)'
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Lines className="display text-[2.5rem] text-navy sm:text-[3.5rem]" lines={['Who does what,', 'each period']} />
          <TextLink to="/get-started">Talk through both</TextLink>
        </div>

        <div ref={ref} className="mt-14 border-t border-navy">
          {/* the two ways, side by side and equal */}
          <div className="grid grid-cols-2 gap-x-4 py-8 sm:grid-cols-[1.3fr_1fr_1fr] sm:gap-x-8">
            <span className="hidden sm:block" />
            {ways.map((w, k) => {
              const ours = rows.filter((r) => r[w.col] === US).length
              return (
                <div key={w.t}>
                  <p className="display text-[1.625rem] text-navy sm:text-[2.25rem]">{w.t}</p>
                  <div className="mt-5 flex h-2 gap-[3px] overflow-hidden rounded-full">
                    <span className="h-full origin-left rounded-l-full bg-gold" style={{ width: `${((rows.length - ours) / rows.length) * 100}%`, transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 1000ms ${ease} ${200 + k * 150}ms` }} />
                    <span className="h-full origin-left rounded-r-full bg-navy" style={{ width: `${(ours / rows.length) * 100}%`, transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 1000ms ${ease} ${500 + k * 150}ms` }} />
                  </div>
                  <dl className="num mt-3 grid gap-1 text-[0.8125rem] text-muted sm:flex sm:gap-5">
                    <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-gold" /><dt>Your team</dt><dd className="font-semibold text-navy">{rows.length - ours}</dd></div>
                    <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-navy" /><dt>Falcon Incentives</dt><dd className="font-semibold text-navy">{ours}</dd></div>
                  </dl>
                </div>
              )
            })}
          </div>

          {rows.map((r, i) => (
            <div
              key={r[0]}
              className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line-strong py-5 sm:grid-cols-[1.3fr_1fr_1fr] sm:items-center sm:gap-x-8"
              style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(8px)', transition: `opacity 600ms ${ease} ${600 + i * 90}ms, transform 600ms ${ease} ${600 + i * 90}ms` }}
            >
              <p className="col-span-2 text-[1.0625rem] font-medium text-navy sm:col-span-1">{r[0]}</p>
              {[r[1], r[2]].map((who, j) => (
                <Who key={j} who={who} />
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Who({ who }) {
  const us = who === US
  return (
    <span
      className={`inline-flex items-center gap-2 justify-self-start whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium sm:text-[0.875rem] ${
        us ? 'bg-navy text-white' : 'bg-gold-pale text-navy ring-1 ring-inset ring-gold/35'
      }`}
    >
      <span className={`size-1.5 rounded-full ${us ? 'bg-gold' : 'bg-navy'}`} />
      {who}
    </span>
  )
}
