"use client";

import { useState } from "react";
import { Code2, Database, HardDrive, Users } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

type Skill = { name: string; gear: number; note: string };

const LEVELS = [
  "",
  "Learning",
  "Working knowledge",
  "Comfortable",
  "Strong",
  "Second nature",
];

const categories: {
  id: string;
  label: string;
  icon: typeof Code2;
  blurb: string;
  skills: Skill[];
}[] = [
  {
    id: "web",
    label: "Web & frontend",
    icon: Code2,
    blurb: "Interfaces that load fast, feel tactile and work on every screen.",
    skills: [
      {
        name: "Next.js & React",
        gear: 3,
        note: "Component-driven UIs and App Router pages — powering this 3D portfolio.",
      },
      {
        name: "TypeScript",
        gear: 3,
        note: "Type-safe props, state, and interactive UI components.",
      },
      {
        name: "Three.js / 3D UI",
        gear: 3,
        note: "Interactive WebGL scenes, lighting presets, and camera controls.",
      },
      {
        name: "AI-Native Workflows",
        gear: 5,
        note: "Rapid prototyping, UI iteration, and clean code delivery with AI tools.",
      },
      {
        name: "HTML5",
        gear: 5,
        note: "Semantic, accessible markup is the base of every build I ship.",
      },
      {
        name: "CSS3",
        gear: 4,
        note: "Responsive layouts, transitions and animation — like the quiz app’s smooth flow.",
      },
      {
        name: "JavaScript",
        gear: 4,
        note: "DOM logic, timers, scoring and fetching live data from REST APIs.",
      },
      {
        name: "WordPress",
        gear: 3,
        note: "Setting up and customising sites for small-business needs.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & data",
    icon: Database,
    blurb: "The plumbing behind the page — data, logic and integrations.",
    skills: [
      {
        name: "PHP",
        gear: 4,
        note: "Server-side logic behind the salon booking & shop platform.",
      },
      {
        name: "Laravel",
        gear: 3,
        note: "Routing, controllers and Eloquent models — currently levelling up.",
      },
      {
        name: "MySQL",
        gear: 4,
        note: "Relational schemas for products, bookings and customers.",
      },
      {
        name: "JSON & REST",
        gear: 4,
        note: "Consuming APIs and shaping JSON into clean, browsable UIs.",
      },
      {
        name: "Backend integrations",
        gear: 3,
        note: "Wiring third-party services into working web apps.",
      },
    ],
  },
  {
    id: "systems",
    label: "Systems & hardware",
    icon: HardDrive,
    blurb: "12+ years of practical time with machines, inside and out.",
    skills: [
      {
        name: "PC hardware",
        gear: 5,
        note: "Building, upgrading and tuning machines — including racing and gaming rigs.",
      },
      {
        name: "OS & software",
        gear: 5,
        note: "Installing, configuring and maintaining system environments.",
      },
      {
        name: "Troubleshooting",
        gear: 5,
        note: "Calm, methodical fault-finding across hardware and software.",
      },
      {
        name: "Crypto mining",
        gear: 3,
        note: "Up to 2 years of past, partial experience with mining and trading.",
      },
    ],
  },
  {
    id: "people",
    label: "People & business",
    icon: Users,
    blurb:
      "Coaching players and serving customers — the human side of the job.",
    skills: [
      {
        name: "Esports coaching",
        gear: 5,
        note: "Coached aspiring CS:GO players at Esports Academy Pakistan.",
      },
      {
        name: "Player development",
        gear: 4,
        note: "Fitness, healthy routines, discipline and performance habits beyond the game.",
      },
      {
        name: "Retail & wholesale",
        gear: 5,
        note: "5–7 years co-running Sky Wheels, a rims & tyres business.",
      },
      {
        name: "Sales & service",
        gear: 4,
        note: "Customer-facing conversations, product knowledge and closing deals.",
      },
      {
        name: "Self-directed learning",
        gear: 5,
        note: "Currently studying at Aptech while building real projects.",
      },
    ],
  },
];

export function SkillsConsole() {
  const [catIndex, setCatIndex] = useState(0);
  const [skillIndex, setSkillIndex] = useState(0);
  const category = categories[catIndex];
  const skill = category.skills[skillIndex] ?? category.skills[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 md:py-32"
    >
      <SectionHeading
        id="skills-title"
        eyebrow="Skills console"
        title="Pick a lane,"
        accent="shift a gear."
        description="Choose a discipline, then tap any skill to read the telemetry — what it is and where I've used it."
      />

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div
          role="tablist"
          aria-label="Skill categories"
          aria-orientation="vertical"
          className="flex gap-2 overflow-x-auto lg:flex-col"
        >
          {categories.map((c, i) => {
            const Icon = c.icon;
            const active = i === catIndex;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={active}
                aria-controls="skills-panel"
                onClick={() => {
                  setCatIndex(i);
                  setSkillIndex(0);
                }}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-all",
                  active
                    ? "glow-volt border-frost bg-secondary"
                    : "border-border bg-panel/70 hover:border-frost/40",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl",
                    active
                      ? "bg-volt text-primary-foreground"
                      : "bg-secondary text-frost",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="font-display text-lg font-bold uppercase tracking-wide">
                    {c.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {c.skills.length} skills
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
          className="glow-soft relative overflow-hidden rounded-3xl border border-border bg-panel p-6 md:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden"
          >
            <div className="animate-scan h-full w-full bg-gradient-to-b from-transparent via-frost/10 to-transparent" />
          </div>

          <p className="relative text-pretty leading-relaxed text-muted-foreground">
            {category.blurb}
          </p>

          <ul className="relative mt-6 flex flex-wrap gap-2">
            {category.skills.map((s, i) => (
              <li key={s.name}>
                <button
                  type="button"
                  aria-pressed={i === skillIndex}
                  onClick={() => setSkillIndex(i)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                    i === skillIndex
                      ? "border-frost bg-volt text-primary-foreground shadow-[0_0_24px_rgb(47_125_255/0.55)]"
                      : "border-border bg-secondary text-muted-foreground hover:border-frost/50 hover:text-foreground",
                  )}
                >
                  {s.name}
                </button>
              </li>
            ))}
          </ul>

          <div
            key={`${category.id}-${skill.name}`}
            className="animate-rise relative mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-[1fr_auto] md:items-end"
          >
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-4xl font-black uppercase tracking-tight md:text-5xl">
                <span className="text-chrome">{skill.name}</span>
              </h3>
              <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {skill.note}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Gear {skill.gear} ·{" "}
                <span className="text-frost">{LEVELS[skill.gear]}</span>
              </span>
              <div
                className="flex items-end gap-1.5"
                role="img"
                aria-label={`Level ${skill.gear} of 5: ${LEVELS[skill.gear]}`}
              >
                {[1, 2, 3, 4, 5].map((g) => (
                  <span
                    key={g}
                    className={cn(
                      "w-6 rounded-sm transition-all duration-500",
                      g <= skill.gear
                        ? "bg-frost shadow-[0_0_14px_var(--volt)]"
                        : "bg-secondary",
                    )}
                    style={{
                      height: `${12 + g * 9}px`,
                      transitionDelay: `${g * 60}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
