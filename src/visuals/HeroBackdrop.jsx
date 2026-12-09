/*
  Quiet, living data behind the home hero: a field of attainment bars that grow in
  and breathe, a dashed target line (bars past it turn gold), a reading line that
  sweeps across, and figures from the sample statement that surface and fade.
  Purely decorative: hidden from assistive tech, frozen for reduced motion.
*/

const BARS = Array.from({ length: 44 }, (_, i) => {
  const h = 30 + 24 * Math.sin(i * 0.38 + 0.4) + 16 * Math.sin(i * 1.27) + 12 * (((i * 7919) % 13) / 13)
  return Math.max(10, Math.min(92, Math.round(h)))
})
const TARGET = 62 // % of the bar field height

const TAGS = [
  { v: '$48.0M', k: 'quota allocated', x: 86, y: 25 },
  { v: '$412,600', k: 'credited bookings', x: 70, y: 31 },
  { v: '137.5%', k: 'attainment', x: 88, y: 45 },
  { v: 'Tier 2 · 12.0%', k: 'rate applied', x: 60, y: 54 },
  { v: '$36,272', k: 'Q3 payout', x: 80, y: 63 },
  { v: 'Approved', k: 'Finance · Oct 6', x: 66, y: 71 },
]
const TAG_GAP = 1.9 // seconds between tags

// Phones get fewer figures, placed in the open band under the headline.
const TAGS_MOBILE = [
  { v: '$412,600', k: 'credited bookings', x: 58, y: 43 },
  { v: '137.5%', k: 'attainment', x: 40, y: 51 },
  { v: '$36,272', k: 'Q3 payout', x: 60, y: 59 },
]

export default function HeroBackdrop() {
  return (
    <div aria-hidden className="hero-backdrop pointer-events-none absolute inset-0 -z-10">
      {/* graph paper */}
      <div className="absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] [background-size:96px_96px] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_80%,transparent)]" />

      {/* bar field */}
      <div className="absolute inset-x-0 bottom-0 h-[40%] px-2 md:h-[50%] md:px-4">
        <div className="relative flex h-full items-end gap-[0.55%]">
          {BARS.map((h, i) => {
            const hit = h >= TARGET
            return (
              <span
                key={i}
                className={`hero-bar flex-1 rounded-t-[2px] max-md:[&:nth-child(odd)]:hidden ${
                  hit ? 'bg-gold/[0.09] shadow-[inset_0_1.5px_0_rgb(200_147_42/0.45)]' : 'bg-white/[0.028] shadow-[inset_0_1px_0_rgb(255_255_255/0.09)]'
                }`}
                style={{
                  height: `${h}%`,
                  '--d': `${(i * 45) % 1400 + 200}ms`,
                  '--t': `${5 + ((i * 13) % 7)}s`,
                  '--b': (0.82 + ((i * 17) % 10) / 60).toFixed(2),
                }}
              />
            )
          })}

          {/* target line */}
          <div className="absolute inset-x-0 border-t border-dashed border-gold/30" style={{ bottom: `${TARGET}%` }}>
            <span className="num absolute -top-5 right-4 text-[0.6875rem] text-gold/55 md:right-8">Target</span>
          </div>

          {/* reading line */}
          <span className="hero-sweep absolute bottom-0 top-[8%] w-px bg-gradient-to-b from-transparent via-gold/60 to-gold/0" />
        </div>
      </div>

      {/* figures surfacing */}
      <div className="absolute inset-0 hidden md:block">
        {TAGS.map((t, i) => (
          <span
            key={t.v}
            className="hero-tag absolute flex items-center gap-2.5 whitespace-nowrap rounded-full bg-navy/60 py-1.5 pl-2 pr-3.5 ring-1 ring-white/10 backdrop-blur-sm"
            style={{
              left: `${t.x}%`,
              top: `${t.y}%`,
              '--cycle': `${TAGS.length * TAG_GAP}s`,
              '--delay': `${2.2 + i * TAG_GAP}s`,
            }}
          >
            <span className="size-1.5 rounded-full bg-gold" />
            <span className="num font-display text-[0.9375rem] font-semibold text-white/90">{t.v}</span>
            <span className="text-[0.6875rem] text-white/45">{t.k}</span>
          </span>
        ))}
      </div>

      <div className="absolute inset-0 md:hidden">
        {TAGS_MOBILE.map((t, i) => (
          <span
            key={t.v}
            className="hero-tag absolute flex items-center gap-2 whitespace-nowrap rounded-full bg-navy/60 py-1.5 pl-2 pr-3 ring-1 ring-white/10 backdrop-blur-sm"
            style={{ left: `${t.x}%`, top: `${t.y}%`, '--cycle': `${TAGS_MOBILE.length * 2.4}s`, '--delay': `${1.6 + i * 2.4}s` }}
          >
            <span className="size-1.5 rounded-full bg-gold" />
            <span className="num font-display text-[0.875rem] font-semibold text-white/90">{t.v}</span>
            <span className="text-[0.6875rem] text-white/45">{t.k}</span>
          </span>
        ))}
      </div>

      {/* keep the headline area calm */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_22%_38%,#0B1F3A_10%,transparent_70%)] opacity-80" />
    </div>
  )
}
