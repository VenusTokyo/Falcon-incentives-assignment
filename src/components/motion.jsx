import { useEffect, useRef, useState } from 'react'

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Fires once when the element scrolls into view. */
export function useInView({ threshold = 0.25, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced()) return setInView(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin])
  return [ref, inView]
}

/*
  Soft line reveal: each line rises out of its own mask.
  lines: array of strings or nodes; indent: optional per-line classes (for staggered editorial layouts).
*/
export function Lines({ as: Tag = 'h2', lines, className = '', lineClass = [], delay = 0, step = 90, immediate = false }) {
  const [ref, seen] = useInView({ threshold: 0.2 })
  const on = immediate || seen
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${lineClass[i] ?? ''}`}>
          <span
            className="block transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: on ? 'none' : 'translateY(105%)',
              opacity: on ? 1 : 0,
              transitionDelay: `${delay + i * step}ms`,
            }}
          >
            {l}
          </span>
        </span>
      ))}
    </Tag>
  )
}

/* Gentle fade-and-rise for blocks of smaller text. */
export function Reveal({ as: Tag = 'div', delay = 0, immediate = false, className = '', children, ...rest }) {
  const [ref, seen] = useInView()
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!immediate) return
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [immediate])
  const on = immediate ? ready : seen
  return (
    <Tag
      ref={ref}
      className={`transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${className}`}
      style={{ transform: on ? 'none' : 'translateY(18px)', opacity: on ? 1 : 0, transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Counts up to a value once in view. */
export function CountUp({ to, suffix = '', duration = 1400, className = '' }) {
  const [ref, on] = useInView({ threshold: 0.5 })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!on) return
    if (reduced()) return setV(to)
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      setV(Math.round(to * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [on, to, duration])
  return (
    <span ref={ref} className={`num ${className}`} aria-label={`${to}${suffix}`}>
      <span aria-hidden>{v}{suffix}</span>
    </span>
  )
}

/* Style for an SVG path that draws itself. Use with pathLength="1". */
export const draw = (on, delay = 0, dur = 1600) => ({
  strokeDasharray: 1,
  strokeDashoffset: on ? 0 : 1,
  transition: `stroke-dashoffset ${dur}ms cubic-bezier(0.65,0,0.35,1) ${delay}ms`,
})
