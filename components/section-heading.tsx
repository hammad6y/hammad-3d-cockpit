export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  description,
}: {
  id: string
  eyebrow: string
  title: string
  accent: string
  description?: string
}) {
  return (
    <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-frost">
          <span aria-hidden="true" className="h-px w-10 bg-frost shadow-[0_0_10px_var(--frost)]" />
          {eyebrow}
        </p>
        <h2 id={id} className="text-balance font-display text-5xl font-black uppercase leading-none tracking-tight md:text-7xl">
          <span className="text-chrome">{title} </span>
          <span className="text-volt-gradient">{accent}</span>
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}
