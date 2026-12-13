"use client"

import { useState } from "react"
import { practices, type Practice } from "@/data/profile"
import { highlight, type Tone } from "@/lib/highlight"
import { SectionHeader } from "@/components/section-header"
import { Reveal } from "@/components/motion"
import { cn } from "@/lib/utils"

// Kept deliberately quiet: one accent for strings and annotations, the rest
// in shades of the code colour, so the code reads as text, not a light show.
const toneClass: Record<Tone, string> = {
  comment: "italic opacity-45",
  string: "text-brand",
  keyword: "font-semibold",
  annotation: "text-brand",
  number: "text-brand",
  fn: "underline decoration-brand/50 underline-offset-4",
  plain: "opacity-85",
}

const languageName = { ts: "TypeScript", js: "JavaScript", java: "Java" } as const
const PREVIEW_LINES = 12

function CodeBlock({ practice }: { practice: Practice }) {
  const [expanded, setExpanded] = useState(false)
  const lines = highlight(practice.code)
  const long = lines.length > PREVIEW_LINES + 2
  const shown = long && !expanded ? lines.slice(0, PREVIEW_LINES) : lines

  return (
    <figure className="border border-border bg-code text-code-foreground">
      <figcaption className="label flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
        <span className="truncate opacity-80">{practice.file}</span>
        <span className="shrink-0 text-brand">{languageName[practice.language]}</span>
      </figcaption>
      <div className="relative">
        <pre className="overflow-x-auto px-4 py-5 font-mono text-[12.5px] leading-6 md:text-[13px]">
          <code>
            {shown.map((line, i) => (
              <div key={i} className="flex">
                <span className="mr-5 w-5 shrink-0 select-none text-right opacity-30">{i + 1}</span>
                <span className="whitespace-pre">
                  {line.map((piece, j) => (
                    <span key={j} className={toneClass[piece.tone]}>
                      {piece.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
        {long && !expanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-code to-transparent" />
        )}
      </div>
      <div className="label flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3">
        {long ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="roll text-code-foreground hover:text-brand"
            data-text={expanded ? "Show less" : `Show all ${lines.length} lines`}
            aria-expanded={expanded}
          >
            <span>{expanded ? "Show less" : `Show all ${lines.length} lines`}</span>
          </button>
        ) : (
          <span className="opacity-60">Excerpt, trimmed where marked</span>
        )}
        <a
          href={practice.source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="roll hover:text-brand"
          data-text={`${practice.source.label} repo ↗`}
        >
          <span>{practice.source.label} repo ↗</span>
        </a>
      </div>
    </figure>
  )
}

export function Craft() {
  return (
    <section id="craft" className="scroll-mt-16 py-24 md:py-36">
      <div className="frame">
        <SectionHeader
          index="02"
          label="How I build"
          title={["The parts", "users never see"]}
          intro="Four problems I've had to solve for real, and the code from my own repos that solved them."
        />

        <ol className="mt-16 md:mt-24">
          {practices.map((practice, i) => (
            <li key={practice.id} className="grid grid-cols-12 gap-x-4 gap-y-8 border-t border-border py-10 md:py-14">
              <Reveal className="col-span-12 md:col-span-4">
                <p className="label text-brand">02.{i + 1}</p>
                <h3 className="mt-4 text-3xl font-medium leading-[1.05] tracking-tight md:text-4xl">{practice.title}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{practice.summary}</p>
                <ul className="mt-6 space-y-3 border-t border-border pt-5">
                  {practice.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm">
                      <span className="mt-2 h-px w-4 shrink-0 bg-brand" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className={cn("col-span-12 min-w-0 md:col-span-7 md:col-start-6")} delay={120}>
                <CodeBlock practice={practice} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
