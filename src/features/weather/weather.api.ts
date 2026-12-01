import { OPEN_METEO_URL } from '@/constants/endpoints'
import { createServerFn } from '@tanstack/react-start'
import { LOCATION } from './constant'

export type WeatherResult = {
  city: string
  current: { condition: string; temperature: number } | null
}

type OpenMeteoCurrent = {
  current: { temperature_2m: number; weather_code: number }
}

function isOpenMeteoCurrent(data: unknown): data is OpenMeteoCurrent {
  if (typeof data !== 'object' || data === null || !('current' in data)) {
    return false
  }
  const { current } = data
  return (
    typeof current === 'object' &&
    current !== null &&
    'temperature_2m' in current &&
    typeof current.temperature_2m === 'number' &&
    'weather_code' in current &&
    typeof current.weather_code === 'number'
  )
}

function toCondition(code: number): string {
  if (code === 0) return 'Clear'
  if (code <= 2) return 'Partly cloudy'
  if (code === 3) return 'Cloudy'
  if (code <= 48) return 'Foggy'
  if (code <= 57) return 'Drizzle'
  if (code <= 67 || (code >= 80 && code <= 82)) return 'Rainy'
  if (code <= 86) return 'Snowy'
  return 'Thunderstorm'
}

export const getWeather = createServerFn({ method: 'GET' }).handler(
  async (): Promise<WeatherResult> => {
    const fallback: WeatherResult = { city: LOCATION.city, current: null }

    const params = new URLSearchParams({
      latitude: String(LOCATION.latitude),
      longitude: String(LOCATION.longitude),
      current: 'temperature_2m,weather_code',
      timezone: LOCATION.timeZone,
    })

    try {
      const res = await fetch(`${OPEN_METEO_URL}?${params}`, {
        signal: AbortSignal.timeout(3_000),
      })
      if (!res.ok) return fallback

      const data: unknown = await res.json()
      if (!isOpenMeteoCurrent(data)) return fallback

      return {
        city: LOCATION.city,
        current: {
          condition: toCondition(data.current.weather_code),
          temperature: Math.round(data.current.temperature_2m),
        },
      }
    } catch {
      return fallback
    }
  },
)
