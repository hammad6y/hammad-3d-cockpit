const links = [
  { href: '#rig', label: 'Rig' },
  { href: '#about', label: 'About' },
  { href: '#studio', label: 'Studio' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
]

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Primary"
        className="glass glow-soft mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-full border border-border py-2 pl-3 pr-2"
      >
        <a href="#top" className="flex items-center gap-3">
          <span className="glow-volt flex size-9 items-center justify-center rounded-full bg-volt font-display text-base font-black text-primary-foreground">
            HA
          </span>
          <span className="font-display text-lg font-bold uppercase tracking-wide">Hammad Abrar</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-frost"
        >
          {"Let's talk"}
        </a>
      </nav>
    </header>
  )
}
