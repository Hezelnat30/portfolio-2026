import type { SocialPlatform } from '@/features/about/constants'
import {
  IconBrandGithub,
  IconBrandGmail,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandWhatsapp,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

const ICON_CLASS = 'size-6 md:size-7 xl:size-6'

export const SOCIAL_ICONS = {
  whatsapp: <IconBrandWhatsapp className={ICON_CLASS} aria-hidden />,
  gmail: <IconBrandGmail className={ICON_CLASS} aria-hidden />,
  github: <IconBrandGithub className={ICON_CLASS} aria-hidden />,
  instagram: <IconBrandInstagram className={ICON_CLASS} aria-hidden />,
  linkedin: <IconBrandLinkedin className={ICON_CLASS} aria-hidden />,
} as const satisfies Record<SocialPlatform, ReactNode>
