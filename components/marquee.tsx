const rowA = ["Next.js", "React", "TypeScript", "Node.js", "Express", "Spring Boot", "Java", "React Native", "Tailwind CSS"]
const rowB = ["PostgreSQL", "MongoDB", "Prisma", "Drizzle", "Turso", "Socket.io", "Paystack", "Cloudinary", "Gemini", "Vercel"]

function Row({ items, reverse = false, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  // The list is doubled so the loop is seamless when it slides by half its width.
  const loop = [...items, ...items]
  return (
    <div className="marquee-mask overflow-hidden">
      <ul
        className="marquee gap-3 py-1.5"
        data-reverse={reverse}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {loop.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className="flex shrink-0 items-center gap-3 rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Marquee() {
  return (
    <section aria-label="Tools I use" className="relative space-y-3 py-10">
      <Row items={rowA} duration="48s" />
      <Row items={rowB} reverse duration="56s" />
    </section>
  )
}
