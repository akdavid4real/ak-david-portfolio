import { ArrowUpRight, Github } from "lucide-react"
import { featuredProjects, otherProjects, type Project, type ProjectLink } from "@/data/projects"
import { Reveal, Spotlight } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { ChatVisual, RolesVisual } from "@/components/project-visuals"
import { cn } from "@/lib/utils"

const isCode = (link: ProjectLink) => link.href.includes("github.com")

function hostOf(project: Project) {
  const live = project.links.find((l) => !isCode(l))
  if (live) return new URL(live.href).host
  const code = project.links.find(isCode)
  return code ? `github.com${new URL(code.href).pathname}` : ""
}

function LinkButton({ link, primary }: { link: ProjectLink; primary?: boolean }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group/link inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all",
        primary
          ? "bg-foreground text-background hover:scale-[1.03]"
          : "border border-border text-foreground hover:border-foreground/40",
      )}
    >
      {isCode(link) ? <Github className="h-3.5 w-3.5" /> : null}
      {link.label}
      {!isCode(link) && (
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
      )}
    </a>
  )
}

function Visual({ project }: { project: Project }) {
  return (
    <Spotlight className="group/visual rounded-[1.4rem] border border-border bg-surface p-2 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 sm:p-3">
      <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)]">
        {/* Browser bar */}
        <div className="flex items-center gap-2 border-b border-border bg-surface px-3.5 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="ml-2 flex-1 truncate rounded-md bg-background px-3 py-1 text-center font-mono text-[11px] text-muted-foreground">
            {hostOf(project)}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title}: screenshot of the live product`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/visual:scale-[1.04]"
            />
          ) : project.visual === "chat" ? (
            <ChatVisual />
          ) : (
            <RolesVisual />
          )}
        </div>
      </div>
    </Spotlight>
  )
}

function CaseStudy({ project, index, total }: { project: Project; index: number; total: number }) {
  const flip = index % 2 === 1
  const primary = project.links.find((l) => !isCode(l))
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <Visual project={project} />
      </Reveal>

      <Reveal className={cn("lg:col-span-5", flip && "lg:order-1")} delay={120}>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-brand">
            {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
          </span>
          {project.kind}
        </p>
        <h3 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">{project.title}</h3>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{project.description}</p>

        {project.highlights && (
          <ul className="mt-6 space-y-2.5 border-l border-border pl-5">
            {project.highlights.map((item) => (
              <li key={item} className="relative text-[15px] text-foreground/90">
                <span className="absolute -left-[23px] top-[9px] h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 font-mono text-xs leading-relaxed text-muted-foreground">{project.technologies.join("  ·  ")}</p>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <LinkButton key={link.href} link={link} primary={link === primary} />
          ))}
        </div>
      </Reveal>
    </article>
  )
}

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          label="Selected work"
          title="Products people log into"
          accent="every day."
          intro="Platforms for schools, a church, a registration agency, developers and hungry customers. Most of them are live; click through and try them."
        />

        <div className="space-y-24 sm:space-y-32">
          {featuredProjects.map((project, index) => (
            <CaseStudy key={project.title} project={project} index={index} total={featuredProjects.length} />
          ))}
        </div>

        {otherProjects.length > 0 && (
          <div className="mt-32">
            <Reveal>
              <h3 className="mb-8 flex items-baseline justify-between text-2xl font-semibold tracking-tight text-foreground">
                More things I've built
                <span className="font-mono text-sm font-normal text-muted-foreground">{otherProjects.length} projects</span>
              </h3>
            </Reveal>
            <ul className="border-t border-border">
              {otherProjects.map((project, i) => (
                <li key={project.title} className="group relative isolate border-b border-border">
                  <Reveal delay={i * 40} className="grid gap-2 py-6 md:grid-cols-[1.1fr_1.6fr_auto] md:items-center md:gap-10">
                      <span
                        className="absolute inset-y-0 -left-4 -right-4 -z-10 origin-left scale-x-0 rounded-xl bg-surface transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                        aria-hidden
                      />
                      <div>
                        <p className="text-xl font-medium tracking-tight text-foreground transition-transform duration-500 group-hover:translate-x-2">
                          {project.title}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-muted-foreground">{project.kind}</p>
                      </div>
                      <div>
                        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                        <p className="mt-1.5 font-mono text-[11px] text-muted-foreground/80">{project.technologies.join(" · ")}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 md:justify-end">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-brand hover:text-brand"
                          >
                            {isCode(link) ? <Github className="h-3.5 w-3.5" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
                            {link.label}
                          </a>
                        ))}
                      </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
