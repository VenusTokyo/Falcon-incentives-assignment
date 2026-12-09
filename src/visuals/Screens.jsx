import { useEffect, useId, useRef, useState } from 'react'
import { Check, DummyTag } from '../components/ui.jsx'
import { useInView } from '../components/motion.jsx'
import PayoutStatement from './PayoutStatement.jsx'

/* Product screens for the Ascent page. Every figure is invented and labelled as dummy data. */

const ease = 'cubic-bezier(0.22,1,0.36,1)'
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const rise = (on, delay = 0, y = 10) => ({
  opacity: on ? 1 : 0,
  transform: on ? 'none' : `translateY(${y}px)`,
  transition: `opacity 700ms ${ease} ${delay}ms, transform 700ms ${ease} ${delay}ms`,
})

/** Plays when the screen is on screen and, inside a switcher, when its tab is the one showing. */
function usePlay(active = true, threshold = 0.25) {
  const [ref, seen] = useInView({ threshold })
  return [ref, seen && active]
}

function Count({ to, on, delay = 0, decimals = 0, prefix = '', suffix = '', duration = 1300 }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!on) return setV(0)
    if (reduced()) return setV(to)
    let raf
    const id = setTimeout(() => {
      let t0
      const step = (t) => {
        t0 ??= t
        const p = Math.min(1, (t - t0) / duration)
        setV(to * (1 - Math.pow(1 - p, 4)))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, delay)
    return () => {
      clearTimeout(id)
      cancelAnimationFrame(raf)
    }
  }, [on, to, delay, duration])
  return (
    <>
      {prefix}
      {v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </>
  )
}

function Stat({ children, label, on, delay = 0, gold = false }) {
  return (
    <div style={rise(on, delay)}>
      <p style={{ letterSpacing: '-0.015em' }} className={`display-num whitespace-nowrap text-[2.25rem] sm:text-[3rem] ${gold ? 'text-gold-ink' : 'text-navy'}`}>{children}</p>
      <p className="mt-2 text-[0.8125rem] leading-snug text-muted">{label}</p>
    </div>
  )
}

/* ---------- Shared frame ---------- */

