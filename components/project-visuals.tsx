// Drawn stand-ins for projects that have no public screen worth showing.
// They describe what the product does; they are not screenshots.

export function ChatVisual() {
  const messages = [
    { me: false, name: "tolu.dev", text: "anyone tried Bun with Prisma yet?" },
    { me: true, name: "you", text: "yep, works. migrations still need node" },
    { me: false, name: "kemi", text: "+1, shipped mine last week 🚀" },
  ]
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[linear-gradient(160deg,oklch(0.22_0.04_170),oklch(0.14_0.02_220))] p-5 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-white/60"># general · 128 online</p>
        <span className="rounded-full bg-[oklch(0.85_0.17_160)] px-2.5 py-1 font-mono text-[10px] font-semibold text-black">
          +25 XP
        </span>
      </div>
      <ul className="mt-6 space-y-3">
        {messages.map((m, i) => (
          <li
            key={i}
            className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-lg ${
              m.me ? "ml-auto rounded-br-md bg-[oklch(0.85_0.17_160)] text-black" : "rounded-bl-md bg-white/10 text-white"
            }`}
          >
            {!m.me && <p className="mb-0.5 font-mono text-[10px] text-white/50">{m.name}</p>}
            {m.text}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center gap-2 text-xs text-white/50">
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:120ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:240ms]" />
        </span>
        dami is typing
      </div>
    </div>
  )
}

export function RolesVisual() {
  const roles = [
    { role: "CUSTOMER", path: "POST /api/cart/add", ok: true },
    { role: "RESTAURANT_OWNER", path: "POST /api/menu/{id}", ok: true },
    { role: "RIDER", path: "POST /api/menu/{id}", ok: false },
    { role: "ADMIN", path: "GET /api/admin/**", ok: true },
  ]
  return (
    <div className="flex h-full w-full flex-col justify-center bg-[linear-gradient(160deg,oklch(0.25_0.06_45),oklch(0.14_0.02_20))] p-5 sm:p-8">
      <p className="font-mono text-xs text-white/60">quickbite-api · spring security</p>
      <ul className="mt-5 space-y-2.5 font-mono text-xs sm:text-sm">
        {roles.map((r) => (
          <li key={r.role + r.path} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/25 px-3 py-2.5">
            <span className="truncate text-white/85">
              <span className="text-[oklch(0.82_0.15_60)]">{r.role}</span> <span className="text-white/40">→</span> {r.path}
            </span>
            <span
              className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold ${
                r.ok ? "bg-[oklch(0.8_0.17_145)] text-black" : "bg-[oklch(0.65_0.2_25)] text-white"
              }`}
            >
              {r.ok ? "200" : "403"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
