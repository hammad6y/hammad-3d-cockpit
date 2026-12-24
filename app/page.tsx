import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { SkillsStrip } from '@/components/skills-strip'
import { InteriorStudio } from '@/components/interior-studio'
import { About } from '@/components/about'
import { SkillsConsole } from '@/components/skills-console'
import { Experience } from '@/components/experience'
import { WorkGrid } from '@/components/work-grid'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="bg-abyss-field relative min-h-dvh overflow-x-hidden">
      <SiteHeader />
      <main className="relative">
        <Hero />
        <SkillsStrip />
        <About />
        <InteriorStudio />
        <SkillsConsole />
        <Experience />
        <WorkGrid />
      </main>
      <SiteFooter />
    </div>
  )
}
