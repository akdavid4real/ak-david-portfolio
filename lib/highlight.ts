// A deliberately small syntax highlighter for the code excerpts on the page.
// It knows comments, strings, annotations, numbers and a handful of keywords:
// enough colour to read the code, without shipping a highlighting library.

export type Tone = "comment" | "string" | "keyword" | "annotation" | "number" | "fn" | "plain"
export type Piece = { text: string; tone: Tone }

const KEYWORDS = new Set([
  "const", "let", "var", "function", "return", "if", "else", "for", "while", "of", "in", "new", "throw",
  "async", "await", "export", "import", "from", "true", "false", "null", "undefined", "try", "catch",
  "public", "private", "class", "static", "final", "void", "typeof",
])

const TOKEN = /(\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(@[A-Za-z]+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g

export function highlight(code: string): Piece[][] {
  return code.split("\n").map((line) => {
    const pieces: Piece[] = []
    let last = 0
    for (const match of line.matchAll(TOKEN)) {
      const index = match.index ?? 0
      if (index > last) pieces.push({ text: line.slice(last, index), tone: "plain" })
      const [text, comment, string, annotation, number, fn, word] = match
      let tone: Tone = "plain"
      if (comment) tone = "comment"
      else if (string) tone = "string"
      else if (annotation) tone = "annotation"
      else if (number) tone = "number"
      else if (fn) tone = KEYWORDS.has(fn) ? "keyword" : "fn"
      else if (word && KEYWORDS.has(word)) tone = "keyword"
      pieces.push({ text, tone })
      last = index + text.length
    }
    if (last < line.length) pieces.push({ text: line.slice(last), tone: "plain" })
    return pieces
  })
}
