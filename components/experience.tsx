import { SectionHeading } from '@/components/section-heading'

const entries = [
  {
    org: 'Sky Wheels',
    role: 'Co-owner — Retail & Wholesale Operations',
    when: '5–7 years',
    points: [
      'Contributed to the day-to-day operation of a specialist rims and tyres retail and wholesale business.',
      'Built practical experience in customer-facing retail, product knowledge, sales conversations and wholesale workflows.',
      'Developed a first-hand understanding of small-business operations in a family-owned company.',
    ],
  },
  {
    org: 'Esports Academy Pakistan',
    role: 'CS:GO Esports Coach & Instructor',
    when: "Pakistan's first esports academy",
    points: [
      'Coached and taught aspiring competitive CS:GO players, building practical in-game skills and professional habits.',
      'Guided development beyond gameplay — physical fitness, healthy routines, discipline and personal growth.',
      'Featured in a professionally edited coach introduction and highlight video.',
    ],
  },
  {
    org: 'Aptech',
    role: 'Ongoing studies',
    when: 'Now',
    points: ['Formal study alongside building real web projects in HTML, CSS, JavaScript, PHP and MySQL.'],
  },
  {
    org: 'The Smart School',
    role: 'Intermediate / Higher Secondary Education',
    when: 'Gulshan-e-Iqbal Campus',
    points: ['Completed higher secondary education.'],
  },
]

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 md:py-32">
      <SectionHeading
        id="experience-title"
        eyebrow="Experience & learning"
        title="Laps"
        accent="on the clock."
        description="Business, coaching and study — each one taught me something the others couldn't."
      />

      <ol className="relative flex flex-col gap-6 border-l border-border pl-8 md:pl-12">
        {entries.map((entry) => (
          <li key={entry.org} className="group relative">
            <span
              aria-hidden="true"
              className="absolute -left-[37px] top-7 size-3 rounded-full border-2 border-frost bg-abyss transition-all group-hover:bg-frost group-hover:shadow-[0_0_16px_var(--volt)] md:-left-[53px]"
            />
            <article className="rounded-3xl border border-border bg-panel/70 p-6 transition-colors group-hover:border-frost/40 md:p-8">
              <header className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-3xl font-black uppercase tracking-tight">{entry.org}</h3>
                  <p className="text-frost">{entry.role}</p>
                </div>
                <span className="w-fit rounded-full border border-border bg-secondary px-3 py-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {entry.when}
                </span>
              </header>
              <ul className="mt-5 flex flex-col gap-2">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-frost" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
