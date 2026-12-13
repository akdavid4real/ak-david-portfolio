"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react"
import { profile } from "@/data/profile"
import { Reveal } from "@/components/reveal"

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
    <section id="contact" className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-14">
          <div
            className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-brand opacity-10 blur-3xl"
            aria-hidden
          />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">Contact</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Have a product to build or a role to fill?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm open to full-stack roles, freelance builds and collaborations. Email is the fastest way to reach me.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" />
                Email me
              </a>
            </Button>
            <Button size="lg" variant="outline" onClick={copyEmail}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : profile.email}
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-foreground">
              <Phone className="h-4 w-4" /> {profile.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
