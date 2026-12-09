import { Button, Check, Container, DummyTag, TextLink } from '../components/ui.jsx'
import { Lines, Reveal, draw, useInView } from '../components/motion.jsx'
import { ApprovalQueue, Diagnostics, PayoutStatement, QuotaView, Switcher, TieOut } from '../visuals/Screens.jsx'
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

        <Reveal delay={300} className="mt-16 rounded-[18px] bg-navy-mid p-2 shadow-lift ring-1 ring-white/10 sm:mt-24 sm:p-3">
          <div className="flex items-center justify-between px-3 pb-1 pt-2 sm:px-4">
            <p className="font-display text-[0.9375rem] font-semibold text-white">Ascent</p>
            <p className="text-[0.75rem] text-white/50">North America · FY2026</p>
          </div>
          <Switcher
            dark
            className="px-1 sm:px-2"
            tabs={[
              { label: 'QuotaBridge', sub: 'Quota and territory planning', render: () => <QuotaView /> },
              { label: 'Falcon ICM', sub: 'Calculation and approvals', render: () => <ApprovalQueue /> },
              { label: 'SalesComp Edge', sub: 'Plan diagnostics', render: () => <Diagnostics /> },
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
    chart: <AllocationBars />,
    caption: 'FY2026 quota by region, $48.0M allocated',
  },
  {
    name: 'Falcon ICM',
    what: 'Incentive calculation and payout statements',
    does: ['Plan versions with version control', 'Exception queue with tiered approvals', 'A statement for every seller'],
    chart: <PayoutCurve />,
    caption: 'AE plan payout curve, three tiers',
  },
  {
    name: 'SalesComp Edge',
    what: 'Compensation plan diagnostics',
    does: ['Attainment by role and region', 'Payouts compared with performance', 'Standard plan-review views'],
    chart: <Histogram />,
    caption: '49 sellers by attainment, Q1–Q3',
  },
]

function Modules() {
  return (
    <section id="modules" className="scroll-mt-16 bg-white pb-24 pt-28 sm:pb-36 sm:pt-40">
      <Container>
        <div className="border-t border-navy">
          {modules.map((m, i) => (
            <div key={m.name} className="grid gap-10 border-b border-line-strong py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
              <div className="lg:col-span-5">
                <Lines className="display text-[3rem] text-navy sm:text-[4.25rem]" lines={[m.name]} />
                <Reveal delay={150}>
                  <p className="mt-3 text-lg text-muted">{m.what}</p>
                  <ul className="mt-10 space-y-3">
                    {m.does.map((d) => (
                      <li key={d} className="flex items-center gap-3">
                        <span aria-hidden className="h-px w-5 bg-gold" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
              <Reveal delay={i * 60} className="rounded-[16px] bg-cream p-6 ring-1 ring-line sm:p-10 lg:col-span-6 lg:col-start-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[0.875rem] font-semibold text-navy">{m.caption}</p>
                  <DummyTag />
                </div>
                <div className="mt-8">{m.chart}</div>
              </Reveal>
            </div>
          ))}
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
            <path d="M0,1 L100,1" pathLength="1" stroke="#C8932A" strokeWidth="2" vectorEffect="non-scaling-stroke" style={draw(on, 100, 2200)} />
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
              { label: 'Compensation admin', sub: 'Exceptions and approvals', render: () => <ApprovalQueue /> },
              { label: 'Finance', sub: 'Tie-out to source', render: () => <TieOut /> },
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

function WhoDoesWhat() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Lines className="display text-[2.5rem] text-navy sm:text-[3.5rem]" lines={['Who does what,', 'each period']} />
          <TextLink to="/get-started">Talk through both</TextLink>
        </div>
        <Reveal className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-t border-navy text-left">
            <thead>
              <tr className="text-[0.8125rem] text-muted">
                <th className="py-4 pr-6 font-semibold">Task</th>
                <th className="py-4 pr-6 font-semibold">Your team runs it</th>
                <th className="py-4 font-semibold">Fully managed by us</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t border-line-strong">
                  <th scope="row" className="py-5 pr-6 text-[1.0625rem] font-medium">{r[0]}</th>
                  {[r[1], r[2]].map((c, j) => (
                    <td key={j} className="py-5 pr-6">
                      <span className="inline-flex items-center gap-2 text-[0.9375rem]">
                        <Check className={`size-3.5 ${c === 'Your team' ? 'text-navy' : 'text-gold-ink'}`} />
                        {c}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </section>
  )
}
