"use client"

import { useState } from "react"
import { profile } from "@/data/profile"
import { MaskLines, Reveal } from "@/components/motion"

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

  const channels = [
    { label: "WhatsApp", value: profile.phone, href: `https://wa.me/${profile.whatsapp}`, external: true },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, external: false },
    { label: "GitHub", value: "akdavid4real", href: profile.socials.github, external: true },
    { label: "LinkedIn", value: "david-akinwumi-tech", href: profile.socials.linkedin, external: true },
    { label: "X", value: "@ak_david_", href: profile.socials.x, external: true },
  ]

  return (
    <section id="contact" className="scroll-mt-16 bg-brand text-brand-foreground">
      <div className="frame pb-10 pt-6 md:pb-14">
        <div className="grid grid-cols-12 gap-4 border-t border-brand-foreground/25 pt-4">
          <p className="label col-span-6 md:col-span-3">(05) Contact</p>
          <p className="label col-span-6 text-right md:col-span-9">
            Open to full-stack roles and freelance builds
          </p>
        </div>

        <h2 className="mt-14 md:mt-20">
          <a href={`mailto:${profile.email}`} className="group block" aria-label={`Email ${profile.name}`}>
            <MaskLines
              className="display text-[clamp(4.5rem,19vw,20rem)] leading-[0.82]"
              stagger={110}
              lines={[
                <span key="a" className="block transition-transform duration-700 ease-[cubic-bezier(0.2,0.75,0.1,1)] group-hover:translate-x-4">
                  Let&apos;s build
                </span>,
                <span key="b" className="flex items-center justify-between gap-6">
                  <span className="transition-transform duration-700 ease-[cubic-bezier(0.2,0.75,0.1,1)] group-hover:-translate-x-4">
                    something
                  </span>
                  <span
                    aria-hidden
                    className="font-sans text-[0.45em] font-light leading-none transition-transform duration-700 ease-[cubic-bezier(0.2,0.75,0.1,1)] group-hover:-translate-y-2 group-hover:translate-x-2"
                  >
                    ↗
                  </span>
                </span>,
              ]}
            />
          </a>
        </h2>

        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-20">
          <Reveal className="col-span-12 md:col-span-5">
            <p className="label opacity-70">Email gets the fastest answer</p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <a
                href={`mailto:${profile.email}`}
                className="text-2xl font-medium tracking-tight underline decoration-1 underline-offset-[6px] md:text-3xl"
              >
                {profile.email}
              </a>
              <button type="button" onClick={copyEmail} className="label roll" data-text={copied ? "Copied" : "Copy"}>
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied" : ""}
              </span>
            </div>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-6 md:col-start-7" delay={120}>
            <ul>
              {channels.map((channel) => (
                <li key={channel.label} className="border-t border-brand-foreground/25 last:border-b">
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-baseline justify-between gap-4 py-3"
                  >
                    <span className="label">{channel.label}</span>
                    <span className="text-sm transition-transform duration-500 group-hover:-translate-x-1">
                      {channel.value} <span aria-hidden>↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
