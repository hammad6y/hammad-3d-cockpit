'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { Camera, Moon, Sparkles, Gauge, Coffee, Flame, Sun, Zap } from 'lucide-react'
import type { Ambience, CameraView, Mood } from '@/components/rig-scene'
import { cn } from '@/lib/utils'

const RigScene = dynamic(() => import('@/components/rig-scene').then((m) => m.RigScene), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <span className="font-display text-sm uppercase tracking-[0.3em] text-muted-foreground">Powering up rig…</span>
    </div>
  ),
})

const moods: { id: Mood; label: string; hint: string; icon: typeof Flame }[] = [
  { id: 'serious', label: 'Serious', hint: 'Race mode — leaning in, flat out', icon: Flame },
  { id: 'normal', label: 'Normal', hint: 'Cruising — relaxed, steady hands', icon: Coffee },
  { id: 'sleepy', label: 'Sleepy', hint: 'Late night — hands off, nodding off', icon: Moon },
]

const ambiences: { id: Ambience; label: string; icon: typeof Zap }[] = [
  { id: 'volt', label: 'Volt', icon: Zap },
  { id: 'aurora', label: 'Aurora', icon: Sun },
  { id: 'midnight', label: 'Midnight', icon: Sparkles },
]

const views: { id: CameraView; label: string }[] = [
  { id: 'chase', label: 'Chase' },
  { id: 'side', label: 'Side' },
  { id: 'cockpit', label: 'Cockpit' },
]

const telemetry: Record<Mood, { speed: string; heart: string; status: string }> = {
  serious: { speed: '287', heart: '142', status: 'Attacking apex' },
  normal: { speed: '118', heart: '84', status: 'Cruising' },
  sleepy: { speed: '012', heart: '58', status: 'Zzz… autopilot' },
}

export function RigConsole() {
  const [mood, setMood] = useState<Mood>('serious')
  const [ambience, setAmbience] = useState<Ambience>('volt')
  const [view, setView] = useState<CameraView>('chase')
  const t = telemetry[mood]
  const activeMood = moods.find((m) => m.id === mood)!

  return (
    <div className="glow-soft relative overflow-hidden rounded-3xl border border-border bg-panel">
      <div className="relative aspect-[4/3] w-full md:aspect-[16/11]">
        <RigScene mood={mood} ambience={ambience} view={view} />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 md:p-5">
          <div className="glass flex flex-col gap-0.5 rounded-xl border border-border px-3 py-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Sim rig · live</span>
            <span className="font-display text-sm font-bold uppercase tracking-wide text-frost">{t.status}</span>
          </div>
          <div className="glass flex gap-4 rounded-xl border border-border px-3 py-2" aria-live="polite">
            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">km/h</span>
              <span className="font-display text-xl font-black tabular-nums">{t.speed}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">bpm</span>
              <span className="font-display text-xl font-black tabular-nums">{t.heart}</span>
            </div>
          </div>
        </div>
        <p className="pointer-events-none absolute bottom-3 right-4 text-xs text-muted-foreground">Drag to orbit</p>
      </div>

      <div className="flex flex-col gap-4 border-t border-border p-4 md:p-5">
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Gauge className="size-3.5" aria-hidden="true" />
            {"Driver mood — "}
            <span className="normal-case tracking-normal text-foreground">{activeMood.hint}</span>
          </legend>
          <div role="radiogroup" aria-label="Driver mood" className="grid grid-cols-3 gap-2">
            {moods.map((m) => {
              const Icon = m.icon
              const active = m.id === mood
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setMood(m.id)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-xl border px-3 py-3 font-display text-base font-bold uppercase tracking-wide transition-all',
                    active
                      ? 'glow-volt border-frost bg-volt text-primary-foreground'
                      : 'border-border bg-secondary text-muted-foreground hover:border-frost/50 hover:text-foreground',
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {m.label}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <Segmented
            label="Lighting"
            icon={<Sparkles className="size-3.5" aria-hidden="true" />}
            options={ambiences}
            value={ambience}
            onChange={setAmbience}
          />
          <Segmented
            label="Camera"
            icon={<Camera className="size-3.5" aria-hidden="true" />}
            options={views}
            value={view}
            onChange={setView}
          />
        </div>
      </div>
    </div>
  )
}

function Segmented<T extends string>({
  label,
  icon,
  options,
  value,
  onChange,
}: {
  label: string
  icon: React.ReactNode
  options: { id: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {icon}
        {label}
      </span>
      <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-xl border border-border bg-secondary p-1">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={o.id === value}
            onClick={() => onChange(o.id)}
            className={cn(
              'flex-1 rounded-lg px-2 py-2 text-sm font-medium transition-colors',
              o.id === value ? 'bg-panel text-frost shadow-sm' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}
