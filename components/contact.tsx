"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Copy, MessageCircle, Phone } from "lucide-react"
import { profile } from "@/data/profile"
import { Magnetic, Reveal, SplitWords } from "@/components/motion"

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 pb-10 pt-24 sm:px-8 sm:pt-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-16 sm:px-14 sm:py-24">
          <div className="aurora -z-10 opacity-70" aria-hidden />
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="text-brand">05</span>
            <span className="h-px w-10 bg-border" aria-hidden />
            Contact
          </p>

          <h2 className="mt-8 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-7xl lg:text-8xl">
            <SplitWords text="Have something" />
            <br />
            <span className="font-serif font-normal italic tracking-[-0.01em] text-brand">
              <SplitWords text="worth building?" delay={150} />
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm open to full-stack roles, freelance builds and the occasional good side project. Email gets the
            fastest answer.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.4}>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex h-14 items-center gap-2 rounded-full bg-brand px-8 text-base font-semibold text-brand-foreground shadow-[0_10px_50px_-10px] shadow-brand/60 transition-transform hover:scale-[1.04]"
              >
                Email me
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-14 items-center gap-2.5 rounded-full border border-border bg-background/60 px-6 font-mono text-sm text-foreground backdrop-blur transition-colors hover:border-foreground/40"
            >
              {copied ? <Check className="h-4 w-4 text-brand" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite">{copied ? "Copied to clipboard" : profile.email}</span>
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
              <Phone className="h-4 w-4" /> {profile.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
