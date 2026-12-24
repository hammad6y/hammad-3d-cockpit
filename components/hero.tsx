import { ArrowDownRight, MessageCircle } from 'lucide-react'
import { RigConsole } from '@/components/rig-console'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative px-4 pb-16 pt-28 md:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col gap-7 lg:pl-4">
          <p
            className="animate-rise flex w-fit items-center gap-3 rounded-full border border-border bg-panel/70 py-1.5 pl-2 pr-4 text-sm text-muted-foreground"
            style={{ animationDelay: '60ms' }}
          >
            <span className="relative flex size-2.5">
              <span aria-hidden="true" className="animate-pulse-ring absolute inset-0 rounded-full bg-frost" />
              <span className="relative size-2.5 rounded-full bg-frost" />
            </span>
            Open to Frontend &amp; Full-Stack Web Roles — Karachi, PK (Remote Worldwide)
          </p>

          <h1
            id="hero-title"
            className="animate-rise text-balance font-display text-6xl font-black uppercase leading-[0.88] tracking-tight md:text-8xl"
            style={{ animationDelay: '140ms' }}
          >
            <span className="text-chrome">Welcome to</span>
            <br />
            <span className="text-chrome">my </span>
            <span className="text-volt-gradient text-glow">cockpit.</span>
          </h1>

          <p
            className="animate-rise max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: '220ms' }}
          >
            {"I'm Hammad Abrar — a Creative Frontend & Full-Stack Web Developer building fast, interactive web experiences with HTML5, CSS3, JavaScript, Next.js, TypeScript, PHP/Laravel, and AI-native workflows, backed by 12+ years inside computer systems. Take the seat: switch the mood, lighting, and camera on the rig."}
          </p>

          <div className="animate-rise flex flex-wrap items-center gap-3" style={{ animationDelay: '300ms' }}>
            <a
              href="#work"
              className="glow-volt group inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              See my work
              <ArrowDownRight className="size-4 transition-transform group-hover:rotate-[-45deg]" aria-hidden="true" />
            </a>
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-panel/60 px-6 py-3.5 font-semibold transition-colors hover:border-frost hover:text-frost"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp me
            </a>
          </div>

          <dl className="animate-rise grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border" style={{ animationDelay: '380ms' }}>
            {[
              { value: '12+', label: 'Years in systems' },
              { value: '5–7', label: 'Years running retail' },
              { value: 'CS:GO', label: 'Esports coach' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 bg-panel px-4 py-4">
                <dt className="order-2 text-xs leading-snug text-muted-foreground">{stat.label}</dt>
                <dd className="order-1 font-display text-3xl font-black text-foreground">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="rig" className="animate-rise scroll-mt-28" style={{ animationDelay: '200ms' }}>
          <RigConsole />
        </div>
      </div>
    </section>
  )
}
