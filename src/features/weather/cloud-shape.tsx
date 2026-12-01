import type { ComponentProps } from 'react'
import { useId } from 'react'
import type { CloudVariant } from './constant'
import { CLOUD_SHAPES } from './constant'

export default function CloudShape({
  variant,
  className,
  ...props
}: ComponentProps<'svg'> & { variant: CloudVariant }) {
  const gradientId = `cloud-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const { viewBox, circles, base } = CLOUD_SHAPES[variant]

  return (
    <svg
      viewBox={viewBox}
      fill={`url(#${gradientId})`}
      {...props}
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {circles.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
      ))}
      <rect {...base} rx={base.height / 2} />
    </svg>
  )
}
