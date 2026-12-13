import type React from "react"
import type { Metadata } from "next"
import { Anton, Geist, Geist_Mono } from "next/font/google"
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

// Condensed display face for names, section titles and the contact line.
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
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
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} antialiased`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
