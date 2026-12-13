import { ArrowDown, ArrowRight, Download, Github, Linkedin, MapPin, Twitter } from "lucide-react"
import { profile } from "@/data/profile"
import { projects } from "@/data/projects"
import { Counter, Magnetic, SplitWords, Tilt } from "@/components/motion"
import { CodeWindow, RotatingWords } from "@/components/hero-client"

const liveCount = projects.filter((p) => p.links.some((l) => !l.href.includes("github.com"))).length
const years = new Date().getFullYear() - profile.startedYear

const stats = [
  { value: years, suffix: "+", label: "years shipping for clients" },
  { value: projects.length, suffix: "", label: "products built end to end" },
  { value: liveCount, suffix: "", label: "live deployments to click" },
  { value: 2, suffix: "", label: "backend stacks: Node & Spring" },
]

const code = [
  [{ text: "// whoami.ts", tone: "comment" as const }],
  [{ text: "export const ", tone: "kw" as const }, { text: "ak" }, { text: " = {", tone: "punct" as const }],
  [{ text: "  role", tone: "key" as const }, { text: ": ", tone: "punct" as const }, { text: `"${profile.role}"`, tone: "str" as const }, { text: ",", tone: "punct" as const }],
  [{ text: "  building", tone: "key" as const }, { text: ": ", tone: "punct" as const }, { text: `"${profile.current.company}"`, tone: "str" as const }, { text: ",", tone: "punct" as const }],
  [{ text: "  based", tone: "key" as const }, { text: ": ", tone: "punct" as const }, { text: `"Lagos, NG"`, tone: "str" as const }, { text: ",", tone: "punct" as const }],
  [{ text: "  stack", tone: "key" as const }, { text: ": [", tone: "punct" as const }, { text: `"Next.js"`, tone: "str" as const }, { text: ", ", tone: "punct" as const }, { text: `"Node.js"`, tone: "str" as const }, { text: ", ", tone: "punct" as const }, { text: `"Spring Boot"`, tone: "str" as const }, { text: "],", tone: "punct" as const }],
  [{ text: "  data", tone: "key" as const }, { text: ": [", tone: "punct" as const }, { text: `"PostgreSQL"`, tone: "str" as const }, { text: ", ", tone: "punct" as const }, { text: `"MongoDB"`, tone: "str" as const }, { text: "],", tone: "punct" as const }],
  [{ text: "  payments", tone: "key" as const }, { text: ": ", tone: "punct" as const }, { text: `"Paystack"`, tone: "str" as const }, { text: ",", tone: "punct" as const }],
  [{ text: "  openToWork", tone: "key" as const }, { text: ": ", tone: "punct" as const }, { text: "true", tone: "bool" as const }, { text: ",", tone: "punct" as const }],
  [{ text: "}", tone: "punct" as const }],
]

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:min-h-[100svh] lg:pb-10">
      <div className="aurora -z-10" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-background"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <a
            href={profile.current.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-background/50 py-1.5 pl-2 pr-4 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-brand/50 hover:text-foreground"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="pulse-ring absolute h-2.5 w-2.5 rounded-full bg-brand" />
              <span className="relative h-2 w-2 rounded-full bg-brand" />
            </span>
            Building <span className="font-medium text-foreground">{profile.current.company}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1 className="mt-8 text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-7xl lg:text-[5.4rem]">
            <SplitWords text="I build" immediate />
            <br />
            <span className="font-serif font-normal italic tracking-[-0.01em] text-brand">
              <RotatingWords words={["health platforms", "school systems", "payment flows", "real-time apps"]} />
            </span>
            <br />
            <SplitWords text="that hold up in production." immediate delay={200} />
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{profile.headline}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-[0_10px_40px_-10px] shadow-brand/60 transition-transform hover:scale-[1.03]"
              >
                See the work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Get in touch
            </a>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <Download className="h-4 w-4" /> CV
              </a>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {profile.location}
            </span>
            {[
              { href: profile.socials.github, label: "GitHub", Icon: Github },
              { href: profile.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: profile.socials.x, label: "X", Icon: Twitter },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Icon className="h-4 w-4" /> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Editor card */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Tilt>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-code shadow-[0_40px_120px_-30px_rgb(0_0_0/0.7)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-white/40">~/ak/whoami.ts</span>
              </div>
              <CodeWindow lines={code} />
            </div>
          </Tilt>

          <div className="animate-float absolute -left-4 -top-6 hidden rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-xs shadow-xl backdrop-blur sm:block">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">webhook</p>
            <p className="mt-0.5 font-medium text-foreground">
              <span className="text-brand">200</span> charge.success
            </p>
          </div>
          <div
            className="animate-float absolute -bottom-6 -right-3 hidden rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-xs shadow-xl backdrop-blur sm:block"
            style={{ animationDelay: "-3.5s" }}
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">deploy</p>
            <p className="mt-0.5 font-medium text-foreground">
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#28c840]" />
              Ready on Vercel
            </p>
          </div>
        </div>
      </div>

      {/* Numbers */}
      <dl className="relative mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:mt-24 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-background/80 px-5 py-6 backdrop-blur sm:px-7 sm:py-8">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              <Counter to={stat.value} suffix={stat.suffix} />
            </dd>
            <p aria-hidden className="mt-2 text-sm text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </dl>

      <a
        href="#work"
        aria-label="Scroll to work"
        className="mx-auto mt-10 hidden h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground lg:flex"
      >
        <ArrowDown className="animate-float h-4 w-4" />
      </a>
    </section>
  )
}
