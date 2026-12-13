"use client"

import { useEffect, useRef } from "react"

// A paragraph whose words light up one by one as it moves up the screen.
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(" ")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"))
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"))
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const start = window.innerHeight * 0.85
      const end = window.innerHeight * 0.35
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.6)))
      const lit = progress * spans.length
      spans.forEach((s, i) => {
        s.style.opacity = String(Math.min(1, Math.max(0.18, lit - i + 0.18)))
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} data-w className="transition-opacity duration-200" style={{ opacity: 0.18 }}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  )
}
