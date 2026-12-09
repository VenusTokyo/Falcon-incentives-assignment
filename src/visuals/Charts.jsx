import { draw, useInView } from '../components/motion.jsx'

/* All charts use invented numbers and are labelled as dummy data where shown. */

const ease = 'cubic-bezier(0.22,1,0.36,1)'

/* ---------- Payout curve: attainment vs. payout, with tiers ---------- */
// Payout as % of target incentive. Rates match the payout statement: 8% to target, 12% to 150%, 4% above.
const pay = (a) => (a <= 100 ? a : a <= 150 ? 100 + 1.5 * (a - 100) : 175 + 0.5 * (a - 150))

export function PayoutCurve({ dark = false, className = '', marker = 137.5 }) {
  const [ref, on] = useInView({ threshold: 0.35 })
  const W = 560, H = 320, L = 44, B = 36, T = 16, R = 16
  const x = (a) => L + (a / 200) * (W - L - R)
  const y = (p) => H - B - (p / 225) * (H - B - T)
  const pts = [0, 100, 150, 200].map((a) => `${x(a)},${y(pay(a))}`)
  const d = `M${pts.join(' L')}`
  const area = `${d} L${x(200)},${y(0)} L${x(0)},${y(0)} Z`
  const ink = dark ? '#FFFFFF' : '#0B1F3A'
  const sub = dark ? 'rgba(255,255,255,0.45)' : '#5A6A7E'
  const grid = dark ? 'rgba(255,255,255,0.1)' : 'rgba(11,31,58,0.1)'
  const mx = x(marker), my = y(pay(marker))

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} role="img" aria-label="Payout curve: 8% rate up to target, 12% between 100% and 150% of target, 4% above. Dummy data.">
      <defs>
        <linearGradient id={`pc-fill-${dark}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#C8932A" stopOpacity="0.22" />
          <stop offset="1" stopColor="#C8932A" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 50, 100, 150, 200].map((a) => (
        <g key={a}>
          <line x1={x(a)} x2={x(a)} y1={T} y2={H - B} stroke={grid} strokeDasharray={a === 100 || a === 150 ? '0' : '2 4'} />
          <text x={x(a)} y={H - B + 22} textAnchor="middle" fontSize="11" fill={sub} className="num">{a}%</text>
        </g>
      ))}
      {[0, 100, 200].map((p) => (
        <text key={p} x={L - 10} y={y(p) + 4} textAnchor="end" fontSize="11" fill={sub} className="num">{p}%</text>
      ))}
      <line x1={L} x2={W - R} y1={y(0)} y2={y(0)} stroke={dark ? 'rgba(255,255,255,0.3)' : 'rgba(11,31,58,0.3)'} />

      {/* tier labels */}
      {[
        ['Tier 1', 50, 'at 8%'],
        ['Tier 2', 125, 'at 12%'],
        ['Tier 3', 175, 'at 4%'],
      ].map(([t, a, r], i) => (
        <g key={t} style={{ opacity: on ? 1 : 0, transition: `opacity 700ms ${ease} ${900 + i * 250}ms` }}>
          <text x={x(a)} y={T + 12} textAnchor="middle" fontSize="11" fontWeight="600" fill={ink}>{t}</text>
          <text x={x(a)} y={T + 27} textAnchor="middle" fontSize="11" fill={sub}>{r}</text>
        </g>
      ))}

      <path d={area} fill={`url(#pc-fill-${dark})`} style={{ opacity: on ? 1 : 0, transition: `opacity 1200ms ${ease} 900ms` }} />
      <path d={d} pathLength="1" fill="none" stroke="#C8932A" strokeWidth="2.5" strokeLinejoin="round" style={draw(on, 150, 1800)} />

      {/* the seller from the statement */}
      <g style={{ opacity: on ? 1 : 0, transition: `opacity 600ms ${ease} 1900ms` }}>
        <line x1={mx} x2={mx} y1={my} y2={y(0)} stroke={ink} strokeOpacity="0.35" strokeDasharray="3 3" />
        <circle cx={mx} cy={my} r="11" fill="#C8932A" fillOpacity="0.2" />
        <circle cx={mx} cy={my} r="5" fill={ink} stroke="#C8932A" strokeWidth="2" />
        <text x={mx - 12} y={my - 14} textAnchor="end" fontSize="12" fontWeight="600" fill={ink}>A. Morgan, 137.5%</text>
      </g>
      <text x={W - R} y={H - 4} textAnchor="end" fontSize="10.5" fill={sub}>Attainment</text>
    </svg>
  )
}

