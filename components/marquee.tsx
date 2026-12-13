// A single band of the tools Ak works with, scrolling slowly. Pauses on hover.
const tools = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Spring Boot",
  "PostgreSQL",
  "MongoDB",
  "Paystack",
  "React Native",
  "Socket.io",
  "Drizzle",
  "Gemini",
]

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {tools.map((tool) => (
        <li key={tool} className="flex items-center">
          <span className="display px-6 text-4xl md:text-5xl">{tool}</span>
          <span className="h-2.5 w-2.5 rotate-45 bg-brand-foreground" aria-hidden />
        </li>
      ))}
    </ul>
  )
}

export function Marquee() {
  return (
    <section aria-label="Tools I use" className="ticker-wrap overflow-hidden bg-brand py-4 text-brand-foreground">
      <div className="ticker">
        <Row />
        <Row hidden />
      </div>
    </section>
  )
}
