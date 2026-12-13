"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"
import { featuredProjects, otherProjects, type Project } from "@/data/projects"
import { SectionHeader } from "@/components/section-header"
import { Reveal, usePrefersReducedMotion } from "@/components/motion"
import { cn } from "@/lib/utils"

const pad = (n: number) => String(n).padStart(2, "0")
const hostOf = (href: string) => href.replace(/^https?:\/\//, "").replace(/\/$/, "")

// What sits in the preview frame: the real screenshot when there is one,
// otherwise a plain typographic card (no invented screens).
function Picture({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title}: screenshot of the live product`}
        className={cn("block h-full w-full object-cover object-top", className)}
        loading="lazy"
      />
    )
  }
  return (
    <div className={cn("flex h-full w-full flex-col justify-between bg-code p-6 text-code-foreground", className)}>
      <span className="label text-brand">{project.kind}</span>
      <span className="display text-6xl">{project.title}</span>
      {project.technologies.length > 0 && (
        <span className="label opacity-70">{project.technologies.slice(0, 4).join(" / ")}</span>
      )}
    </div>
  )
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="label roll text-foreground hover:text-brand"
          data-text={`${link.label} ↗`}
        >
          <span>{link.label} ↗</span>
        </a>
      ))}
    </div>
  )
}

export function Projects() {
  const [open, setOpen] = useState<number | null>(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const [finePointer, setFinePointer] = useState(false)
  const reduced = usePrefersReducedMotion()
  const previewRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })

  useEffect(() => {
    setFinePointer(window.matchMedia("(hover: hover) and (pointer: fine)").matches)
  }, [])

  // The preview trails the pointer a little, which makes it feel attached
  // to the hand rather than glued to it.
  useEffect(() => {
    if (!finePointer) return
    let frame = 0
    const loop = () => {
      const ease = reduced ? 1 : 0.16
      current.current.x += (target.current.x - current.current.x) * ease
      current.current.y += (target.current.y - current.current.y) * ease
      const el = previewRef.current
      if (el) el.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [finePointer, reduced])

  const onMove = (e: PointerEvent<HTMLElement>) => {
    target.current = { x: e.clientX, y: e.clientY }
  }

  const previewing = finePointer && hovered !== null && hovered !== open ? featuredProjects[hovered] : null

  return (
    <section id="work" className="scroll-mt-16 py-24 md:py-36">
      <div className="frame">
        <SectionHeader
          index="01"
          label="Selected work"
          title={["Selected", "work"]}
          aside={`${pad(featuredProjects.length)} projects`}
          intro="Health, wellbeing, affiliate and meal-planning products first, then schools, a church, a registration agency and more. Most are live: open one and click through."
        />

        <ul className="mt-16 border-b border-border md:mt-24" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          {featuredProjects.map((project, i) => {
            const isOpen = open === i
            const panelId = `project-${i}`
            return (
              <li key={project.title} className="border-t border-border" onPointerEnter={() => setHovered(i)}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group grid w-full grid-cols-12 items-baseline gap-x-4 py-5 text-left md:py-7"
                >
                  <span className="label col-span-2 text-muted-foreground md:col-span-1">{pad(i + 1)}</span>
                  <span
                    className={cn(
                      "display col-span-10 text-[clamp(2.75rem,7.5vw,7rem)] transition-[transform,color] duration-500 ease-[cubic-bezier(0.2,0.75,0.1,1)] md:col-span-6",
                      isOpen ? "text-brand" : "group-hover:translate-x-3 group-hover:text-brand",
                    )}
                  >
                    {project.title}
                  </span>
                  <span className="label col-span-10 col-start-3 mt-2 text-muted-foreground md:col-span-3 md:col-start-auto md:mt-0">
                    {project.kind}
                  </span>
                  <span className="col-span-2 hidden items-center justify-end gap-3 md:flex">
                    <span className="label text-muted-foreground">{isOpen ? "Close" : "Open"}</span>
                    <span className="relative h-3 w-3" aria-hidden>
                      <span className="absolute left-0 top-1/2 h-px w-3 bg-foreground" />
                      <span
                        className={cn(
                          "absolute left-1/2 top-0 h-3 w-px bg-foreground transition-transform duration-500",
                          isOpen && "rotate-90",
                        )}
                      />
                    </span>
                  </span>
                </button>

                <div id={panelId} className="expand" data-open={isOpen} inert={!isOpen}>
                  <div>
                    <div className="grid grid-cols-12 gap-x-4 gap-y-8 pb-12 md:pb-16">
                      <div className="col-span-12 md:col-span-5 md:col-start-2">
                        <p className="text-lg leading-relaxed md:text-xl">{project.description}</p>
                        {project.highlights && (
                          <ul className="mt-6 space-y-2">
                            {project.highlights.map((point) => (
                              <li key={point} className="flex gap-3 text-sm text-muted-foreground">
                                <span className="mt-2 h-px w-4 shrink-0 bg-brand" aria-hidden />
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}
                        {project.technologies.length > 0 && (
                          <p className="label mt-8 leading-6 text-muted-foreground">{project.technologies.join(" / ")}</p>
                        )}
                        <div className="mt-8">
                          <Links project={project} />
                        </div>
                      </div>
                      <div className="col-span-12 md:col-span-5 md:col-start-8">
                        <figure className="border border-border">
                          <div className="aspect-[16/10] overflow-hidden">
                            <Picture project={project} />
                          </div>
                          <figcaption className="label flex justify-between gap-4 border-t border-border px-3 py-2 text-muted-foreground">
                            <span className="truncate">{hostOf(project.links[0]?.href ?? "")}</span>
                            <span>{project.image ? "Live, Dec 2026" : "Code on GitHub"}</span>
                          </figcaption>
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Floating preview that follows the pointer over closed rows (mouse only) */}
        {finePointer && (
          <div
            ref={previewRef}
            aria-hidden
            className={cn(
              "pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[16/10] w-[22rem] overflow-hidden border border-border shadow-2xl transition-[opacity,scale] duration-300 md:block",
              previewing ? "scale-100 opacity-100" : "scale-90 opacity-0",
            )}
          >
            {(previewing ?? featuredProjects[0]) && <Picture project={previewing ?? featuredProjects[0]} />}
          </div>
        )}

        {/* Everything else, as a plain index */}
        <div className="mt-24 md:mt-32">
          <div className="grid grid-cols-12 gap-4 border-t border-border pt-4">
            <h3 className="label col-span-6 md:col-span-3">
              <span className="text-brand">(+)</span> <span className="text-muted-foreground">Also built</span>
            </h3>
            <p className="label col-span-6 text-right text-muted-foreground md:col-span-9">
              {pad(otherProjects.length)} projects
            </p>
          </div>
          <ul className="mt-6">
            {otherProjects.map((project, i) => (
              <Reveal as="li" key={project.title} delay={i * 50} className="border-t border-border">
                <div className="group grid grid-cols-12 gap-x-4 gap-y-2 py-5 transition-colors hover:bg-secondary/60 md:-mx-3 md:px-3">
                  <p className="col-span-12 text-xl font-medium tracking-tight md:col-span-3">{project.title}</p>
                  <p className="label col-span-12 text-muted-foreground md:col-span-2 md:pt-1.5">{project.kind}</p>
                  <p className="col-span-12 text-sm leading-relaxed text-muted-foreground md:col-span-4">
                    {project.description}
                  </p>
                  <div className="col-span-12 md:col-span-3 md:flex md:justify-end md:pt-1">
                    <Links project={project} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
