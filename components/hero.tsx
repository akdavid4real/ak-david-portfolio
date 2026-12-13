import { profile } from "@/data/profile"
import { projects } from "@/data/projects"
import { MaskLines, Reveal } from "@/components/motion"

const liveCount = projects.filter((p) => p.links.some((l) => !l.href.includes("github.com"))).length

export function Hero() {
  const years = new Date().getFullYear() - profile.startedYear

  const stats = [
    { value: `${years}+`, label: "Years shipping" },
    { value: String(projects.length), label: "Products built" },
    { value: String(liveCount), label: "Live to click" },
    { value: "Node / Spring", label: "Backends" },
  ]

  return (
    <section id="top" className="relative flex min-h-svh flex-col pt-24 md:pt-28">
      <div className="frame flex flex-1 flex-col">
        {/* Top line of facts, laid out like a masthead */}
        <Reveal className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border pt-3 md:grid-cols-12">
          <p className="label text-muted-foreground md:col-span-3">Portfolio ©{new Date().getFullYear()}</p>
          <p className="label md:col-span-3">{profile.role}</p>
          <p className="label text-muted-foreground md:col-span-3">{profile.location}</p>
          <a
            href={profile.current.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="label group flex items-center gap-2 md:col-span-3 md:justify-end"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inset-0 animate-ping bg-brand opacity-60 motion-reduce:animate-none" />
              <span className="relative h-2 w-2 bg-brand" />
            </span>
            <span className="underline-draw">Now at {profile.current.company}</span>
            <span aria-hidden>↗</span>
          </a>
        </Reveal>

        {/* The name, set as big as the page allows */}
        <div className="flex flex-1 items-center py-10 md:py-6">
          <h1 className="w-full">
            <span className="sr-only">
              {profile.name}, {profile.role.toLowerCase()} in {profile.location}
            </span>
            <MaskLines
              immediate
              delay={150}
              stagger={120}
              className="display whitespace-nowrap text-[23vw] leading-[0.8] md:text-[21.5vw] 2xl:text-[21rem]"
              lines={[
                <span key="ak" className="flex justify-between" aria-hidden>
                  <span>Ak</span>
                  <span>David</span>
                </span>,
              ]}
            />
          </h1>
        </div>

        {/* Statement, numbers and the way in */}
        <div className="grid grid-cols-1 gap-10 border-t border-border pb-8 pt-6 md:grid-cols-12 md:gap-4 md:pb-10">
          <Reveal className="md:col-span-5" delay={250}>
            <p className="text-2xl font-medium leading-[1.15] tracking-tight text-balance md:text-[2rem]">
              Full-stack developer building health, school and payment products for how people in Nigeria actually
              work.
            </p>
          </Reveal>

          <Reveal className="md:col-span-3 md:col-start-7" delay={350}>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{profile.headline}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <a href="#work" className="label roll text-foreground" data-text="See the work ↓">
                <span>See the work ↓</span>
              </a>
              <a href={`mailto:${profile.email}`} className="label roll text-brand" data-text="Email me ↗">
                <span>Email me ↗</span>
              </a>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3 md:col-start-10" delay={450}>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l border-border pl-3">
                  <dt className="label text-muted-foreground">{stat.label}</dt>
                  <dd className="display mt-1 text-3xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