export function ScreenFrame({ title, meta, children, className = '' }) {
  return (
    <figure className={`overflow-hidden rounded-[14px] bg-white text-navy ring-1 ring-line ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4 sm:px-8 sm:py-5">
        <div className="min-w-0">
          <p className="font-display text-base font-semibold leading-tight sm:text-lg">{title}</p>
          {meta && <p className="num mt-1 text-[0.75rem] text-muted">{meta}</p>}
        </div>
        <DummyTag />
      </div>
      <div className="px-5 py-7 sm:px-8 sm:py-9">{children}</div>
    </figure>
  )
}

/* ---------- QuotaBridge: quota and territory planning ---------- */

const regions = [
  { r: 'West', hc: 14, fin: 14.6, v: 1.4 },
  { r: 'Central', hc: 9, fin: 8.4, v: -2.3 },
  { r: 'East', hc: 16, fin: 16.9, v: 0.6 },
  { r: 'Canada', hc: 6, fin: 5.1, v: -1.9 },
  { r: 'Federal', hc: 4, fin: 3.0, v: 0 },
]
const tints = ['bg-navy', 'bg-navy/75', 'bg-navy/55', 'bg-navy/35', 'bg-navy/20']
const LIMIT = 5
const SCALE = 6 // half-width of the adjustment chart, in percent

export function QuotaView({ active = true, className = '' }) {
  const [ref, on] = usePlay(active)
  return (
    <ScreenFrame title="FY2026 quota allocation · North America" meta="Top-down target $48.0M · 49 sellers · 5 regions" className={className}>
      <div ref={ref} className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        {/* allocation */}
        <div>
          <Stat on={on} label="allocated of the $48.0M top-down target">
            <Count on={on} to={48} decimals={1} prefix="$" suffix="M" />
          </Stat>
          <div className="mt-8 flex h-3.5 gap-[3px] overflow-hidden rounded-full" role="img" aria-label="Quota split by region: West $14.6M, Central $8.4M, East $16.9M, Canada $5.1M, Federal $3.0M">
            {regions.map((x, i) => (
              <span
                key={x.r}
                className={`h-full origin-left ${tints[i]}`}
                style={{ width: `${(x.fin / 48) * 100}%`, transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 900ms ${ease} ${250 + i * 140}ms` }}
              />
            ))}
          </div>
          <dl className="mt-6 grid grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-5">
            {regions.map((x, i) => (
              <div key={x.r} style={rise(on, 600 + i * 90, 6)}>
                <dt className="flex items-center gap-2 text-[0.75rem] text-muted">
                  <span className={`size-2 rounded-full ${tints[i]}`} />
                  {x.r}
                </dt>
                <dd className="num mt-1 font-semibold">${x.fin.toFixed(1)}M</dd>
                <dd className="num text-[0.75rem] text-muted">{x.hc} sellers</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* manager adjustments against the limit */}
        <div>
          <p className="font-display text-[1.0625rem] font-semibold">Manager changes vs. top-down</p>
          <p className="mt-1 text-[0.8125rem] text-muted">Each region inside the ±{LIMIT}% limit</p>
          <div className="mt-6 grid grid-cols-[4rem_1fr] gap-x-3">
            <ul className="space-y-1">
              {regions.map((x) => (
                <li key={x.r} className="flex h-9 items-center text-[0.75rem] text-muted">{x.r}</li>
              ))}
            </ul>
            <div>
              <div className="relative">
                {/* the allowed band and the zero line */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 rounded-[6px] bg-gold-pale"
                  style={{ left: `${50 - (LIMIT / SCALE) * 50}%`, right: `${50 - (LIMIT / SCALE) * 50}%`, opacity: on ? 1 : 0, transition: `opacity 800ms ${ease} 200ms` }}
                />
                <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-navy/25" />
                <ul className="relative space-y-1">
                  {regions.map((x, i) => {
                    const w = (Math.abs(x.v) / SCALE) * 50
                    const neg = x.v < 0
                    return (
                      <li key={x.r} className="relative h-9">
                        <span
                          className={`absolute top-1/2 h-2.5 rounded-full bg-navy ${neg ? 'origin-right' : 'origin-left'}`}
                          style={{
                            [neg ? 'right' : 'left']: '50%',
                            width: `${Math.max(w, 0.6)}%`,
                            transform: on ? 'translateY(-50%) scaleX(1)' : 'translateY(-50%) scaleX(0)',
                            transition: `transform 900ms ${ease} ${500 + i * 120}ms`,
                          }}
                        />
                        <span
                          className="num absolute top-1/2 -translate-y-1/2 text-[0.75rem] font-semibold"
                          style={{ [neg ? 'right' : 'left']: `calc(50% + ${w}% + 0.5rem)`, opacity: on ? 1 : 0, transition: `opacity 500ms ${ease} ${1100 + i * 120}ms` }}
                        >
                          {x.v > 0 ? '+' : x.v < 0 ? '−' : ''}
                          {Math.abs(x.v).toFixed(1)}%
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="num relative mt-2 h-4 text-[0.6875rem] text-gold-ink">
                <span className="absolute -translate-x-1/2" style={{ left: `${50 - (LIMIT / SCALE) * 50}%` }}>−{LIMIT}%</span>
                <span className="absolute left-1/2 -translate-x-1/2 text-muted">0</span>
                <span className="absolute -translate-x-1/2" style={{ left: `${50 + (LIMIT / SCALE) * 50}%` }}>+{LIMIT}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScreenFrame>
  )
}

/* ---------- Falcon ICM: the quarter's payout run ---------- */

const run = [
  { t: 'Import', d: 'Oct 1', s: 'done' },
  { t: 'Calculate', d: 'Oct 2', s: 'done' },
  { t: 'Exceptions', d: '4 found', s: 'done' },
  { t: 'Approvals', d: '2 waiting', s: 'now' },
  { t: 'Pay', d: 'Oct 15', s: 'next' },
]
const waiting = [
  { type: 'Split credit', detail: 'Deal #47702 · 2 sellers', who: 'Sales director', amt: '$86,000' },
  { type: 'New-hire ramp', detail: 'M. Chen · month 2 of 3', who: 'Finance', amt: '$2,500' },
]

function Node({ s }) {
  if (s === 'done')
    return (
      <span className="relative z-10 grid size-[1.375rem] shrink-0 place-items-center rounded-full bg-navy text-white">
        <Check className="size-3" />
      </span>
    )
  if (s === 'now')
    return (
      <span className="pulse-gold relative z-10 grid size-[1.375rem] shrink-0 place-items-center rounded-full border-2 border-gold bg-white">
        <span className="size-2 rounded-full bg-gold" />
      </span>
    )
  return <span className="relative z-10 size-[1.375rem] shrink-0 rounded-full bg-white ring-1 ring-inset ring-line-strong" />
}

export function PayoutRun({ active = true, className = '' }) {
  const [ref, on] = usePlay(active)
  const now = run.findIndex((r) => r.s === 'now')
  return (
    <ScreenFrame title="Q3 payout run" meta="AE and SE plans · all regions" className={className}>
      <div ref={ref}>
        <div className="grid grid-cols-3 gap-4 sm:gap-10">
          <Stat on={on} label="statements calculated"><Count on={on} to={1284} /></Stat>
          <Stat on={on} delay={120} label="total Q3 payouts"><Count on={on} to={4.19} decimals={2} prefix="$" suffix="M" delay={120} /></Stat>
          <Stat on={on} delay={240} gold label="exceptions, 2 waiting"><Count on={on} to={4} delay={240} duration={700} /></Stat>
        </div>

        <ol className="relative mt-12 grid gap-5 sm:grid-cols-5 sm:gap-0" aria-label="Payout run steps">
          {/* horizontal track, sm and up */}
          <span aria-hidden className="absolute left-[10%] right-[10%] top-[0.6875rem] hidden h-px bg-line-strong sm:block" />
          <span
            aria-hidden
            className="absolute left-[10%] top-[0.625rem] hidden h-[2px] origin-left bg-gold sm:block"
            style={{ width: `${now * 20}%`, transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 1500ms ${ease} 500ms` }}
          />
          {/* vertical track, phones */}
          <span aria-hidden className="absolute bottom-3 left-[0.6875rem] top-3 w-px bg-line-strong sm:hidden" />
          <span
            aria-hidden
            className="absolute left-[0.625rem] top-3 w-[2px] origin-top bg-gold sm:hidden"
            style={{ height: `calc((100% - 1.5rem) * ${now / (run.length - 1)})`, transform: on ? 'scaleY(1)' : 'scaleY(0)', transition: `transform 1500ms ${ease} 500ms` }}
          />
          {run.map((r, i) => (
            <li key={r.t} className="relative flex items-center gap-4 sm:flex-col sm:items-center sm:gap-3 sm:text-center" style={rise(on, 450 + i * 260, 6)}>
              <Node s={r.s} />
              <div>
                <p className="text-[0.9375rem] font-semibold">{r.t}</p>
                <p className={`num text-[0.8125rem] ${r.s === 'now' ? 'font-semibold text-gold-ink' : 'text-muted'}`}>{r.d}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-x-10 border-t border-line sm:grid-cols-2">
          {waiting.map((w, i) => (
            <div key={w.type} className="flex items-center justify-between gap-4 border-b border-line py-4 sm:border-b-0" style={rise(on, 1700 + i * 150, 6)}>
              <div className="min-w-0">
                <p className="text-[0.9375rem] font-medium">{w.type}</p>
                <p className="text-[0.75rem] text-muted">{w.detail}</p>
              </div>
              <div className="text-right">
                <p className="num font-semibold">{w.amt}</p>
                <p className="text-[0.75rem] text-gold-ink">Awaiting {w.who.toLowerCase()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScreenFrame>
  )
}

/* ---------- SalesComp Edge: plan diagnostics ---------- */

const bins = [
  { b: '<50%', n: 3 },
  { b: '50–75%', n: 6 },
  { b: '75–100%', n: 14 },
  { b: '100–125%', n: 15, hit: true },
  { b: '125–150%', n: 8, hit: true },
  { b: '>150%', n: 3, hit: true },
]

export function Diagnostics({ active = true, className = '' }) {
  const [ref, on] = usePlay(active)
  return (
    <ScreenFrame title="Plan review · AE plan FY2026" meta="Q1–Q3 results · 49 sellers" className={className}>
      <div ref={ref} className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div>
          <p className="font-display text-[1.0625rem] font-semibold">Sellers by attainment</p>
          <div className="relative mt-8">
            <div className="flex h-48 items-end gap-2 sm:gap-3" role="img" aria-label="Histogram: 23 sellers below target, 26 at or above target">
              {bins.map((x, i) => (
                <div key={x.b} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="num text-[0.8125rem] font-semibold" style={{ opacity: on ? 1 : 0, transition: `opacity 500ms ${ease} ${800 + i * 100}ms` }}>{x.n}</span>
                  <div
                    className={`w-full origin-bottom rounded-t-[4px] ${x.hit ? 'bg-gold' : 'bg-navy/85'}`}
                    style={{ height: `${(x.n / 15) * 100}%`, transform: on ? 'scaleY(1)' : 'scaleY(0)', transition: `transform 1100ms ${ease} ${150 + i * 100}ms` }}
                  />
                </div>
              ))}
            </div>
            {/* target sits between the 75–100% and 100–125% bins */}
            <span aria-hidden className="absolute -top-4 bottom-0 left-1/2 border-l border-dashed border-navy/40" style={{ opacity: on ? 1 : 0, transition: `opacity 600ms ${ease} 1200ms` }} />
            <span className="absolute -top-6 left-1/2 ml-2 text-[0.6875rem] font-semibold" style={{ opacity: on ? 1 : 0, transition: `opacity 600ms ${ease} 1200ms` }}>Target</span>
          </div>
          <div className="mt-2 flex gap-2 border-t border-line pt-2 sm:gap-3">
            {bins.map((x) => (
              <span key={x.b} className="num flex-1 text-center text-[0.625rem] text-muted sm:text-[0.6875rem]">{x.b}</span>
            ))}
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-line">
          <div className="lg:pb-5" style={rise(on, 300)}>
            <dt className="text-[0.8125rem] text-muted lg:order-2">Median attainment</dt>
            <dd style={{ letterSpacing: '-0.015em' }} className="display-num mt-2 text-[2.25rem] sm:text-[2.75rem]"><Count on={on} to={102} suffix="%" delay={300} /></dd>
          </div>
          <div className="lg:py-5" style={rise(on, 420)}>
            <dt className="text-[0.8125rem] text-muted">At or above target</dt>
            <dd style={{ letterSpacing: '-0.015em' }} className="display-num mt-2 text-[2.25rem] sm:text-[2.75rem]"><Count on={on} to={26} delay={420} /><span className="text-navy/35"> / 49</span></dd>
          </div>
          <div className="lg:pt-5" style={rise(on, 540)}>
            <dt className="text-[0.8125rem] text-muted">Payouts to the top 20%</dt>
            <dd style={{ letterSpacing: '-0.015em' }} className="display-num mt-2 text-[2.25rem] text-gold-ink sm:text-[2.75rem]"><Count on={on} to={41} suffix="%" delay={540} /></dd>
          </div>
        </dl>
      </div>
    </ScreenFrame>
  )
}

/* ---------- Comp admin: exceptions moving through approvals ---------- */

const stages = ['Comp admin', 'Sales director', 'Finance', 'Approved']
const exceptions = [
  { type: 'Split credit', detail: 'Deal #47702 · 2 sellers', amt: '$86,000', at: 1 },
  { type: 'New-hire ramp', detail: 'M. Chen · month 2 of 3', amt: '$2,500', at: 2 },
  { type: 'Territory change', detail: 'R. Okafor · from Aug 12', amt: '$14,300', at: 4 },
  { type: 'Cancelled deal', detail: 'Deal #48211 · A. Morgan', amt: '−$1,240', at: 4 },
]
const headShift = (i) => (i === 0 ? 'translateX(-0.5rem)' : i === stages.length - 1 ? 'translateX(calc(-100% + 0.5rem))' : 'translateX(-50%)')

function Track({ at, on, delay }) {
  const reach = Math.min(at, stages.length - 1)
  return (
    <div className="relative h-5">
      <span aria-hidden className="absolute left-2 right-2 top-1/2 h-px bg-line-strong" />
      <span
        aria-hidden
        className="absolute left-2 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-gold"
        style={{ width: `calc((100% - 1rem) * ${reach / (stages.length - 1)})`, transform: on ? 'translateY(-50%) scaleX(1)' : 'translateY(-50%) scaleX(0)', transition: `transform 1100ms ${ease} ${delay}ms` }}
      />
      {stages.map((s, i) => {
        const done = i < at
        const now = i === at
        return (
          <span
            key={s}
            className="absolute top-1/2"
            style={{ left: `calc(0.5rem + (100% - 1rem) * ${i / (stages.length - 1)})`, transform: 'translate(-50%, -50%)' }}
          >
            <span
              className={`block rounded-full transition-all duration-500 ${
                done ? 'size-3 bg-navy' : now ? 'pulse-gold size-3.5 bg-gold' : 'size-3 bg-white ring-1 ring-inset ring-line-strong'
              }`}
              style={{ opacity: on ? 1 : 0, transitionDelay: `${delay + i * 180}ms` }}
            />
          </span>
        )
      })}
    </div>
  )
}

export function ApprovalQueue({ active = true, className = '' }) {
  const [ref, on] = usePlay(active)
  return (
    <ScreenFrame title="Q3 exceptions and approvals" meta="1,284 statements calculated · 4 exceptions · 2 waiting" className={className}>
      <div ref={ref}>
        <div className="hidden grid-cols-[1.2fr_0.6fr_2fr] gap-8 pb-3 sm:grid">
          <span />
          <span />
          <div className="relative h-4 text-[0.6875rem] font-semibold text-muted">
            {stages.map((s, i) => (
              <span key={s} className="absolute whitespace-nowrap" style={{ left: `calc(0.5rem + (100% - 1rem) * ${i / (stages.length - 1)})`, transform: headShift(i) }}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <ul>
          {exceptions.map((x, i) => {
            const done = x.at >= stages.length - 1
            return (
              <li key={x.detail} className="grid gap-3 border-t border-line py-5 sm:grid-cols-[1.2fr_0.6fr_2fr] sm:items-center sm:gap-8" style={rise(on, i * 140, 6)}>
                <div className="flex items-baseline justify-between gap-4 sm:block">
                  <div>
                    <p className="text-[0.9375rem] font-medium">{x.type}</p>
                    <p className="text-[0.75rem] text-muted">{x.detail}</p>
                  </div>
                  <p className="num font-semibold sm:hidden">{x.amt}</p>
                </div>
                <p className="num hidden text-right font-semibold sm:block">{x.amt}</p>
                <div>
                  <Track at={x.at} on={on} delay={300 + i * 140} />
                  <p className={`mt-1.5 text-[0.75rem] sm:hidden ${done ? 'text-navy' : 'font-semibold text-gold-ink'}`}>{done ? 'Approved' : `Awaiting ${stages[x.at].toLowerCase()}`}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </ScreenFrame>
  )
}

/* ---------- Finance: every total against its source ---------- */

const ties = [
  { k: 'Credited bookings', calc: '$61.42M', src: '$61.42M', file: 'CRM_Bookings_Q3.csv' },
  { k: 'Sellers on plan', calc: '1,284', src: '1,284', file: 'HRIS_Roster_Sep.xlsx' },
  { k: 'Total Q3 payouts', calc: '$4,186,430', src: '$4,186,430', file: 'Payroll_Export_Oct.csv' },
  { k: 'Accrued vs. paid', calc: '$4,186,430', src: '$4,210,000', file: 'GL_Accrual_Q3.xlsx', diff: '−0.6%' },
]

export function TieOut({ active = true, className = '' }) {
  const [ref, on] = usePlay(active)
  return (
    <ScreenFrame title="Q3 tie-out to source" meta="Every total checked against the file it came from" className={className}>
      <div ref={ref}>
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
          <Stat on={on} label="totals tie out to the cent">
            <Count on={on} to={3} duration={700} /><span className="text-navy/35"> of 4</span>
          </Stat>
          <p className="max-w-xs text-[0.8125rem] text-muted" style={rise(on, 200)}>The one gap is the accrual, booked before two late exceptions were approved.</p>
        </div>
        <div className="hidden grid-cols-[1.1fr_2fr] gap-8 pb-3 text-[0.6875rem] font-semibold text-muted sm:grid">
          <span>Figure</span>
          <span className="flex justify-between"><span>Ascent</span><span>Source file</span></span>
        </div>
        <ul>
          {ties.map((x, i) => {
            const d = 300 + i * 200
            return (
              <li key={x.k} className="grid gap-3 border-t border-line py-5 sm:grid-cols-[1.1fr_2fr] sm:items-center sm:gap-8" style={rise(on, i * 120, 6)}>
                <div>
                  <p className="text-[0.9375rem] font-medium">{x.k}</p>
                  <p className="num text-[0.75rem] text-muted">{x.file}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="num shrink-0 text-[0.875rem] font-semibold sm:text-[0.9375rem]">{x.calc}</span>
                  <span className="relative h-5 flex-1">
                    <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-line" />
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-left ${x.diff ? 'bg-navy/20' : 'bg-gold'}`}
                      style={{ transform: on ? 'translateY(-50%) scaleX(1)' : 'translateY(-50%) scaleX(0)', transition: `transform 900ms ${ease} ${d}ms` }}
                    />
                    <span
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(0.4)', transition: `opacity 400ms ${ease} ${d + 700}ms, transform 500ms ${ease} ${d + 700}ms` }}
                    >
                      {x.diff ? (
                        <span className="num whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[0.6875rem] font-semibold text-muted ring-1 ring-line-strong">{x.diff}</span>
                      ) : (
                        <span className="grid size-6 place-items-center rounded-full bg-gold text-navy" title="Ties out">
                          <Check className="size-3.5" />
                        </span>
                      )}
                    </span>
                  </span>
                  <span className="num shrink-0 text-[0.875rem] font-semibold sm:text-[0.9375rem]">{x.src}</span>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </ScreenFrame>
  )
}

/* ---------- Tabbed switcher ---------- */

/**
 * tabs: [{ label, sub, render(active) }]
 * auto: milliseconds per tab; the active tab fills a gold line, then moves on.
 * Cycling stops for good once someone picks a tab, pauses on hover and off screen,
 * and never starts when reduced motion is set.
 */
export function Switcher({ tabs, dark = false, auto = 0, className = '' }) {
  const [i, setI] = useState(0)
  const [cycling, setCycling] = useState(auto > 0)
  const [visible, setVisible] = useState(true)
  const box = useRef(null)
  const id = useId()

  useEffect(() => {
    if (reduced()) setCycling(false)
  }, [])
  useEffect(() => {
    if (!auto || !box.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [auto])

  const pick = (j) => {
    setI(j)
    setCycling(false)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') pick((i + 1) % tabs.length)
    if (e.key === 'ArrowLeft') pick((i - 1 + tabs.length) % tabs.length)
  }

  return (
    <div ref={box} className={`group/sw ${className}`}>
      <div
        role="tablist"
        aria-label="Choose a view"
        onKeyDown={onKey}
        className={`flex overflow-x-auto overflow-y-hidden border-b [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${dark ? 'border-white/12' : 'border-line-strong'}`}
      >
        {tabs.map((t, j) => {
          const on = j === i
          return (
            <button
              key={t.label}
              role="tab"
              id={`${id}-t${j}`}
              aria-selected={on}
              aria-controls={`${id}-p${j}`}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(j)}
              className={`relative min-w-0 flex-1 px-2 pb-4 pt-2 text-left transition-colors duration-300 sm:flex-none sm:shrink-0 sm:px-6 ${
                dark ? (on ? 'text-white' : 'text-white/45 hover:text-white/80') : on ? 'text-navy' : 'text-muted hover:text-navy'
              }`}
            >
              <span className="block font-display text-[0.875rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[1.25rem]">{t.label}</span>
              {t.sub && <span className={`mt-0.5 hidden text-[0.8125rem] sm:block ${dark ? 'text-white/45' : 'text-muted'}`}>{t.sub}</span>}
              <span aria-hidden className={`absolute inset-x-2 bottom-0 h-[2px] overflow-hidden sm:inset-x-6 ${on ? (dark ? 'bg-white/15' : 'bg-navy/10') : ''}`}>
                {on &&
                  (cycling ? (
                    <span
                      key={i}
                      className="tab-progress block h-full bg-gold group-hover/sw:[animation-play-state:paused]"
                      style={{ '--dur': `${auto}ms`, animationPlayState: visible ? undefined : 'paused' }}
                      onAnimationEnd={() => setI((i + 1) % tabs.length)}
                    />
                  ) : (
                    <span className="block h-full bg-gold" />
                  ))}
              </span>
            </button>
          )
        })}
      </div>
      {/* every panel sits in the same cell, so switching never changes the height */}
      <div className="grid pt-6">
        {tabs.map((t, j) => {
          const on = j === i
          return (
            <div
              key={t.label}
              role="tabpanel"
              id={`${id}-p${j}`}
              aria-labelledby={`${id}-t${j}`}
              aria-hidden={!on}
              inert={!on}
              className={`[grid-area:1/1] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'opacity-100' : 'pointer-events-none invisible translate-y-2 opacity-0'}`}
            >
              {t.render(on)}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { PayoutStatement }
