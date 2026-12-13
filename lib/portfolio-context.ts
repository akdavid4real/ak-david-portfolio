import { experience, practices, profile, skills } from "@/data/profile"
import { projects } from "@/data/projects"

// Builds the assistant's briefing from the same data the page shows,
// so the chat never drifts out of date with the site.
export function buildPortfolioContext() {
  const isPlaceholder = (text: string) => text.includes("[")

  const skillLines = skills.map((g) => `${g.group}: ${g.items.join(", ")}`).join("\n")

  const jobLines = experience
    .filter((job) => !isPlaceholder(job.company))
    .map((job) => {
      const points = job.points.filter((p) => !isPlaceholder(p)).join(" ")
      return `${job.title} at ${job.company} (${job.period}, ${job.location}). ${points}`
    })
    .join("\n")

  const currentLine = isPlaceholder(profile.current.company)
    ? `Currently works as a ${profile.current.title.toLowerCase()} at a healthcare startup.`
    : `Currently works as a ${profile.current.title.toLowerCase()} at ${profile.current.company}.`

  const practiceLines = practices
    .map((p) => `${p.title} (${p.source.label}): ${p.summary} ${p.points.join("; ")}.`)
    .join("\n")

  const projectLines = projects
    .map((p) => {
      const links = p.links.map((l) => `${l.label}: ${l.href}`).join(", ")
      return `${p.title} (${p.kind}). ${p.description}${p.technologies.length ? ` Stack: ${p.technologies.join(", ")}.` : ""} ${links}`
    })
    .join("\n\n")

  return `You are the assistant on ${profile.name}'s portfolio site. Visitors are usually recruiters, clients or other developers.
Answer in plain text without markdown (no asterisks, no bullet symbols), in a friendly, direct tone, and keep answers short.
Only use the facts below. If something isn't covered, say you don't know and suggest emailing ${profile.email}.

About: ${profile.name} (${profile.fullName}), ${profile.role} based in ${profile.location}. ${currentLine}
${profile.about.join(" ")}

Skills:
${skillLines}

Experience:
${jobLines}

Projects:
${projectLines}

How Ak builds (engineering examples from public repos):
${practiceLines}

Contact: email ${profile.email}, GitHub ${profile.socials.github}, LinkedIn ${profile.socials.linkedin}, X ${profile.socials.x}.`
}
