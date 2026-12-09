import { useId, useState } from 'react'
import { Check, DummyTag } from '../components/ui.jsx'
import PayoutStatement from './PayoutStatement.jsx'

/* ---------- Shared frame for platform screens ---------- */

export function ScreenFrame({ title, meta, children, className = '' }) {
  return (
    <figure className={`overflow-hidden rounded-[10px] bg-white text-navy ring-1 ring-line ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="font-display text-base font-semibold leading-tight sm:text-lg">{title}</p>
          {meta && <p className="num mt-0.5 text-[0.75rem] text-muted">{meta}</p>}
        </div>
        <DummyTag />
      </div>
      <div className="px-5 py-4 sm:px-6 sm:py-5">{children}</div>
    </figure>
  )
}

const th = 'pb-2 text-left text-[0.6875rem] font-semibold text-muted'
const td = 'num border-t border-line py-2.5 text-[0.8125rem]'

/* ---------- QuotaBridge: quota and territory planning ---------- */

const regions = [
  { r: 'West', hc: 14, td: 14.4, bu: 14.9, fin: 14.6, v: '+1.4%' },
  { r: 'Central', hc: 9, td: 8.6, bu: 8.1, fin: 8.4, v: '−2.3%' },
  { r: 'East', hc: 16, td: 16.8, bu: 17.5, fin: 16.9, v: '+0.6%' },
  { r: 'Canada', hc: 6, td: 5.2, bu: 4.9, fin: 5.1, v: '−1.9%' },
  { r: 'Federal', hc: 4, td: 3.0, bu: 3.2, fin: 3.0, v: '0.0%' },
]

export function QuotaView({ className = '' }) {
  return (
    <ScreenFrame title="FY2026 quota allocation · North America" meta="Top-down target $48.0M · 49 sellers" className={className}>
      <div className="mb-4 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy/[0.07]">
          <div className="h-full w-full rounded-full bg-navy" />
        </div>
        <p className="num shrink-0 text-[0.75rem] font-semibold">$48.0M of $48.0M allocated</p>
      </div>
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[30rem]">
          <thead>
            <tr>
              <th className={th}>Region</th>
              <th className={`${th} text-right`}>Sellers</th>
              <th className={`${th} text-right`}>Top-down</th>
              <th className={`${th} text-right`}>Bottom-up</th>
              <th className={`${th} text-right`}>Final</th>
              <th className={`${th} text-right`}>vs. top-down</th>
            </tr>
          </thead>
          <tbody>
            {regions.map((x) => (
              <tr key={x.r}>
                <td className={`${td} font-medium`}>{x.r}</td>
                <td className={`${td} text-right`}>{x.hc}</td>
                <td className={`${td} text-right text-muted`}>${x.td.toFixed(1)}M</td>
                <td className={`${td} text-right text-muted`}>${x.bu.toFixed(1)}M</td>
                <td className={`${td} text-right font-semibold`}>${x.fin.toFixed(1)}M</td>
                <td className={`${td} text-right`}>
                  <span className="inline-flex items-center gap-1.5">
                    {x.v}
                    <span className="grid size-3.5 place-items-center rounded-full bg-gold-pale text-gold-ink" title="Within ±5% limit"><Check className="size-2.5" /></span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[0.75rem] text-muted">All regions within the ±5% manager adjustment limit. Change history kept for each edit.</p>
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

export function Diagnostics({ className = '' }) {
  const max = 15
  return (
    <ScreenFrame title="Plan review · AE plan FY2026" meta="Q1–Q3 results · 49 sellers" className={className}>
      <div className="grid gap-6 sm:grid-cols-[1fr_11rem]">
        <div>
          <p className="text-[0.75rem] font-semibold text-muted">Sellers by attainment</p>
          <div className="mt-3 flex h-40 items-end gap-2" role="img" aria-label="Histogram: 23 sellers below target, 26 at or above target">
            {bins.map((x) => (
              <div key={x.b} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className="num text-[0.75rem] font-semibold">{x.n}</span>
                <div
                  className={`w-full rounded-t-[3px] ${x.hit ? 'bg-gold' : 'bg-navy/80'}`}
                  style={{ height: `${(x.n / max) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2 border-t border-line pt-2">
            {bins.map((x) => (
              <span key={x.b} className="num flex-1 text-center text-[0.625rem] text-muted sm:text-[0.6875rem]">{x.b}</span>
            ))}
          </div>
          <div className="mt-3 flex gap-5 text-[0.75rem] text-muted">
            <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-[2px] bg-navy/80" />Below target</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-[2px] bg-gold" />At or above target</span>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 sm:grid-cols-1 sm:gap-0 sm:divide-y sm:divide-line">
          {[
            ['Median attainment', '102%'],
            ['At or above target', '26 of 49'],
            ['Payout to top 20%', '41%'],
          ].map(([k, v]) => (
            <div key={k} className="sm:py-3 sm:first:pt-0">
              <dt className="text-[0.6875rem] text-muted">{k}</dt>
              <dd className="num mt-0.5 font-display text-xl font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </ScreenFrame>
  )
}

/* ---------- Falcon ICM: comp admin approval queue ---------- */

const exceptions = [
  { type: 'Split credit', detail: 'Deal #47702 · 2 sellers', amt: '$86,000', status: 'Awaiting sales director' },
  { type: 'New-hire ramp', detail: 'M. Chen · month 2 of 3', amt: '$2,500', status: 'Awaiting finance' },
  { type: 'Territory change', detail: 'R. Okafor · from Aug 12', amt: '$14,300', status: 'Approved' },
  { type: 'Cancelled deal', detail: 'Deal #48211 · A. Morgan', amt: '−$1,240', status: 'Approved' },
]

export function ApprovalQueue({ className = '' }) {
  return (
    <ScreenFrame title="Q3 exceptions and approvals" meta="1,284 statements calculated · 4 exceptions · 2 awaiting approval" className={className}>
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[30rem]">
          <thead>
            <tr>
              <th className={th}>Exception</th>
              <th className={`${th} text-right`}>Amount</th>
              <th className={`${th} pl-6`}>Status</th>
            </tr>
          </thead>
          <tbody>
            {exceptions.map((x) => {
              const done = x.status === 'Approved'
              return (
                <tr key={x.detail}>
                  <td className={td}>
                    <span className="block font-medium">{x.type}</span>
                    <span className="text-[0.75rem] text-muted">{x.detail}</span>
                  </td>
                  <td className={`${td} text-right font-medium`}>{x.amt}</td>
                  <td className={`${td} pl-6`}>
                    <span className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-[0.75rem] font-medium ${done ? 'bg-navy/[0.06] text-navy' : 'bg-gold-pale text-gold-ink'}`}>
                      {done ? <Check className="size-3" /> : <span className="size-1.5 rounded-full bg-gold" />}
                      {x.status}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </ScreenFrame>
  )
}

/* ---------- Finance: tie-out to source ---------- */

const ties = [
  { k: 'Credited bookings', calc: '$61.42M', src: '$61.42M', file: 'CRM_Bookings_Q3.csv' },
  { k: 'Sellers on plan', calc: '1,284', src: '1,284', file: 'HRIS_Roster_Sep.xlsx' },
  { k: 'Total Q3 payouts', calc: '$4,186,430', src: '$4,186,430', file: 'Payroll_Export_Oct.csv' },
  { k: 'Accrued vs. paid', calc: '$4,186,430', src: '$4,210,000', file: 'GL_Accrual_Q3.xlsx', diff: '−0.6%' },
]

export function TieOut({ className = '' }) {
  return (
    <ScreenFrame title="Q3 tie-out to source" meta="Every total checked against the file it came from" className={className}>
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[32rem]">
          <thead>
            <tr>
              <th className={th}>Figure</th>
              <th className={`${th} text-right`}>Ascent</th>
              <th className={`${th} text-right`}>Source file</th>
              <th className={`${th} pl-5`}>Result</th>
            </tr>
          </thead>
          <tbody>
            {ties.map((x) => (
              <tr key={x.k}>
                <td className={td}>
                  <span className="block font-medium">{x.k}</span>
                  <span className="text-[0.75rem] text-muted">{x.file}</span>
                </td>
                <td className={`${td} text-right`}>{x.calc}</td>
                <td className={`${td} text-right`}>{x.src}</td>
                <td className={`${td} pl-5`}>
                  {x.diff ? (
                    <span className="text-[0.75rem] text-muted">Accrual variance {x.diff}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold"><Check className="size-3.5 text-gold-ink" />Ties out</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ScreenFrame>
  )
}

/* ---------- Tabbed switcher (modules or roles) ---------- */

export function Switcher({ tabs, dark = false, className = '' }) {
  const [i, setI] = useState(0)
  const id = useId()
  const onKey = (e) => {
    if (e.key === 'ArrowRight') setI((i + 1) % tabs.length)
    if (e.key === 'ArrowLeft') setI((i - 1 + tabs.length) % tabs.length)
  }
  const T = tabs[i]
  return (
    <div className={className}>
      <div role="tablist" aria-label="Choose a view" onKeyDown={onKey} className={`flex gap-1 overflow-x-auto border-b ${dark ? 'border-line-dark' : 'border-line'}`}>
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
              onClick={() => setI(j)}
              className={`relative shrink-0 px-3 pb-3 pt-1 text-left transition-colors sm:px-4 ${
                dark ? (on ? 'text-white' : 'text-white/55 hover:text-white/85') : on ? 'text-navy' : 'text-muted hover:text-navy'
              }`}
            >
              <span className="block text-[0.9375rem] font-semibold">{t.label}</span>
              {t.sub && <span className={`hidden text-[0.75rem] sm:block ${dark ? 'text-white/50' : 'text-muted'}`}>{t.sub}</span>}
              <span aria-hidden className={`absolute inset-x-3 -bottom-px h-[2px] bg-gold transition-opacity sm:inset-x-4 ${on ? 'opacity-100' : 'opacity-0'}`} />
            </button>
          )
        })}
      </div>
      <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} className="pt-6">
        {T.caption && <p className={`mb-5 max-w-2xl text-[0.9375rem] ${dark ? 'text-white/70' : 'text-muted'}`}>{T.caption}</p>}
        <div key={i}>{T.render()}</div>
      </div>
    </div>
  )
}

export { PayoutStatement }
