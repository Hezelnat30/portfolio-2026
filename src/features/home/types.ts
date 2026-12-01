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

export type TicketStatus = 'landed' | 'in-flight'

export type Ticket = Job & {
  pass: string
  from: string
  status: TicketStatus
  periodLabel: string
  boardedLabel: string
}
