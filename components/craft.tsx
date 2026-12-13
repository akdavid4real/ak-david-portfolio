"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ArrowUpRight, Check, Github } from "lucide-react"
import { practices } from "@/data/profile"
import { highlight, type Tone } from "@/lib/highlight"
import { Reveal } from "@/components/motion"
import { cn } from "@/lib/utils"

const toneClass: Record<Tone, string> = {
  comment: "text-white/35 italic",
  string: "text-[oklch(0.88_0.17_125)]",
  keyword: "text-[oklch(0.76_0.16_300)]",
  annotation: "text-[oklch(0.82_0.15_60)]",
  number: "text-[oklch(0.8_0.15_60)]",
  fn: "text-[oklch(0.82_0.1_220)]",
  plain: "text-white/85",
}

const languageLabel = { ts: "TypeScript", js: "JavaScript", java: "Java" } as const

export function CraftPanel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const tabsRef = useRef<HTMLDivElement>(null)
  const practice = practices[active]

  // Moves to the next practice on its own until someone picks one.
  useEffect(() => {
    if (paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setTimeout(() => setActive((i) => (i + 1) % practices.length), 9000)
    return () => clearTimeout(id)
  }, [active, paused])

  const pick = (i: number) => {
    setPaused(true)
    setActive(i)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1
    const next = (active + step + practices.length) % practices.length
    pick(next)
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
      <Reveal>
        <div ref={tabsRef} role="tablist" aria-orientation="vertical" aria-label="How I build" onKeyDown={onKeyDown} className="space-y-2">
          {practices.map((p, i) => {
            const selected = i === active
            return (
              <button
                key={p.id}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls={`panel-${p.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => pick(i)}
                className={cn(
                  "group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 sm:p-6",
                  selected ? "border-brand/40 bg-surface" : "border-transparent hover:bg-surface/60",
                )}
              >
                <div className="flex items-start gap-4">
                  <span className={cn("mt-1 font-mono text-xs", selected ? "text-brand" : "text-muted-foreground")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <p className={cn("text-lg font-medium tracking-tight transition-colors sm:text-xl", selected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
                      {p.title}
                    </p>
                    <div
                      className={cn(
                        "grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        selected ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="text-[15px] leading-relaxed text-muted-foreground">{p.summary}</p>
                        <ul className="mt-4 space-y-2">
                          {p.points.map((point) => (
                            <li key={point} className="flex gap-2.5 text-sm text-foreground/90">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Timer bar while the panel advances by itself */}
                {selected && !paused && (
                  <span
                    key={`bar-${active}`}
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-brand/70 motion-safe:animate-[grow_9s_linear_forwards]"
                    aria-hidden
                  />
                )}
              </button>
            )
          })}
        </div>
      </Reveal>

      <Reveal delay={120} className="min-w-0">
        <div
          role="tabpanel"
          id={`panel-${practice.id}`}
          aria-labelledby={`tab-${practice.id}`}
          className="overflow-hidden rounded-2xl border border-white/10 bg-code shadow-[0_40px_120px_-40px_rgb(0_0_0/0.7)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#28c840]" />
              <span className="ml-2 truncate font-mono text-xs text-white/50">{practice.file}</span>
            </div>
            <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/50">
              {languageLabel[practice.language]}
            </span>
          </div>

          <pre key={practice.id} className="max-h-[460px] overflow-auto p-5 font-mono text-[12.5px] leading-6 motion-safe:animate-[fade-up_500ms_cubic-bezier(0.16,1,0.3,1)] sm:text-[13px]">
            <code>
              {highlight(practice.code).map((line, i) => (
                <div key={i} className="flex">
                  <span className="mr-5 w-6 shrink-0 select-none text-right text-white/20">{i + 1}</span>
                  <span className="whitespace-pre">
                    {line.length === 0 ? " " : line.map((piece, j) => (
                      <span key={j} className={toneClass[piece.tone]}>
                        {piece.text}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </code>
          </pre>

          <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs text-white/50">
            <span>Excerpt from my own repo, trimmed where marked</span>
            <a
              href={practice.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              {practice.source.label}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