/* ---------- Quota allocation bars (QuotaBridge) ---------- */
const regions = [
  ['West', 14.6, 14.4], ['Central', 8.4, 8.6], ['East', 16.9, 16.8], ['Canada', 5.1, 5.2], ['Federal', 3.0, 3.0],
]
export function AllocationBars({ dark = false, big = false }) {
  const [ref, on] = useInView({ threshold: 0.35 })
  const max = 18
  return (
    <div ref={ref} className={big ? 'space-y-6' : 'space-y-3.5'} role="img" aria-label="Quota allocated by region against the top-down target, all within 5%. Dummy data.">
      {regions.map(([r, v, td], i) => (
        <div key={r} className={`grid items-center gap-3 ${big ? 'grid-cols-[5rem_1fr_4rem] text-[0.9375rem]' : 'grid-cols-[4.5rem_1fr_3.25rem] text-[0.8125rem]'}`}>
          <span className={dark ? 'text-white/70' : 'text-muted'}>{r}</span>
          <span className={`relative rounded-full ${big ? 'h-3.5' : 'h-2.5'} ${dark ? 'bg-white/10' : 'bg-navy/[0.07]'}`}>
            <span
              className={`absolute inset-y-0 left-0 rounded-full ${dark ? 'bg-white' : 'bg-navy'}`}
              style={{ width: on ? `${(v / max) * 100}%` : '0%', transition: `width 1300ms ${ease} ${150 + i * 110}ms` }}
            />
            <span
              className="absolute -inset-y-1 w-0.5 rounded bg-gold"
              style={{ left: `${(td / max) * 100}%`, opacity: on ? 1 : 0, transition: `opacity 500ms ${ease} ${900 + i * 110}ms` }}
              title="Top-down target"
            />
          </span>
          <span className={`num text-right font-semibold ${dark ? 'text-white' : ''}`}>${v.toFixed(1)}M</span>
        </div>
      ))}
      <p className={`flex items-center gap-2 pt-1 text-[0.75rem] ${dark ? 'text-white/50' : 'text-muted'}`}>
        <span className="h-3 w-0.5 rounded bg-gold" /> Top-down target
      </p>
    </div>
  )
}

/* ---------- Attainment histogram (SalesComp Edge) ---------- */
const bins = [['<50', 3], ['50–75', 6], ['75–100', 14], ['100–125', 15, 1], ['125–150', 8, 1], ['>150', 3, 1]]
export function Histogram({ dark = false, h = 'h-40' }) {
  const [ref, on] = useInView({ threshold: 0.35 })
  return (
    <div ref={ref} role="img" aria-label="Sellers by attainment: 23 below target, 26 at or above. Dummy data.">
      <div className={`flex ${h} items-end gap-2`}>
        {bins.map(([b, n, hit], i) => (
          <div key={b} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className={`num text-[0.75rem] font-semibold ${dark ? 'text-white' : ''}`} style={{ opacity: on ? 1 : 0, transition: `opacity 500ms ${ease} ${700 + i * 90}ms` }}>{n}</span>
            <div
              className={`w-full origin-bottom rounded-t-[3px] ${hit ? 'bg-gold' : dark ? 'bg-white/80' : 'bg-navy/85'}`}
              style={{ height: `${(n / 15) * 100}%`, transform: on ? 'scaleY(1)' : 'scaleY(0)', transition: `transform 1100ms ${ease} ${100 + i * 90}ms` }}
            />
          </div>
        ))}
      </div>
      <div className={`mt-2 flex gap-2 border-t pt-2 ${dark ? 'border-white/20' : 'border-line'}`}>
        {bins.map(([b]) => (
          <span key={b} className={`num flex-1 text-center text-[0.6875rem] ${dark ? 'text-white/50' : 'text-muted'}`}>{b}%</span>
        ))}
      </div>
    </div>
  )
}
