export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  title: string
  // One short line on what it is, shown above the title.
  kind: string
  description: string
  highlights?: string[]
  technologies: string[]
  links: ProjectLink[]
  featured?: boolean
  // Screenshot of the live product in /public/projects, taken Dec 2026.
  image?: string
  // For projects without a public screen to show, a drawn stand-in instead.
  visual?: "chat" | "roles"
}

const gh = (repo: string) => `https://github.com/akdavid4real/${repo}`

export const projects: Project[] = [
  {
    title: "EduFlow",
    kind: "School management system",
    description:
      "One platform for a whole school, with separate portals for admins, teachers and parents. Teachers record grades and generate report-card remarks with AI, admins see school-wide performance, and parents follow their child's progress.",
    highlights: [
      "Three role-based portals",
      "AI remarks and an early warning for at-risk students",
      "Analytics by class, subject and grade",
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Gemini AI", "Tailwind CSS"],
    links: [{ label: "Live demo", href: "https://school-management-system-umber-six.vercel.app" }],
    featured: true,
    image: "/projects/eduflow.jpg",
  },
  {
    title: "CLEOHN",
    kind: "Client project: registration agency and shop",
    description:
      "Website for a Lagos CAC registration agency. Customers browse services and buy products through a Paystack checkout; the owner changes prices, products and orders from an admin dashboard without touching code.",
    highlights: [
      "Paystack payments",
      "Admin dashboard for orders, products and reviews",
      "Image uploads through Cloudinary",
    ],
    technologies: ["Next.js 16", "TypeScript", "Turso (SQLite)", "Drizzle ORM", "Paystack", "Cloudinary"],
    links: [
      { label: "Live site", href: "https://cleohn.vercel.app" },
      { label: "Code", href: gh("CLEOHN") },
    ],
    featured: true,
    image: "/projects/cleohn.jpg",
  },
  {
    title: "QuickBite",
    kind: "Food delivery app",
    description:
      "Full-stack food delivery app with four workspaces: customers order, restaurant owners manage menus and orders, riders handle deliveries, and admins run the platform. Payments go through Paystack.",
    highlights: ["Four user roles", "Spring Boot API with tests", "Paystack payments"],
    technologies: ["Java", "Spring Boot", "React 19", "Vite", "SQLite", "Paystack"],
    links: [{ label: "Code", href: gh("quickbite") }],
    featured: true,
    visual: "roles",
  },
  {
    title: "DevSocial",
    kind: "Social platform for developers",
    description:
      "A community app where developers post, chat in real time and earn XP for taking part. Version 2 moves the API to Spring Boot with a React and Vite frontend.",
    highlights: ["Real-time chat", "XP and gamification", "Version 2 on Spring Boot"],
    technologies: ["Next.js", "TypeScript", "Node.js", "Socket.io", "MongoDB", "Spring Boot"],
    links: [
      { label: "Live demo", href: "https://techdevsocial.vercel.app/" },
      { label: "Code", href: gh("devsocial") },
      { label: "V2 code", href: gh("DevSocialV2") },
    ],
    featured: true,
    visual: "chat",
  },
  {
    title: "Nest Church",
    kind: "Church management system",
    description:
      "Management system and website for The Nest Church, Lagos, with event management and content the church team updates themselves.",
    technologies: ["Next.js", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    links: [
      { label: "Live demo", href: "https://the-church-management-system-aojs.vercel.app" },
      { label: "Code", href: gh("the-church-management-system") },
    ],
    featured: true,
    image: "/projects/nest-church.jpg",
  },
  {
    title: "Newhope Hospital",
    kind: "Hospital dashboard",
    description:
      "Hospital administration dashboard for patient records, appointment scheduling and staff coordination.",
    technologies: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Tailwind CSS"],
    // The old demo deployment returns a Vercel 404 (checked 13 Dec 2026), so only the code is linked.
    links: [{ label: "Code", href: gh("niit-newhope-hospital-project") }],
  },
  {
    title: "Jumot Collections",
    kind: "Online store",
    description:
      "E-commerce store with a product catalogue, cart and checkout, plus an admin inventory view that shows best sellers and sales.",
    technologies: ["Next.js 16", "TypeScript", "MongoDB"],
    links: [
      { label: "Live demo", href: "https://e-commerce-website-build-phi.vercel.app" },
      { label: "Code", href: gh("e-commerce-website-build") },
    ],
  },
  {
    title: "SplitEasy",
    kind: "Mobile app",
    description:
      "Splits group expenses in naira and works out the fewest transfers needed to settle up. Expo mobile app, Express API and a GSAP landing page.",
    technologies: ["React Native (Expo)", "Express", "SQLite", "GSAP"],
    links: [{ label: "Code", href: gh("SplitEasy") }],
  },
  {
    title: "Buildora",
    kind: "Hackathon project",
    description:
      "AI website builder: describe a business, get a draft site, then edit it section by section with drag and drop and publish it.",
    technologies: ["Next.js", "Turso", "Mistral AI"],
    links: [{ label: "Code", href: gh("buildora") }],
  },
  {
    title: "UniHub",
    kind: "Student social network",
    description:
      "Social network for university students with anonymous posts, academic discussion and community building.",
    technologies: ["JavaScript", "Node.js", "Express", "MongoDB"],
    links: [
      { label: "Live demo", href: "https://unihubsocial.netlify.app/" },
      { label: "Code", href: gh("UniHub") },
    ],
  },
  {
    title: "ProCare Hotel",
    kind: "Hotel website",
    description: "Hotel website with room booking, an amenities showcase and guest services.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "Live demo", href: "https://procare-hotel-suites.vercel.app/" },
      { label: "Code", href: gh("procare-hotel") },
    ],
  },
  {
    title: "Educeptis",
    kind: "EdTech platform",
    description: "Education platform concept aimed at better digital learning for students in Africa.",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Code", href: gh("Educeptis") }],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
