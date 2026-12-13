import { experience, profile } from "@/data/profile"
import { SectionHeader } from "@/components/section-header"
import { Reveal } from "@/components/motion"

// Lines that start with "[" are placeholders still waiting for Ak's details.
const isFilled = (text: string) => !text.trim().startsWith("[")

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 py-24 md:py-36">
      <div className="frame">
        <SectionHeader index="03" label="Experience" title={["Where I've", "worked"]} />

        <ol className="mt-16 border-b border-border md:mt-24">
          {experience.map((job, i) => {
            const points = job.points.filter(isFilled)
            const isCurrent = job.current
            return (
              <Reveal as="li" key={`${job.company}-${job.period}`} delay={i * 60} className="border-t border-border">
                <div className="group grid grid-cols-12 gap-x-4 gap-y-4 py-8 md:py-10">
                  <div className="col-span-12 md:col-span-3">
                    <p className="label flex items-center gap-2">
                      {isCurrent && <span className="h-2 w-2 bg-brand" aria-hidden />}
                      <span className={isCurrent ? "text-foreground" : "text-muted-foreground"}>
                        {isFilled(job.period) ? job.period : ""}
                      </span>
                    </p>
                    <p className="label mt-1 text-muted-foreground">{job.location}</p>
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <h3 className="display text-5xl transition-transform duration-500 ease-[cubic-bezier(0.2,0.75,0.1,1)] group-hover:translate-x-2 md:text-6xl">
                      {isCurrent ? (
                        <a
                          href={profile.current.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-brand"
                        >
                          {job.company}
                          <span className="sr-only"> (opens their website)</span>
                        </a>
                      ) : (
                        job.company
                      )}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {job.title}
                      {isCurrent && <span className="label ml-3 bg-brand px-1.5 py-0.5 text-brand-foreground">Now</span>}
                    </p>
                  </div>
                  <ul className="col-span-12 space-y-3 md:col-span-5">
                    {points.map((point) => (
                      <li key={point} className="flex gap-3 leading-relaxed">
                        <span className="mt-3 h-px w-4 shrink-0 bg-brand" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
