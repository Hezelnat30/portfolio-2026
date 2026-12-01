import type { SocialLink } from '@/features/about/constants'
import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTiktok,
  IconPhone,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

export const SOCIAL_ICONS = {
  instagram: (
    <IconBrandInstagram className="size-6 md:size-7 xl:size-6" aria-hidden />
  ),
  tiktok: (
    <IconBrandTiktok className="size-6 md:size-7 xl:size-6" aria-hidden />
  ),
  linkedin: (
    <IconBrandLinkedin className="size-6 md:size-7 xl:size-6" aria-hidden />
  ),
  github: (
    <IconBrandGithub className="size-6 md:size-7 xl:size-6" aria-hidden />
  ),
  phone: <IconPhone className="size-6 md:size-7 xl:size-6" aria-hidden />,
} as const satisfies Record<SocialLink['platform'], ReactNode>
