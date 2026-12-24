const items = [
  'Next.js',
  'React',
  'TypeScript',
  'Three.js',
  'JavaScript',
  'AI-Native Workflows',
  'HTML5',
  'CSS3',
  'PHP',
  'Laravel',
  'MySQL',
  'JSON',
  'WordPress',
  'Backend integrations',
  'Retail & wholesale',
  'PC hardware',
  'Esports coaching',
]

export function SkillsStrip() {
  return (
    <div className="relative border-y border-border bg-panel/60 py-5" aria-label="Core skills">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {[...items, ...items].map((item, i) => (
            <li
              key={`${item}-${i}`}
              aria-hidden={i >= items.length}
              className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-bold uppercase tracking-wide text-muted-foreground"
            >
              {item}
              <span aria-hidden="true" className="size-1.5 rounded-full bg-frost shadow-[0_0_12px_var(--frost)]" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
