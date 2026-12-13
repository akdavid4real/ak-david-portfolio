import type { ReactNode } from "react"
import { MaskLines, Reveal } from "@/components/motion"

// The opening of every section: a rule, its number and label on the left,
// and a big condensed title that slides up line by line.
export function SectionHeader({
  index,
  label,
  title,
  aside,
  intro,
}: {
  index: string
  label: string
  title: string[]
  aside?: ReactNode
  intro?: ReactNode
}) {
  return (
    <header className="grid grid-cols-12 gap-x-4 gap-y-6 border-t border-border pt-4">
      <p className="label col-span-12 flex gap-3 md:col-span-3">
        <span className="text-brand">({index})</span>
        <span className="text-muted-foreground">{label}</span>
      </p>
      <div className="col-span-12 md:col-span-9">
        <h2 className="flex items-start justify-between gap-6">
          <MaskLines className="display text-[clamp(3.5rem,11vw,10.5rem)]" lines={title} />
          {aside && <span className="label mt-2 shrink-0 text-muted-foreground">{aside}</span>}
        </h2>
        {intro && (
          <Reveal className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg" delay={200}>
            {intro}
          </Reveal>
        )}
      </div>
    </header>
  )
}
