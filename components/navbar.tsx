"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { profile } from "@/data/profile"
import { LagosTime } from "@/components/motion"
import { cn } from "@/lib/utils"

const navLinks = [
  { id: "work", label: "Work" },
  { id: "craft", label: "How I build" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Mark the link for whichever section fills the middle of the screen.
  useEffect(() => {
    const sections = [...navLinks.map((link) => link.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const isDark = resolvedTheme === "dark"
  const themeLabel = mounted ? (isDark ? "Light" : "Dark") : "Theme"

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled || open ? "border-border bg-background" : "border-transparent bg-transparent",
      )}
    >
      <nav className="frame grid h-16 grid-cols-12 items-center gap-4" aria-label="Main">
        <a href="#top" className="col-span-6 flex items-baseline gap-3 md:col-span-3" onClick={() => setOpen(false)}>
          <span className="display text-2xl leading-none">{profile.name}</span>
          <span className="label hidden text-muted-foreground sm:inline">Full-stack dev</span>
        </a>

        <ul className="col-span-5 hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={cn(
                  "label roll transition-colors",
                  active === link.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
                data-text={link.label}
                aria-current={active === link.id ? "true" : undefined}
              >
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="col-span-6 flex items-center justify-end gap-5 md:col-span-4">
          <span className="label hidden text-muted-foreground lg:inline">
            Lagos <LagosTime />
          </span>
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="label roll text-muted-foreground hover:text-foreground"
            data-text={themeLabel}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          >
            <span>{themeLabel}</span>
          </button>
          <a
            href="#contact"
            className="label hidden items-center gap-2 bg-foreground px-3 py-2 text-background transition-colors hover:bg-brand hover:text-brand-foreground sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 bg-brand" aria-hidden />
            Contact
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="label md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* Full-screen menu on phones */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 bg-background transition-opacity duration-500 md:hidden",
          open ? "opacity-100" : "pointer-events-none invisible opacity-0",
        )}
      >
        <div className="frame flex h-full flex-col justify-between pb-8 pt-6">
          <ul>
            {[...navLinks, { id: "contact", label: "Contact" }].map((link, i) => (
              <li key={link.id} className="border-b border-border">
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-baseline justify-between py-4 transition-all duration-700",
                    open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  )}
                  style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
                >
                  <span className="display text-6xl">{link.label}</span>
                  <span className="label text-brand">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="label text-muted-foreground">
            Lagos <LagosTime />
          </p>
        </div>
      </div>
    </header>
  )
}
