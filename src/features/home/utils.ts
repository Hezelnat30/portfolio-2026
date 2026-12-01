import { ORIGIN_CODE } from './constants'
import type { Job, Ticket, YearMonth } from './types'

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

function parseYearMonth(value: YearMonth) {
  const [year, month] = value.split('-').map(Number)
  return { year, month }
}

function toShortPeriod(value: YearMonth) {
  const { year, month } = parseYearMonth(value)
  return `${String(month).padStart(2, '0')}.${String(year).slice(-2)}`
}

function toMonthLabel(value: YearMonth) {
  const { year, month } = parseYearMonth(value)
  return `${MONTHS[month - 1]} ${year}`
}

export function toTickets(jobs: ReadonlyArray<Job>): Ticket[] {
  const sorted = [...jobs].sort((a, b) =>
    a.startedAt.localeCompare(b.startedAt),
  )

  return sorted.map((job, index) => {
    const isCurrent = job.endedAt === null
    return {
      ...job,
      pass: String(index + 1).padStart(2, '0'),
      from: index === 0 ? ORIGIN_CODE : sorted[index - 1].code,
      status: isCurrent ? 'in-flight' : 'landed',
      periodLabel: `${toShortPeriod(job.startedAt)}–${
        job.endedAt === null ? 'now' : toShortPeriod(job.endedAt)
      }`,
      boardedLabel: `${toMonthLabel(job.startedAt)}${isCurrent ? ' → now' : ''}`,
    }
  })
}
