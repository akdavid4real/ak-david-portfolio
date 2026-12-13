import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { Projects } from "@/components/projects"
import { Craft } from "@/components/craft-section"
import { Experience } from "@/components/experience"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { AIChat } from "@/components/ai-chat"
import { ScrollProgress } from "@/components/motion"

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <Craft />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
      <AIChat />
    </div>
  )
}
