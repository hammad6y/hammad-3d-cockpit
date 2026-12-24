import Image from 'next/image'
import { Cpu, Trophy, Store } from 'lucide-react'

const pillars = [
  {
    icon: Cpu,
    title: 'Builder',
    body: '12+ years inside computers — hardware, software and system environments — now channelled into HTML, CSS, JavaScript, PHP, Laravel and MySQL.',
  },
  {
    icon: Trophy,
    title: 'Coach',
    body: "CS:GO coach & instructor at Esports Academy Pakistan, a German-sponsored initiative described as the country's first esports academy.",
  },
  {
    icon: Store,
    title: 'Operator',
    body: 'Co-owner of Sky Wheels, a rims & tyres retail and wholesale business — real customers, real sales, real operations.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <figure className="animate-float relative">
          <div className="glow-soft relative aspect-[16/10] overflow-hidden rounded-3xl border border-border">
            <Image
              src="/images/sim-rig.png"
              alt="A triple-monitor racing simulator rig glowing blue in a dark studio"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss via-transparent to-transparent" />
          </div>
          <figcaption className="glass absolute -bottom-5 left-6 rounded-xl border border-border px-4 py-3 text-sm">
            <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">Home base</span>
            Where code, coaching and late-night laps happen.
          </figcaption>
        </figure>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-frost">
              <span aria-hidden="true" className="h-px w-10 bg-frost shadow-[0_0_10px_var(--frost)]" />
              About me
            </p>
            <h2 id="about-title" className="text-balance font-display text-5xl font-black uppercase leading-none tracking-tight md:text-6xl">
              <span className="text-chrome">Three lanes, </span>
              <span className="text-volt-gradient">one driver.</span>
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              I combine commercial awareness, technical curiosity and coaching ability with a practical, self-directed approach
              to learning. I&apos;m currently studying at Aptech and building on the web every week.
            </p>
          </div>

          <ul className="flex flex-col gap-3">
            {pillars.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="group flex gap-4 rounded-2xl border border-border bg-panel/70 p-5 transition-colors hover:border-frost/50"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-frost transition-shadow group-hover:shadow-[0_0_24px_var(--volt)]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide">{title}</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
