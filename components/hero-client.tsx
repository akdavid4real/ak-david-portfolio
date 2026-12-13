"use client"

import { useEffect, useMemo, useState } from "react"
import { usePrefersReducedMotion } from "@/components/motion"

// Cycles through a few words in place, each sliding up out of the way of the next.
export function RotatingWords({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0)
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [reduced, words.length, interval])

  // The widest word sets the box so the line never jumps.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "")

  return (
    <span className="relative inline-grid align-bottom">
      <span className="sr-only">{words.join(", ")}</span>
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {longest}
      </span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden
          className="col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: i === index ? 1 : 0,
            transform: i === index ? "translateY(0)" : i === (index - 1 + words.length) % words.length ? "translateY(-60%)" : "translateY(60%)",
            filter: i === index ? "none" : "blur(8px)",
          }}
        >
          {word}
        </span>
      ))}
    </span>
  )
}

type Token = { text: string; tone?: "key" | "str" | "kw" | "punct" | "bool" | "comment" }

const toneClass: Record<NonNullable<Token["tone"]>, string> = {
  kw: "text-[oklch(0.75_0.16_300)]",
  key: "text-[oklch(0.82_0.1_220)]",
  str: "text-[oklch(0.88_0.17_125)]",
  bool: "text-[oklch(0.8_0.15_60)]",
  punct: "text-white/50",
  comment: "text-white/35 italic",
}

// A small code window that types itself out, like an editor on a live share.
export function CodeWindow({ lines }: { lines: Token[][] }) {
  const reduced = usePrefersReducedMotion()
  const total = useMemo(() => lines.reduce((n, line) => n + line.reduce((m, t) => m + t.text.length, 0) + 1, 0), [lines])
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (reduced) {
      setShown(total)
      return
    }
    let frame = 0
    let last = 0
    const startDelay = 700
    const begin = performance.now() + startDelay
    const tick = (now: number) => {
      if (now >= begin && now - last > 22) {
        last = now
        setShown((n) => Math.min(total, n + 2))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced, total])

  let budget = shown
  const done = shown >= total

  return (
    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-white/90 sm:p-6 sm:text-sm">
      <code>
        {lines.map((line, li) => {
          const lineLength = line.reduce((m, t) => m + t.text.length, 0) + 1
          const visibleHere = Math.max(0, Math.min(lineLength, budget))
          const isCurrent = !done && budget > 0 && budget < lineLength
          budget -= lineLength
          let left = visibleHere
          return (
            <div key={li} className="flex">
              <span className="mr-5 w-5 shrink-0 select-none text-right text-white/20">{li + 1}</span>
              <span className="whitespace-pre">
                {line.map((token, ti) => {
                  if (left <= 0) return null
                  const part = token.text.slice(0, left)
                  left -= token.text.length
                  return (
                    <span key={ti} className={token.tone ? toneClass[token.tone] : undefined}>
                      {part}
                    </span>
                  )
                })}
                {(isCurrent || (done && li === lines.length - 1)) && <span className="caret" aria-hidden />}
              </span>
            </div>
          )
        })}
      </code>
    </pre>
  )
}
