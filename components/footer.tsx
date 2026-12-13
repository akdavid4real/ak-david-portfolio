import { profile } from "@/data/profile"
import { LagosTime } from "@/components/motion"

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-foreground text-background">
      <div className="frame grid grid-cols-2 gap-4 py-6 md:grid-cols-12">
        <p className="label md:col-span-3">
          © {year} {profile.fullName}
        </p>
        <p className="label opacity-60 md:col-span-3">Designed and built in Lagos</p>
        <p className="label opacity-60 md:col-span-3">
          Local time <LagosTime />
        </p>
        <a href="#top" className="label roll md:col-span-3 md:justify-self-end" data-text="Back to top ↑">
          <span>Back to top ↑</span>
        </a>
      </div>
    </footer>
  )
}
