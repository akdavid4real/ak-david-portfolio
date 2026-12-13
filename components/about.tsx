import { profile, skills } from "@/data/profile"
import { Reveal } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { ScrollText } from "@/components/scroll-text"

export function About() {
  const [intro, ...rest] = profile.about
  return (
    <section id="about" className="scroll-mt-24 border-t border-border px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" label="About" title="A bit" accent="about me." />

        <ScrollText
          text={intro}
          className="max-w-5xl text-3xl font-medium leading-[1.25] tracking-[-0.02em] text-foreground sm:text-[2.6rem]"
        />

        <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={100}>
            <dl className="divide-y divide-border border-y border-border">
              {skills.map((group) => (
                <div key={group.group} className="grid gap-3 py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-brand sm:pt-1.5">{group.group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border px-3 py-1 text-sm text-foreground/90 transition-colors hover:border-brand/60 hover:text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
