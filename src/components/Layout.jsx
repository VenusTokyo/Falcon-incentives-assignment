import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Button, Container } from './ui.jsx'
import { CONTACT_EMAIL } from '../content.js'
import { Lines } from './motion.jsx'

const links = [
  { to: '/#services', label: 'Services' },
  { to: '/ascent', label: 'Ascent platform' },
  { to: '/#ways-to-work', label: 'Ways to work' },
  { to: '/#about', label: 'About' },
]

function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        solid || open || pathname === '/get-started' ? 'border-b border-line-dark bg-navy' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link to="/" aria-label="Falcon Incentives home" className="shrink-0">
          <img src="/brand/logo-white.png" alt="Falcon Incentives" className="h-9 w-auto lg:h-10" width="478" height="311" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-[0.875rem] font-medium transition-colors hover:text-white ${isActive && !l.to.includes('#') ? 'text-white' : 'text-white/65'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button to="/get-started" variant="light" size="sm">Get Started</Button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] bg-navy md:hidden">
          <Container className="flex h-full flex-col pb-10 pt-6">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="display border-b border-line-dark py-5 text-[2.5rem] text-white">
                {l.label}
              </Link>
            ))}
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-auto text-white/60">{CONTACT_EMAIL}</a>
          </Container>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="relative flex min-h-[100svh] flex-col overflow-hidden bg-navy text-white">
      <Container className="grid flex-1 content-start gap-14 pb-12 pt-24 lg:grid-cols-12 lg:pt-32">
        <div className="lg:col-span-5">
          <p className="text-[0.875rem] text-white/50">Start a conversation</p>
          <Link
            to="/get-started"
            className="display group mt-4 inline-flex items-baseline gap-4 whitespace-nowrap text-[3.25rem] text-white sm:text-[5rem] lg:text-[5.5rem]"
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[length:100%_2px]">
              Get Started
            </span>
            <svg viewBox="0 0 24 24" className="size-[0.55em] shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-2" fill="none" aria-hidden>
              <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 block text-lg text-white/70 transition-colors hover:text-white">
            {CONTACT_EMAIL}
          </a>
        </div>

        <FooterCol className="lg:col-span-2 lg:col-start-7" title="Services" items={[
          ['Plan design', '/#services'],
          ['Plan diagnostics', '/#services'],
          ['Quota setting', '/#services'],
          ['Capacity planning', '/#services'],
          ['Payout administration', '/#services'],
        ]} />
        <FooterCol className="lg:col-span-2" title="Ascent" items={[
          ['QuotaBridge', '/ascent#modules'],
          ['Falcon ICM', '/ascent#modules'],
          ['SalesComp Edge', '/ascent#modules'],
        ]} />
        <FooterCol className="lg:col-span-2" title="Company" items={[
          ['About', '/#about'],
          ['Ways to work', '/#ways-to-work'],
        ]} />
      </Container>

      <div className="px-2 sm:px-5" aria-hidden>
        <Lines
          as="p"
          lines={['Falcon Incentives']}
          className="display whitespace-nowrap text-center text-[16.9vw] leading-[0.82] tracking-[-0.05em] text-white"
          step={0}
        />
      </div>

      <Container className="flex flex-col gap-2 border-t border-line-dark py-6 text-xs text-white/45 sm:flex-row sm:justify-between">
        <p>© 2026 Falcon Incentives</p>
        <p>Design exercise. Product screens use dummy data.</p>
      </Container>
    </footer>
  )
}

function FooterCol({ title, items, className = '' }) {
  return (
    <div className={className}>
      <p className="text-[0.8125rem] text-white/45">{title}</p>
      <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
        {items.map(([label, to]) => (
          <li key={label}><Link to={to} className="text-white/80 transition-colors hover:text-white">{label}</Link></li>
        ))}
      </ul>
    </div>
  )
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
      <Nav />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
