import { NextResponse } from "next/server"
import { buildPortfolioContext } from "@/lib/portfolio-context"

// The Gemini key now stays on the server. GEMINI_API_KEY is preferred; the old
// NEXT_PUBLIC_GEMINI_API_KEY still works so the current Vercel setting keeps the chat running.
const GEMINI_MODEL = "gemini-2.5-flash-lite"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "The chat isn't set up yet." }, { status: 503 })
  }

  let messages: ChatMessage[] = []
  try {
    const body = await request.json()
    messages = Array.isArray(body?.messages) ? body.messages : []
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 })
  }

  // Keep the request small: last 12 turns, each capped in length.
  const recent = messages
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.slice(0, 2000) }],
    }))

  // Gemini needs the history to open with a user turn, so drop any answer left at the front by the slice.
  while (recent.length > 0 && recent[0].role === "model") recent.shift()

  if (recent.length === 0 || recent[recent.length - 1].role !== "user") {
    return NextResponse.json({ error: "Ask a question first." }, { status: 400 })
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: buildPortfolioContext() }] },
          contents: recent,
          generationConfig: { maxOutputTokens: 600, temperature: 0.4 },
        }),
      },
    )

    const data = await response.json()
    const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text
    if (!response.ok || !text) {
      console.error("Gemini error", response.status, data?.error?.message)
      return NextResponse.json({ error: "The assistant couldn't answer just now." }, { status: 502 })
    }

    return NextResponse.json({ reply: text })
  } catch (error) {
    console.error("Chat route failed", error)
    return NextResponse.json({ error: "The assistant couldn't answer just now." }, { status: 502 })
  }
}
