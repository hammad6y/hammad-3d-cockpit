'use client'

import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/components/work-grid'

export function TiltCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el || event.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }

  const handlePointerLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="h-full [perspective:1000px]">
      <a
        ref={ref}
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative flex h-full min-h-96 flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-border bg-panel p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d] hover:border-frost/60 hover:shadow-[0_30px_80px_-30px_rgb(47_125_255/0.6)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: 'radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgb(47 125 255 / 0.22), transparent 60%)' }}
        />
        <div className="relative flex items-start justify-between">
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Project {String(index + 1).padStart(2, '0')}
          </span>
          <span className="flex size-10 items-center justify-center rounded-full border border-border bg-secondary text-frost transition-all group-hover:rotate-45 group-hover:bg-volt group-hover:text-primary-foreground">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>

        <div className="relative flex flex-col gap-4">
          <h3 className="text-balance font-display text-3xl font-black uppercase leading-none tracking-tight">{project.title}</h3>
          <p className="text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-frost">
                {tech}
              </li>
            ))}
          </ul>
          <span className="border-t border-border pt-4 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
            {project.linkLabel}
          </span>
        </div>
      </a>
    </div>
  )
}
