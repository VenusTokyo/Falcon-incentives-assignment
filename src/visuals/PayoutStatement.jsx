import { useState } from 'react'
import { Check, DummyTag } from '../components/ui.jsx'

/*
  The signature object: a seller's payout statement in which every figure
  carries a reference to the client file it came from. Hover or focus a line
  to see its source highlighted.
*/

const sources = {
  A: { file: 'Quota_Letters_FY26.xlsx', where: 'row 214' },
  B: { file: 'CRM_Bookings_Q3.csv', where: '38 deals' },
  C: { file: 'AE_Plan_FY26.pdf', where: 'section 4.2' },
  D: { file: 'CRM_Cancellations_Sep.csv', where: 'row 9' },
}

const lines = [
  { k: 'Q3 target', v: '$300,000', ref: 'A' },
  { k: 'Credited bookings', v: '$412,600', ref: 'B' },
  { k: 'Attainment', v: '137.5%', note: '412,600 ÷ 300,000', strong: true },
  { k: 'Tier 1 · up to 100% at 8.0%', v: '$24,000', ref: 'C', note: '300,000 × 8.0%' },
  { k: 'Tier 2 · 100–150% at 12.0%', v: '$13,512', ref: 'C', note: '112,600 × 12.0%' },
  { k: 'Cancelled deal', v: '−$1,240', ref: 'D', note: 'Deal #48211' },
]

const approvals = [
  { who: 'Comp admin', when: 'Oct 3' },
  { who: 'Sales director', when: 'Oct 4' },
  { who: 'Finance', when: 'Oct 6' },
]

export default function PayoutStatement({ animate = false, compact = false, className = '' }) {
  const [active, setActive] = useState(null)
  const d = (i) => (animate ? { animationDelay: `${250 + i * 110}ms` } : undefined)
  const lc = animate ? 'stmt-line' : ''

  return (
    <figure
      className={`relative overflow-hidden rounded-[10px] bg-white text-navy ring-1 ring-line ${className}`}
      aria-label="Example payout statement with dummy data"
    >
      {/* Header */}
      <div className="flex flex-col-reverse items-start gap-3 border-b border-line px-5 pb-4 pt-5 sm:flex-row sm:justify-between sm:gap-4 sm:px-7 sm:pt-6">
        <div>
          <p className="text-[0.6875rem] font-semibold text-muted">Payout statement</p>
          <p className="mt-1 font-display text-lg font-semibold leading-tight sm:text-xl">Q3 FY2026 · Jul 1 – Sep 30</p>
          <p className="mt-1 text-[0.8125rem] text-muted">A. Morgan · Enterprise AE, North America West</p>
        </div>
        <DummyTag className="shrink-0" />
      </div>

      {/* Lines */}
      <div className="px-5 py-3 sm:px-7 sm:py-4">
        <div className="hidden grid-cols-[1fr_auto_7.5rem] gap-4 pb-2 text-[0.6875rem] font-semibold text-muted sm:grid">
          <span>Line</span>
          <span>Source</span>
          <span className="text-right">Amount</span>
        </div>
        <ul>
          {lines.map((l, i) => {
            const on = active && l.ref === active
            return (
              <li
                key={l.k}
                data-line={l.ref}
                tabIndex={l.ref ? 0 : undefined}
                onMouseEnter={() => l.ref && setActive(l.ref)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => l.ref && setActive(l.ref)}
                onBlur={() => setActive(null)}
                style={d(i)}
                className={`${lc} -mx-2 grid grid-cols-[1fr_auto] items-baseline gap-x-4 rounded px-2 py-2.5 transition-colors sm:grid-cols-[1fr_auto_7.5rem] ${
                  i > 0 ? 'border-t border-line' : ''
                } ${on ? 'bg-gold-pale' : ''} ${l.ref ? 'cursor-default' : ''}`}
              >
                <span className="min-w-0">
                  <span className={`text-[0.875rem] ${l.strong ? 'font-semibold' : ''}`}>{l.k}</span>
                  {l.note && !compact && <span className="num block text-[0.75rem] text-muted">{l.note}</span>}
                </span>
                <span className="order-3 col-span-2 sm:order-none sm:col-span-1">
                  {l.ref && (
                    <span className={`num inline-flex items-center gap-1.5 text-[0.75rem] ${on ? 'text-navy' : 'text-muted'}`}>
                      <span className={`grid size-4 place-items-center rounded-sm text-[0.625rem] font-bold ${on ? 'bg-gold text-navy' : 'bg-navy/[0.06] text-navy/70'}`}>{l.ref}</span>
                      <span className="truncate">{sources[l.ref].file}</span>
                    </span>
                  )}
                </span>
                <span className={`num text-right text-[0.9375rem] ${l.strong ? 'font-semibold' : 'font-medium'}`}>{l.v}</span>
              </li>
            )
          })}
        </ul>

        {/* Total */}
        <div className="relative mt-2 pt-4" style={d(lines.length)}>
          <span aria-hidden className={`absolute inset-x-0 top-0 h-[2px] bg-gold ${animate ? 'stmt-rule' : ''}`} style={animate ? { animationDelay: `${250 + lines.length * 110}ms` } : undefined} />
          <div className={`${lc} flex items-baseline justify-between`} style={d(lines.length + 1)}>
            <span className="text-[0.9375rem] font-semibold">Q3 payout</span>
            <span className="num font-display text-[1.75rem] font-semibold tracking-tight sm:text-[2rem]">$36,272</span>
          </div>
        </div>
      </div>

      {/* Approvals */}
      <div className={`${lc} flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-cream px-5 py-3.5 text-[0.75rem] sm:px-7`} style={d(lines.length + 2)}>
        <span className="font-semibold text-muted">Approved</span>
        {approvals.map((a) => (
          <span key={a.who} className="inline-flex items-center gap-1.5">
            <span className="grid size-4 place-items-center rounded-full bg-navy text-white"><Check className="size-2.5" /></span>
            {a.who} <span className="num text-muted">{a.when}</span>
          </span>
        ))}
        <span className="num ml-auto text-muted">Paid Oct 15</span>
      </div>
    </figure>
  )
}

export { sources }
