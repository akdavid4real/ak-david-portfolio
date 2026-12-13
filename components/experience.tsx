import { experience } from "@/data/profile"
import { Reveal, SectionHeading } from "@/components/reveal"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow="Experience" title="Where I've worked" />
        </Reveal>

        <ol className="relative space-y-10 border-l border-border pl-8 md:ml-4">
          {experience.map((job, index) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                className={`absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 ${
                  job.current ? "border-brand bg-brand" : "border-border bg-background"
                }`}
                aria-hidden
              />
              <Reveal delay={index * 60}>
                <div className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-10">
                  <p className="font-mono text-sm text-muted-foreground">{job.period}</p>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {job.title} <span className="text-muted-foreground">at</span> {job.company}
                      {job.current && (
                        <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 align-middle font-mono text-xs text-brand">
                          Now
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground">{job.location}</p>
                    <ul className="mt-3 space-y-1.5">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2 leading-relaxed text-muted-foreground">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
