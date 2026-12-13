import { Github, Linkedin, Twitter } from "lucide-react"
import { profile } from "@/data/profile"

export function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    { href: profile.socials.github, label: "GitHub", Icon: Github },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: profile.socials.x, label: "X", Icon: Twitter },
  ]

  return (
    <footer className="overflow-hidden px-5 pb-8 pt-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p
          aria-hidden
          className="select-none bg-gradient-to-b from-foreground/15 to-transparent bg-clip-text text-center text-[22vw] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent lg:text-[15rem]"
        >
          {profile.name}
        </p>
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {year} {profile.fullName}. Designed and built in Lagos.
          </p>
          <div className="flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/40 hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
