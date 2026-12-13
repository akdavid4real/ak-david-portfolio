// Everything the site says about Ak lives in this file and in data/projects.ts,
// so updating the portfolio is an edit here, not a hunt through components.
//
// Lines marked TODO(Ak) are placeholders for facts that are not in the repos yet.
// They show on the page in [square brackets] until they are filled in.

export const profile = {
  name: "Ak David",
  fullName: "David Akinwumi",
  role: "Full-Stack Developer",
  location: "Lagos, Nigeria",
  email: "akdavid4real@gmail.com",
  phone: "+234 810 086 5582",
  whatsapp: "2348100865582",
  // TODO(Ak): put your CV in /public (e.g. /public/ak-david-cv.pdf) and set the path here.
  // The "Download CV" buttons stay hidden while this is empty.
  cvUrl: "",
  socials: {
    github: "https://github.com/akdavid4real",
    linkedin: "https://www.linkedin.com/in/david-akinwumi-tech/",
    x: "https://x.com/ak_david_",
  },
  current: {
    title: "Full-Stack Developer",
    company: "NactiveHealth",
    companyUrl: "https://nactivehealth.com/",
  },
  headline:
    "I build web and mobile products end to end, from the database to the screen: school platforms, health tools, online stores and payment flows made for Nigerian users.",
  about: [
    "I'm a full-stack developer in Lagos. Right now I work on NactiveHealth, a digital health platform for Nigeria, and outside work I ship software for schools, churches and small businesses.",
    "Most of my work is TypeScript on both sides: Next.js and React on the front, Node.js and Express behind it, with MongoDB or PostgreSQL underneath. I've also built APIs in Java with Spring Boot and a mobile app with React Native.",
    "I care about the boring parts that make software usable in Nigeria: Paystack checkouts that don't fail halfway, dashboards admins can run without calling me, and pages that load on a slow connection.",
  ],
}

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native (Expo)"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Spring Boot (Java)", "REST APIs", "Socket.io"],
  },
  {
    group: "Data",
    items: ["MongoDB", "PostgreSQL", "SQLite / Turso", "Prisma", "Drizzle ORM"],
  },
  {
    group: "Integrations",
    items: ["Paystack", "Cloudinary", "Gemini AI", "Vercel", "Git & GitHub"],
  },
]

export interface ExperienceItem {
  title: string
  company: string
  location: string
  period: string
  current?: boolean
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    title: profile.current.title,
    company: profile.current.company,
    location: "Lagos, Nigeria",
    // TODO(Ak): the month and year you started.
    period: "[Start month, year] to Present",
    current: true,
    points: [
      "Full-stack developer on a platform where patients in Nigeria find verified doctors, book appointments, hold video consultations and manage their health records.",
      // TODO(Ak): replace with one thing you built or shipped there, ideally with a number
      // (users, doctors onboarded, response time, features shipped).
      "[One thing you built there, with a number if you have one]",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "DevSocial",
    location: "Remote",
    // TODO(Ak): confirm this is still ongoing, or give an end date.
    period: "Aug 2024 to Present",
    points: [
      "Lead development of a social platform for developers with live chat, feeds and an XP system.",
      "Rebuilt the API in Spring Boot for version 2, with a React and Vite frontend.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "The Nest Church",
    location: "Lagos, Nigeria",
    period: "Jun 2024 to Aug 2024",
    points: [
      "Built and deployed the church's management system: events, content and member-facing pages.",
      "Wrote the Express and MongoDB API behind it and the responsive Next.js frontend.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Educeptis",
    location: "Lagos, Nigeria",
    period: "Jan 2024 to May 2024",
    points: [
      "Built dashboards, form workflows and backend APIs for an education platform.",
    ],
  },
  {
    title: "Freelance Developer",
    company: "Self-employed",
    location: "Lagos, Nigeria",
    period: "2023 to early 2024",
    points: [
      "Designed and built websites and landing pages for small businesses with React, Node.js and MongoDB.",
    ],
  },
]
