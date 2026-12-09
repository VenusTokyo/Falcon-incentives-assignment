import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useInView } from '../components/motion.jsx'
import PayoutStatement from './PayoutStatement.jsx'

const files = [
  { ref: 'A', name: 'Quota_Letters_FY26.xlsx', from: 'Quota letters' },
  { ref: 'B', name: 'CRM_Bookings_Q3.csv', from: 'CRM' },
  { ref: 'C', name: 'AE_Plan_FY26.pdf', from: 'Signed plan document' },
  { ref: 'D', name: 'CRM_Cancellations_Sep.csv', from: 'CRM' },
]

/*
  Source files on the left, the statement on the right, and a gold thread
  drawn from each file to every line it feeds. Desktop only; on small screens
  the matching letters do the same job.
*/
export default function Trace() {
  const box = useRef(null)
  const [vis, on] = useInView({ threshold: 0.3 })
  const [paths, setPaths] = useState([])

  const measure = useCallback(() => {
    const el = box.current
    if (!el || window.innerWidth < 1024) return setPaths([])
    const b = el.getBoundingClientRect()
    const out = []
    files.forEach((f, fi) => {
      const chip = el.querySelector(`[data-src="${f.ref}"]`)
      if (!chip) return
      const c = chip.getBoundingClientRect()
      el.querySelectorAll(`[data-line="${f.ref}"]`).forEach((row) => {
        const r = row.getBoundingClientRect()
        const x1 = c.right - b.left, y1 = c.top + c.height / 2 - b.top
        const x2 = r.left - b.left - 6, y2 = r.top + r.height / 2 - b.top
        const mx = (x1 + x2) / 2
        out.push({ d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`, i: fi, x2, y2 })
      })
    })
    setPaths(out)
  }, [])

  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box.current)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  return (
    <div ref={(n) => { box.current = n; vis.current = n }} className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
      <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-5">
        {files.map((f, i) => (
          <li
            key={f.ref}
            data-src={f.ref}
            className="flex items-center gap-4 rounded-full bg-white/[0.05] py-2.5 pl-2.5 pr-5 ring-1 ring-inset ring-white/12 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateX(-12px)', transitionDelay: `${i * 90}ms` }}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold font-display text-[0.9375rem] font-semibold text-navy">{f.ref}</span>
            <span className="min-w-0">
              <span className="num block truncate text-[0.875rem] text-white">{f.name}</span>
              <span className="block text-[0.75rem] text-white/50">{f.from}</span>
            </span>
          </li>
        ))}
      </ul>

      <svg aria-hidden className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block">
        {paths.map((p, k) => (
          <g key={k}>
            <path
              d={p.d}
              pathLength="1"
              fill="none"
              stroke="#C8932A"
              strokeWidth="1.25"
              strokeOpacity="0.8"
              style={{
                strokeDasharray: 1,
                strokeDashoffset: on ? 0 : 1,
                transition: `stroke-dashoffset 1400ms cubic-bezier(0.65,0,0.35,1) ${500 + k * 160}ms`,
              }}
            />
            <circle
              cx={p.x2}
              cy={p.y2}
              r="3.5"
              fill="#C8932A"
              style={{ opacity: on ? 1 : 0, transition: `opacity 400ms ease ${1500 + k * 160}ms` }}
            />
          </g>
        ))}
      </svg>

      <div className="lg:col-span-7 lg:col-start-6">
        <PayoutStatement className="shadow-lift" />
      </div>
    </div>
  )
}
