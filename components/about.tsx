import { profile, skills } from "@/data/profile"
import { Reveal, SectionHeading } from "@/components/reveal"

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="About" title="A bit about me" />
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.group} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-brand">{group.group}</h3>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-foreground/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
