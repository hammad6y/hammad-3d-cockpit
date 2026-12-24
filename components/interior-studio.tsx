'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { Wand2 } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const interiors = [
  {
    id: 'carbon',
    name: 'Carbon Noir',
    trim: 'Black Nappa · carbon shells · volt ambient',
    src: '/images/interior-carbon.png',
    alt: 'Dark supercar interior with carbon fibre bucket seats and electric blue ambient lighting',
  },
  {
    id: 'glacier',
    name: 'Glacier Alcantara',
    trim: 'Grey Alcantara · brushed aluminium · ice ambient',
    src: '/images/interior-glacier.png',
    alt: 'Grey Alcantara sports car interior with cyan ambient strips and a digital cluster',
  },
  {
    id: 'hologram',
    name: 'Hologram Concept',
    trim: 'Midnight suede · holographic HUD · aurora dash',
    src: '/images/interior-hologram.png',
    alt: 'Futuristic concept car cabin with glowing blue holographic displays across the dashboard',
  },
]

const SPARKS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.2
  const dist = 120 + ((i * 37) % 160)
  return { dx: `${Math.cos(angle) * dist}px`, dy: `${Math.sin(angle) * dist}px`, size: 3 + (i % 4), delay: (i % 5) * 30 }
})

export function InteriorStudio() {
  const [active, setActive] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [burst, setBurst] = useState({ key: 0, x: '50%', y: '55%' })
  const frameRef = useRef<HTMLDivElement>(null)

  const switchTo = (index: number, origin?: { x: number; y: number }) => {
    if (index === active) return
    setPrevious(active)
    setActive(index)
    setBurst((b) => ({
      key: b.key + 1,
      x: origin ? `${origin.x}%` : '50%',
      y: origin ? `${origin.y}%` : '55%',
    }))
  }

  const handleFrameClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = frameRef.current?.getBoundingClientRect()
    if (!rect) return
    switchTo((active + 1) % interiors.length, {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }

  const current = interiors[active]

  return (
    <section id="studio" aria-labelledby="studio-title" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 md:py-32">
      <SectionHeading
        id="studio-title"
        eyebrow="Interior studio"
        title="Change the cabin"
        accent="in an instant."
        description="Pick a trim — or tap anywhere on the cabin — and watch it re-materialise through a blue portal."
      />

      <div
        ref={frameRef}
        className="glow-soft relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-panel"
        style={{ '--ox': burst.x, '--oy': burst.y } as React.CSSProperties}
      >
        {previous !== null ? (
          <Image
            src={interiors[previous].src}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        ) : null}
        <Image
          key={`img-${burst.key}`}
          src={current.src}
          alt={current.alt}
          fill
          priority={active === 0 && burst.key === 0}
          sizes="(min-width: 1152px) 1152px, 100vw"
          className={cn('object-cover', burst.key > 0 && 'animate-portal')}
        />

        {burst.key > 0 ? (
          <div key={`fx-${burst.key}`} aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div
              className="animate-flash absolute inset-0"
              style={{ background: `radial-gradient(circle at ${burst.x} ${burst.y}, rgb(124 212 255 / 0.55), rgb(47 125 255 / 0.2) 30%, transparent 65%)` }}
            />
            <span
              className="animate-portal-ring absolute size-[220%] rounded-full border-2 border-frost"
              style={{ left: burst.x, top: burst.y, boxShadow: '0 0 40px 8px var(--volt), inset 0 0 40px 8px var(--volt)' }}
            />
            {SPARKS.map((s, i) => (
              <span
                key={i}
                className="animate-spark absolute rounded-full bg-frost"
                style={
                  {
                    left: burst.x,
                    top: burst.y,
                    width: s.size,
                    height: s.size,
                    animationDelay: `${s.delay}ms`,
                    boxShadow: '0 0 10px 2px var(--volt)',
                    '--dx': s.dx,
                    '--dy': s.dy,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        ) : null}

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss/90 via-transparent to-abyss/30" />

        <button
          type="button"
          onClick={handleFrameClick}
          className="absolute inset-0 cursor-crosshair focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-frost"
          aria-label="Switch to the next interior"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 md:p-8" aria-live="polite">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-frost">
            <Wand2 className="size-3.5" aria-hidden="true" />
            Trim {active + 1} of {interiors.length}
          </span>
          <span className="font-display text-3xl font-black uppercase tracking-tight md:text-5xl">{current.name}</span>
          <span className="text-sm text-muted-foreground md:text-base">{current.trim}</span>
        </div>
      </div>

      <div role="radiogroup" aria-label="Interior trim" className="mt-5 grid grid-cols-3 gap-3">
        {interiors.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={index === active}
            onClick={() => switchTo(index)}
            className={cn(
              'group relative aspect-[16/9] overflow-hidden rounded-2xl border transition-all',
              index === active ? 'glow-volt border-frost' : 'border-border opacity-70 hover:opacity-100',
            )}
          >
            <Image src={item.src} alt="" fill sizes="(min-width: 1152px) 370px, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-abyss/90 to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-0 bottom-0 p-3 text-left font-display text-sm font-bold uppercase tracking-wide md:text-lg">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
