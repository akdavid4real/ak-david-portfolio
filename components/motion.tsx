"use client"

// Small, dependency-free motion helpers. Every effect here checks
// prefers-reduced-motion, and the CSS in app/globals.css switches the
// transitions off too, so nothing moves for people who asked it not to.

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const onChange = () => setReduced(query.matches)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return reduced
}

// True once the element has scrolled into view (and stays true).
export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

// Fades and lifts its children the first time they scroll into view.
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
}) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <Tag
      ref={ref}
      data-visible={inView}
      className={cn("reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

// Big type that slides up line by line from behind a mask.
// Screen readers get the whole text once; the animated lines are hidden from them.
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 90,
  immediate = false,
  as: Tag = "span",
}: {
  lines: ReactNode[]
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  immediate?: boolean
  as?: ElementType
}) {
  const [ref, inView] = useInView<HTMLElement>(0.2)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (!immediate) return
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [immediate])
  const visible = immediate ? mounted : inView
  const label = lines.filter((line) => typeof line === "string").join(" ")
  return (
    <Tag ref={ref} data-visible={visible} className={cn("block", className)}>
      {label && <span className="sr-only">{label}</span>}
      {lines.map((line, i) => (
        <span key={i} className={cn("mask-line", lineClassName)} aria-hidden={label ? true : undefined}>
          <span style={{ transitionDelay: `${delay + i * stagger}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}

// A thin orange line along the top of the page that tracks how far you've read.
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const max = document.documentElement.scrollHeight - window.innerHeight
        const progress = max > 0 ? window.scrollY / max : 0
        el.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left scale-x-0 bg-brand"
    />
  )
}

// The current time in Lagos, so visitors know when a reply is likely.
export function LagosTime({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
    })
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span className={cn("tabular-nums", className)} suppressHydrationWarning>
      {time ?? "--:--"} WAT
    </span>
  )
}
