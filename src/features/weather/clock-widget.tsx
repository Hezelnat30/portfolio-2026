import { CloudSun, Pin } from '@/components/icons'
import type { CSSProperties } from 'react'
import { formatDate, formatTime, useCurrentMinute } from './clock'
import CloudShape from './cloud-shape'
import { CLOUDS } from './constant'
import type { WeatherResult } from './weather.api'

function SkyDecoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 @container"
    >
      <div className="absolute -top-8 left-1/3 size-20 rounded-full bg-peach/60 blur-2xl" />

      {CLOUDS.map((cloud, index) => (
        <CloudShape
          key={index}
          variant={cloud.variant}
          className="absolute left-0 animate-cloud-drift motion-reduce:animate-none"
          style={
            {
              top: cloud.top,
              width: cloud.width,
              opacity: cloud.opacity,
              filter: `blur(${cloud.blur}px)`,
              animationDuration: `${cloud.duration}s`,
              animationDelay: `${cloud.delay}s`,
              transform: `translateX(${cloud.restX}cqw)`,
            } satisfies CSSProperties
          }
        />
      ))}
    </div>
  )
}

type ClockWidgetProps = { weather: WeatherResult }

const TRIM_CAP = '[text-box:trim-both_cap_alphabetic]'

export default function ClockWidget({
  weather: { city, current },
}: ClockWidgetProps) {
  const now = useCurrentMinute()
  const time = now ? formatTime(now) : null

  return (
    <aside
      aria-label={`Local time and weather in ${city}`}
      className="relative isolate flex h-44 justify-between gap-4 overflow-hidden rounded-3xl border-2 border-ink bg-sage-deep p-5 @container-size sm:p-6 xl:h-auto"
    >
      <SkyDecoration />

      <div className="flex min-w-0 flex-col justify-between gap-6 text-sm font-semibold text-white [text-shadow:0_1px_3px_rgb(20_20_20/0.45)]">
        <p className={TRIM_CAP}>{now ? formatDate(now) : '\u00A0'}</p>
        <div className="space-y-2">
          <p className="flex items-center gap-2">
            <Pin className="size-5 shrink-0" />
            {city}
          </p>
          {current ? (
            <p className="flex items-center gap-2">
              <CloudSun className="size-5 shrink-0" />
              {current.condition}, {current.temperature}°
            </p>
          ) : null}
        </div>
      </div>

      <time
        dateTime={now?.toISOString()}
        className="flex shrink-0 flex-col justify-between text-right font-clock text-[min(58cqh,34cqi)] leading-none text-peach tabular-nums"
      >
        <span className="sr-only">
          {time ? `${time.hour}:${time.minute}` : 'Loading time'}
        </span>
        <span aria-hidden="true" className={TRIM_CAP}>
          {time?.hour ?? '--'}
        </span>
        <span aria-hidden="true" className={TRIM_CAP}>
          {time?.minute ?? '--'}
        </span>
      </time>
    </aside>
  )
}
