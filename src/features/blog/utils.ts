import type { ApiResponse } from './types'

const MONTHS = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
] as const

// All helpers read UTC so SSR and client output match (no hydration mismatch).

function shortMonth(date: Date): string {
  return MONTHS[date.getUTCMonth()]
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  const day = String(date.getUTCDate()).padStart(2, '0')
  return `${day} ${shortMonth(date)} ${date.getUTCFullYear()}`
}

export function formatDateJp(iso: string): string {
  const date = new Date(iso)
  return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`
}

export function splitDate(iso: string): { day: string; month: string } {
  const date = new Date(iso)
  return {
    day: String(date.getUTCDate()).padStart(2, '0'),
    month: `${shortMonth(date)} ${date.getUTCFullYear()}`,
  }
}

export function unwrap<T>(res: ApiResponse<T>): T {
  if (!res.success) throw new Error(res.message)
  return res.data
}
