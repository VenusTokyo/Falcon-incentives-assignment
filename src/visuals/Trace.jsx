import { useEffect, useState } from 'react'
import { draw, useInView } from '../components/motion.jsx'

/*
  One seller's Q3 payout, worked out in the open.
  It reads left to right like a sum: bookings ÷ target = attainment → payout.
  Each figure counts up in turn, its source file surfaces beneath it, and the
  approvals draw in as a timeline. Dummy data throughout.
*/

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Ticker({ to, start, delay = 0, decimals = 0, prefix = '', suffix = '', duration = 1300 }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!start) return
    if (reduced()) return setV(to)
    let raf, t0
    const id = setTimeout(() => {
      const tick = (t) => {
        t0 ??= t
        const p = Math.min(1, (t - t0) / duration)
        setV(to * (1 - Math.pow(1 - p, 4)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => {
      clearTimeout(id)
      cancelAnimationFrame(raf)
    }
  }, [start, to, delay, duration])
  const text = `${prefix}${v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`
  return <span className="num" aria-hidden>{text}</span>
}

function Source({ file, where, on, delay }) {
  return (
    <span
      className="mt-6 flex items-start gap-2.5 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(8px)', transitionDelay: `${delay}ms` }}
    >
      <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-gold" fill="none" aria-hidden>
        <path d="M4 1.5h5l3.5 3.5v9.5h-8.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M9 1.5V5h3.5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <span className="min-w-0">
        <span className="num block truncate text-[0.875rem] text-white/85">{file}</span>
        <span className="block text-[0.8125rem] text-white/45">{where}</span>
      </span>
    </span>
  )
}

function Operator({ sign, on, delay }) {
  return (
    <span
      aria-hidden
      className="absolute left-0 top-[6.4rem] z-10 hidden size-9 place-items-center rounded-full bg-navy font-display text-lg text-gold ring-1 ring-gold/50 transition-[opacity,transform] duration-500 lg:grid"
      style={{ opacity: on ? 1 : 0, transform: on ? 'translateX(-50%) scale(1)' : 'translateX(-50%) scale(0.6)', transitionDelay: `${delay}ms` }}
    >
      {sign}
    </span>
  )
}

/* timing (ms after the section enters view) */
const T = { book: 0, target: 450, att: 900, pay: 1400, src: 600, tiers: 2100, approvals: 2600 }

const tiers = [
  ['Tier 1', '300,000 × 8%', '$24,000'],
  ['Tier 2', '112,600 × 12%', '$13,512'],
  ['Cancelled deal', '#48211', '−$1,240'],
]

const approvals = [
  ['Comp admin', 'Oct 3'],
  ['Sales director', 'Oct 4'],
  ['Finance', 'Oct 6'],
  ['Paid', 'Oct 15'],
]

export default function Trace() {
  const [ref, on] = useInView({ threshold: 0.3 })

  return (
    <div ref={ref}>
      <p className="sr-only">
        Example with dummy data: credited bookings of $412,600 from CRM_Bookings_Q3.csv, divided by a Q3 target of $300,000 from
        Quota_Letters_FY26.xlsx, gives 137.5% attainment. Under the plan in AE_Plan_FY26.pdf the payout is $24,000 plus $13,512, less
        $1,240 for a cancelled deal: $36,272. Approved by the comp admin on Oct 3, the sales director on Oct 4 and finance on Oct 6;
        paid Oct 15.
      </p>

      {/* the sum */}
      <div aria-hidden className="grid border-y border-white/15 lg:grid-cols-[1fr_1fr_0.85fr_1.35fr]">
        <Cell label="Credited bookings" on={on}>
          <Big><Ticker to={412600} prefix="$" start={on} delay={T.book} /></Big>
          <Source file="CRM_Bookings_Q3.csv" where="38 deals, Jul–Sep" on={on} delay={T.src} />
        </Cell>

        <Cell label="Q3 target" on={on} op="÷" opDelay={T.target - 150}>
          <Big><Ticker to={300000} prefix="$" start={on} delay={T.target} /></Big>
          <Source file="Quota_Letters_FY26.xlsx" where="Row 214" on={on} delay={T.src + 300} />
        </Cell>

        <Cell label="Attainment" on={on} op="=" opDelay={T.att - 150}>
          <Big><Ticker to={137.5} decimals={1} suffix="%" start={on} delay={T.att} /></Big>
          <p className="num mt-6 text-[0.875rem] text-white/45" style={{ opacity: on ? 1 : 0, transition: `opacity 700ms ease ${T.att + 900}ms` }}>
            412,600 ÷ 300,000
          </p>
        </Cell>

        <Cell label="Q3 payout" on={on} op="→" opDelay={T.pay - 150} highlight>
          <Big gold><Ticker to={36272} prefix="$" start={on} delay={T.pay} duration={1600} /></Big>
          <ul className="mt-6 space-y-2.5">
            {tiers.map(([k, calc, v], i) => (
              <li
                key={k}
                className="grid grid-cols-[1fr_auto] items-baseline gap-3 border-t border-white/10 pt-2.5 text-[0.875rem] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(6px)', transitionDelay: `${T.tiers + i * 160}ms` }}
              >
                <span className="text-white/75">
                  {k} <span className="num text-white/40">{calc}</span>
                </span>
                <span className="num font-semibold text-white">{v}</span>
              </li>
            ))}
          </ul>
          <Source file="AE_Plan_FY26.pdf" where="Section 4.2, rate table" on={on} delay={T.tiers + 500} />
        </Cell>
      </div>

      {/* approvals, drawn as a timeline */}
      <div aria-hidden className="mt-14 grid gap-8 lg:grid-cols-[1fr_3.2fr] lg:items-center">
        <p className="text-[0.9375rem] text-white/55">Approved in tiers, then paid</p>
        <div className="relative">
          <svg viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute left-[6px] right-[6px] top-[5px] hidden h-[2px] w-[calc(100%-12px)] sm:block">
            <path d="M0,1 L100,1" pathLength="1" stroke="#C8932A" strokeOpacity="0.7" strokeWidth="1.5" style={draw(on, T.approvals, 1600)} />
          </svg>
          <ol className="relative grid grid-cols-2 gap-y-6 sm:block sm:h-[4.75rem]">
            {approvals.map(([who, when], i) => {
              const last = i === approvals.length - 1
              const d = T.approvals + 200 + i * 420
              return (
                <li
                  key={who}
                  className={`flex flex-col whitespace-nowrap sm:absolute sm:top-0 ${i === 0 ? '' : last ? 'sm:-translate-x-full sm:items-end sm:text-right' : 'sm:-translate-x-1/2 sm:items-center sm:text-center'}`}
                  style={{ left: `${(i / (approvals.length - 1)) * 100}%` }}
                >
                  <span
                    className={`size-3 rounded-full transition-[transform,background-color] duration-500 ${last ? 'bg-gold' : 'bg-white'} `}
                    style={{ transform: on ? 'scale(1)' : 'scale(0)', transitionDelay: `${d}ms` }}
                  />
                  <span className="mt-4 transition-opacity duration-500" style={{ opacity: on ? 1 : 0, transitionDelay: `${d + 100}ms` }}>
                    <span className={`block font-display text-lg font-semibold ${last ? 'text-gold' : 'text-white'}`}>{who}</span>
                    <span className="num block text-[0.8125rem] text-white/45">{when}</span>
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}

function Cell({ label, children, op, opDelay = 0, on, highlight = false }) {
  return (
    <div className={`relative border-white/15 px-0 py-8 max-lg:border-t max-lg:first:border-t-0 lg:border-l lg:px-8 lg:py-10 lg:first:border-l-0 lg:first:pl-0 ${highlight ? 'lg:bg-white/[0.03]' : ''}`}>
      {op && <Operator sign={op} on={on} delay={opDelay} />}
      <p className="text-[0.875rem] text-white/55">{label}</p>
      {children}
    </div>
  )
}

function Big({ children, gold = false }) {
  return (
    <p style={{ letterSpacing: '-0.012em' }} className={`display-num mt-4 whitespace-nowrap text-[3.25rem] sm:text-[4rem] lg:text-[clamp(2.75rem,4.2vw,4rem)] ${gold ? 'text-gold' : 'text-white'}`}>
      {children}
    </p>
  )
}
