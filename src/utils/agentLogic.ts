import profileData from '../data/profileData'

function formatList(items?: string[]): string {
  if (!items || items.length === 0) return ''
  return items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.slice(-1)}` : items[0]
}

function hasAny(query: string, terms: string[]): boolean {
  const normalized = query.toLowerCase()
  return terms.some((term) => normalized.includes(term))
}

function findProject(query: string) {
  const normalized = query.toLowerCase()
  return profileData.projects.find((project) => {
    const name = project.name.toLowerCase()
    const client = project.client.toLowerCase()
    const id = project.id.toLowerCase()
    const description = project.description.toLowerCase()
    return normalized.includes(name) || normalized.includes(id) || normalized.includes(client) || normalized.includes(description)
  })
}

function getExperienceSummary(): string {
  const roles = profileData.experience.slice(0, 3).map((exp) => `${exp.role} at ${exp.company} (${exp.period})`)
  return `Experience highlights include ${formatList(roles)}. The current role focuses on banking and payments integrations, asynchronous microservices, and secure API architecture.`
}

function getSkillsSummary(): string {
  const skills = profileData.technicalSkills
  return `Key skills cover ${formatList(skills.languages)} for languages; ${formatList(skills.frameworks)} for frameworks; ${formatList(skills.architecture)} for architecture; ${formatList(skills.security)} for security; ${formatList(skills.messaging)} for messaging; ${formatList(skills.cloudDevOps)} for cloud and DevOps; ${formatList(skills.databases)} for databases; ${formatList(skills.toolsPlatforms)} for tools and platforms; and ${formatList(skills.aiPlatforms)} for AI platforms.`
}

function getProjectsSummary(): string {
  const projectNames = profileData.projects.map((project) => project.name)
  return `Highlighted projects include ${formatList(projectNames)}.`
}

export function getAgentResponse(query: string): string {
  const normalized = (query || '').trim()
  if (!normalized) {
    return 'Please ask a question about the profile, experience, skills, projects, education, or contact information.'
  }

  if (hasAny(normalized, ['summary', 'about you', 'who are you', 'profile'])) {
    return profileData.professionalSummary
  }

  if (hasAny(normalized, ['project', 'work', 'integration', 'payment', 'banking'])) {
    const project = findProject(normalized)
    if (project) {
      return `${project.name} for ${project.client}: ${project.description} ${project.details} Security: ${project.security} Technology: ${formatList(project.tech)}.`
    }
    return `${getProjectsSummary()} Ask about a specific project name for more detail.`
  }

  if (hasAny(normalized, ['experience', 'worked', 'role', 'current position', 'career', 'company', 'team'])) {
    const current = profileData.experience[0]
    if (hasAny(normalized, ['current', 'present', 'now'])) {
      return `Current role: ${current.role} at ${current.company} (${current.period}). ${current.highlights.slice(0, 3).join(' ')}`
    }
    return getExperienceSummary()
  }

  if (hasAny(normalized, ['skill', 'technology', 'tech', 'stack', 'language'])) {
    return getSkillsSummary()
  }

  if (hasAny(normalized, ['education', 'degree', 'studies', 'university'])) {
    const education = profileData.education.map((item) => `${item.degree} from ${item.institution} (${item.year})`)
    return `Education: ${formatList(education)}.`
  }

  if (hasAny(normalized, ['phone', 'mobile', 'call', 'number'])) {
    const contact = profileData.personalInfo
    if (!contact.phone) {
      return `Phone number is not available in this profile. Please contact via email at ${contact.email} or LinkedIn at ${contact.linkedin}.`
    }
    return `Phone: ${contact.phone}.`
  }

  if (hasAny(normalized, ['contact', 'email', 'linkedin', 'github'])) {
    const contact = profileData.personalInfo
    const phoneText = contact.phone ? ` Phone: ${contact.phone}.` : ''
    return `Contact information: ${contact.fullName}, ${contact.title}. Email: ${contact.email}.${phoneText} LinkedIn: ${contact.linkedin}. GitHub: ${contact.github}.`
  }

  if (hasAny(normalized, ['competency', 'strength', 'leadership', 'advantages', 'expertise'])) {
    return `Core competencies: ${formatList(profileData.coreCompetencies)}.`
  }

  return `${profileData.professionalSummary} ${getExperienceSummary()} ${getSkillsSummary()} ${getProjectsSummary()} If you want more detail, ask a specific question about experience, projects, skills, education, or contact information.`
}
