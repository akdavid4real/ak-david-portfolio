import { SectionHeading } from "@/components/section-heading"
import { CraftPanel } from "@/components/craft"

export function Craft() {
  return (
    <section id="craft" className="relative scroll-mt-24 border-t border-border bg-surface/40 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label="How I build"
          title="The parts users never see,"
          accent="done properly."
          intro="Four problems I've had to solve for real, with the code that solved them. Pick one to read it."
        />
        <CraftPanel />
      </div>
    </section>
  )
}
