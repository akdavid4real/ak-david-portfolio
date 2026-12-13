import { ArrowUpRight, Check, Github } from "lucide-react"
import { featuredProjects, otherProjects, type Project, type ProjectLink } from "@/data/projects"
import { Reveal, SectionHeading } from "@/components/reveal"

function LinkPill({ link }: { link: ProjectLink }) {
  const isCode = link.href.includes("github.com")
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:border-brand hover:text-brand"
    >
      {isCode ? <Github className="h-3.5 w-3.5" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
      {link.label}
    </a>
  )
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_12px_40px_-12px] hover:shadow-brand/20 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.15em] text-brand">{project.kind}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>

      {project.highlights && (
        <ul className="mt-5 space-y-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-foreground/90">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              {item}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span key={tech} className="rounded bg-brand-soft px-2 py-0.5 font-mono text-xs text-foreground/80">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {project.links.map((link) => (
          <LinkPill key={link.href} link={link} />
        ))}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="work" className="scroll-mt-20 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Things I've built and shipped"
            intro="Full-stack products for schools, churches, hospitals and small businesses, most of them live and used."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 100} className="h-full">
              <FeaturedCard project={project} />
            </Reveal>
          ))}
        </div>

        {otherProjects.length > 0 && (
          <Reveal className="mt-20">
            <h3 className="mb-6 text-xl font-semibold tracking-tight text-foreground">More projects</h3>
            <ul className="divide-y divide-border border-y border-border">
              {otherProjects.map((project) => (
                <li key={project.title} className="grid gap-3 py-5 md:grid-cols-[220px_1fr_auto] md:items-center md:gap-8">
                  <div>
                    <p className="font-medium text-foreground">{project.title}</p>
                    <p className="font-mono text-xs text-muted-foreground">{project.kind}</p>
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    <p className="mt-1.5 font-mono text-xs text-muted-foreground/80">{project.technologies.join(" · ")}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {project.links.map((link) => (
                      <LinkPill key={link.href} link={link} />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}
