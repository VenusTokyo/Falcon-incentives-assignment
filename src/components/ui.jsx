import { Link } from 'react-router-dom'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
}

/* Small gold label above a headline (brand rule). Sentence case with a short gold rule. */
export function Label({ children, dark = false, className = '' }) {
  return (
    <p className={`flex items-center gap-3 text-[0.8125rem] font-semibold tracking-[0.01em] ${dark ? 'text-gold' : 'text-gold-ink'} ${className}`}>
      <span aria-hidden className="h-px w-6 bg-gold" />
      {children}
    </p>
  )
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-offset-4 whitespace-nowrap'
const sizes = { sm: 'h-10 px-5 text-sm', md: 'h-11 px-6 text-[0.9375rem]', lg: 'h-14 px-8 text-base' }
const variants = {
  gold: 'bg-gold text-navy hover:bg-[#D9A53E]',
  light: 'bg-white text-navy hover:bg-gold-pale',
  navy: 'bg-navy text-white hover:bg-navy-mid',
  ghostDark: 'text-white ring-1 ring-inset ring-white/25 hover:ring-white/60 hover:bg-white/5',
  ghost: 'text-navy ring-1 ring-inset ring-line-strong hover:ring-navy/50 hover:bg-navy/[0.03]',
}

export function Button({ to, href, variant = 'gold', size = 'md', className = '', children, ...rest }) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}

export function TextLink({ to, children, dark = false, className = '' }) {
  return (
    <Link
      to={to}
      className={`font-semibold underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:decoration-current ${dark ? 'text-white' : 'text-navy'} ${className}`}
    >
      {children}
    </Link>
  )
}

export function DummyTag({ dark = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-[0.6875rem] font-semibold ${dark ? 'bg-white/10 text-white/75' : 'bg-gold-pale text-gold-ink'} ${className}`}
    >
      Dummy data · Falcon Incentives
    </span>
  )
}

export function Check({ className = 'size-3.5' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SectionHead({ label, title, intro, dark = false, className = '' }) {
  return (
    <div className={`max-w-[40rem] ${className}`}>
      {label && <Label dark={dark}>{label}</Label>}
      <h2 className={`mt-4 text-[2rem] sm:text-[2.5rem] lg:text-[2.875rem] ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {intro && <p className={`mt-5 text-[1.0625rem] sm:text-lg ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p>}
    </div>
  )
}
