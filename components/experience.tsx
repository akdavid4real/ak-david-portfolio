"use client"

import { useEffect, useRef } from "react"
import { ArrowUpRight } from "lucide-react"
import { experience, profile } from "@/data/profile"
import { Reveal } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

// Placeholders in data/profile.ts start with "[" and stay off the page.
const filled = (text: string) => !text.trim().startsWith("[")

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)

  // The timeline's line fills in as you scroll past it.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const list = listRef.current
      const line = lineRef.current
      if (!list || !line) return
      const rect = list.getBoundingClientRect()
      const anchor = window.innerHeight * 0.6
      const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height))
      line.style.transform = `scaleY(${progress})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="experience" className="scroll-mt-24 border-t border-border px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" label="Experience" title="Where I've" accent="shipped." />

        <ol ref={listRef} className="relative ml-2 sm:ml-4">
          <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-border" aria-hidden />
          <span
            ref={lineRef}
            className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top scale-y-0 bg-gradient-to-b from-brand via-brand to-brand/0"
            aria-hidden
          />

          {experience.map((job, index) => {
            const points = job.points.filter(filled)
            const period = filled(job.period) ? job.period : "Present"
            return (
              <li key={`${job.company}-${job.period}`} className="relative pb-14 pl-8 last:pb-0 sm:pl-14">
                <span
                  className={cn(
                    "absolute -left-[7px] top-2 h-[15px] w-[15px] rounded-full border-2",
                    job.current ? "border-brand bg-background" : "border-border bg-background",
                  )}
                  aria-hidden
                >
                  {job.current && <span className="pulse-ring absolute inset-0 rounded-full bg-brand" />}
                  {job.current && <span className="absolute inset-[3px] rounded-full bg-brand" />}
                </span>

                <Reveal delay={index * 60}>
                  <div className="grid gap-3 md:grid-cols-[220px_1fr] md:gap-12">
                    <div>
                      <p className="font-mono text-sm text-muted-foreground">{period}</p>
                      <p className="mt-1 text-sm text-muted-foreground/80">{job.location}</p>
                    </div>
                    <div
                      className={cn(
                        job.current && "rounded-2xl border border-brand/30 bg-surface p-6 shadow-[0_20px_60px_-30px] shadow-brand/30 sm:p-7",
                      )}
                    >
                      <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                        {job.title}
                        <span className="text-muted-foreground"> at </span>
                        {job.current && profile.current.companyUrl ? (
                          <a
                            href={profile.current.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 text-foreground underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
                          >
                            {job.company}
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        ) : (
                          job.company
                        )}
                        {job.current && (
                          <span className="ml-3 inline-block -translate-y-1 rounded-full bg-brand px-2.5 py-0.5 align-middle font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-foreground">
                            Now
                          </span>
                        )}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {points.map((point) => (
                          <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground">
                            <span className="mt-[11px] h-1 w-3 shrink-0 rounded-full bg-brand/60" aria-hidden />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
