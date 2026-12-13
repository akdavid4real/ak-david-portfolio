import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

// Serif italic used for a word or two in each heading.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
})

const description =
  "Ak David is a full-stack developer in Lagos, building NactiveHealth and shipping web and mobile products with Next.js, Node.js, Spring Boot, MongoDB and PostgreSQL."

export const metadata: Metadata = {
  metadataBase: new URL("https://ak-david-portfolio.vercel.app"),
  title: "Ak David | Full-Stack Developer in Lagos",
  description,
  openGraph: {
    title: "Ak David | Full-Stack Developer",
    description,
    url: "https://ak-david-portfolio.vercel.app",
    siteName: "Ak David",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ak David | Full-Stack Developer",
    description,
    creator: "@ak_david_",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}>
      <body className="grain">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
