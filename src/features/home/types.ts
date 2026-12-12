import type { TECH_ICONS } from '@/components/icons/tech-icons'

export type YearMonth = `${number}-${number}` // 'YYYY-MM'

export type Job = {
  id: string
  code: string
  company: string
  role: string
  startedAt: YearMonth
  endedAt: YearMonth | null // null = currently working here
  highlights: ReadonlyArray<string>
}

export type ProjectImage = {
  url: string
  alt: string
}

export type Tech = {
  id: string
  name: string
  icon: keyof typeof TECH_ICONS
}

export type ProjectFeature = {
  id: string
  label: string
}

// Mirrors the expected GET /projects item shape.
export type Project = {
  id: string
  slug: string
  tabLabel: string
  category: string
  title: string
  summary: string
  image: ProjectImage
  features: ReadonlyArray<ProjectFeature>
  year: number | null
  techStack: ReadonlyArray<Tech>
}

export type TicketStatus = 'landed' | 'in-flight'

export type Ticket = Job & {
  pass: string
  from: string
  status: TicketStatus
  boardedLabel: string
}
