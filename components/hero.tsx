import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Github, Linkedin, MapPin, Twitter } from "lucide-react"
import { profile } from "@/data/profile"

const stack = ["Next.js", "TypeScript", "Node.js", "Spring Boot", "MongoDB", "PostgreSQL", "Paystack"]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-brand opacity-[0.08] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur sm:text-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          Currently {profile.current.title.toLowerCase()} at{" "}
          <a
            href={profile.current.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {profile.current.company}
          </a>
        </div>

        <h1 className="mt-8 text-5xl font-semibold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
          {profile.name}
          <span className="text-brand">.</span>
        </h1>
        <p className="mt-4 text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">
          {profile.role} building software for Nigerian businesses.
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{profile.headline}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="group">
            <a href="#work">
              See my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Get in touch</a>
          </Button>
          {profile.cvUrl && (
            <Button asChild size="lg" variant="ghost">
              <a href={profile.cvUrl} download>
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </Button>
          )}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </span>
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a href={profile.socials.x} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
            <Twitter className="h-4 w-4" /> X
          </a>
        </div>

        <ul className="mt-16 flex flex-wrap gap-2 border-t border-border pt-8" aria-label="Main tools">
          {stack.map((tool) => (
            <li key={tool} className="rounded-md border border-border bg-card/50 px-3 py-1 font-mono text-xs text-muted-foreground">
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
