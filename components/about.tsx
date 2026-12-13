import { profile, skills } from "@/data/profile"
import { SectionHeader } from "@/components/section-header"
import { Reveal } from "@/components/motion"

export function About() {
  const [lead, ...rest] = profile.about

  return (
    <section id="about" className="scroll-mt-16 py-24 md:py-36">
      <div className="frame">
        <SectionHeader index="04" label="About" title={["About"]} />

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-20">
          <Reveal className="col-span-12 md:col-span-9 md:col-start-4">
            <p className="text-[clamp(1.6rem,3.2vw,2.9rem)] font-medium leading-[1.12] tracking-tight text-balance">
              {lead}
            </p>
          </Reveal>

          <div className="col-span-12 grid gap-6 md:col-span-6 md:col-start-4 md:grid-cols-2">
            {rest.map((paragraph, i) => (
              <Reveal key={i} delay={i * 100}>
                <p className="leading-relaxed text-muted-foreground">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          {profile.cvUrl && (
            <Reveal className="col-span-12 md:col-span-3 md:col-start-10">
              <a href={profile.cvUrl} download className="label roll text-brand" data-text="Download CV ↓">
                <span>Download CV ↓</span>
              </a>
            </Reveal>
          )}
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-4 gap-y-8 border-t border-border pt-4 md:mt-28">
          <p className="label col-span-12 md:col-span-3">
            <span className="text-brand">(+)</span> <span className="text-muted-foreground">Stack</span>
          </p>
          <dl className="col-span-12 grid grid-cols-2 gap-x-4 gap-y-10 md:col-span-9 md:grid-cols-4">
            {skills.map((group, i) => (
              <Reveal key={group.group} delay={i * 80}>
                <dt className="label text-muted-foreground">{group.group}</dt>
                <dd className="mt-4 space-y-1.5 text-sm">
                  {group.items.map((item) => (
                    <span key={item} className="block">
                      {item}
                    </span>
                  ))}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
