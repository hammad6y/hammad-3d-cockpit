import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'

const channels = [
  { label: 'Primary email', value: 'hmzalt41@gmail.com', href: 'mailto:hmzalt41@gmail.com', icon: Mail },
  { label: 'Alt email', value: 'hammad.abrar@hotmail.com', href: 'mailto:hammad.abrar@hotmail.com', icon: Mail },
  { label: 'Phone / WhatsApp', value: '+92 325 3453082', href: 'https://wa.me/923253453082', icon: MessageCircle },
]

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hammad-abrar-5628a63a7' },
  { label: 'GitHub', href: 'https://github.com/hammad6y' },
]

export function SiteFooter() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative scroll-mt-28 px-4 pb-8 pt-12">
      <div className="glow-soft relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-panel px-6 py-16 md:px-14 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 60% at 85% 0%, rgb(47 125 255 / 0.28), transparent 70%)' }}
        />
        <div className="relative flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-frost">
              <span aria-hidden="true" className="h-px w-10 bg-frost shadow-[0_0_10px_var(--frost)]" />
              Get in touch
            </p>
            <h2 id="contact-title" className="text-balance font-display text-6xl font-black uppercase leading-[0.9] tracking-tight md:text-8xl">
              <span className="text-chrome">{"Let's build "}</span>
              <span className="text-volt-gradient text-glow">something.</span>
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Websites, coaching or a hand with your systems — the garage door is open. I usually reply the same day.
            </p>
          </div>

          <ul className="grid gap-3 md:grid-cols-3">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-secondary/60 p-5 transition-all hover:border-frost hover:shadow-[0_0_32px_-6px_var(--volt)]"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-volt text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
                    <span className="truncate font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-muted-foreground">© 2026 Hammad Abrar · Built with Next.js &amp; Three.js</p>
            <ul className="flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-frost hover:text-frost"
                  >
                    {s.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
