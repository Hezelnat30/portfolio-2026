export const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'size-6',
} as const

export const SOCIAL_PLATFORMS = [
  'whatsapp',
  'gmail',
  'github',
  'instagram',
  'linkedin',
] as const

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number]

export type SocialLink = {
  id: string
  platform: SocialPlatform
  label: string
  href: string
}

export function isSocialPlatform(value: string): value is SocialPlatform {
  return (SOCIAL_PLATFORMS as ReadonlyArray<string>).includes(value)
}
