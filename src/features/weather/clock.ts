import { useSyncExternalStore } from 'react'
import { LOCATION } from './constant'

const MINUTE_MS = 60_000

function subscribeToClock(onChange: () => void) {
  const id = window.setInterval(onChange, 1_000)
  return () => window.clearInterval(id)
}

const getMinuteSnapshot = (): number | null =>
  Math.floor(Date.now() / MINUTE_MS)
const getServerMinuteSnapshot = (): number | null => null

export function useCurrentMinute(): Date | null {
  const minute = useSyncExternalStore(
    subscribeToClock,
    getMinuteSnapshot,
    getServerMinuteSnapshot,
  )
  return minute === null ? null : new Date(minute * MINUTE_MS)
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: LOCATION.timeZone,
  weekday: 'long',
  month: 'short',
  day: 'numeric',
  year: '2-digit',
})

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: LOCATION.timeZone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function getPart(
  parts: Array<Intl.DateTimeFormatPart>,
  type: Intl.DateTimeFormatPartTypes,
) {
  return parts.find((part) => part.type === type)?.value ?? ''
}

// Expected: "Monday, Aug 7 26"
export function formatDate(date: Date) {
  const parts = dateFormatter.formatToParts(date)
  return `${getPart(parts, 'weekday')}, ${getPart(parts, 'month')} ${getPart(parts, 'day')} ${getPart(parts, 'year')}`
}

export function formatTime(date: Date) {
  const parts = timeFormatter.formatToParts(date)
  return { hour: getPart(parts, 'hour'), minute: getPart(parts, 'minute') }
}
