import { SplitWords } from "@/components/motion"

// Heading used by every section: a small numbered label, then a large title whose
// words rise in on scroll. `accent` is set in the serif italic after the title.
export function SectionHeading({
  index,
  label,
  title,
  accent,
  intro,
}: {
  index: string
  label: string
  title: string
  accent?: string
  intro?: string
}) {
  return (
    <div className="mb-14 max-w-3xl sm:mb-20">
      <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
        <span className="text-brand">{index}</span>
        <span className="h-px w-10 bg-border" aria-hidden />
        {label}
      </p>
      <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl">
        <SplitWords text={title} />
        {accent && (
          <>
            {" "}
            <span className="font-serif font-normal italic tracking-normal text-brand">
              <SplitWords text={accent} delay={title.split(" ").length * 55} />
            </span>
          </>
        )}
      </h2>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}
