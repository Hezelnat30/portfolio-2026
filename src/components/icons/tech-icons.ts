import {
  IconApi,
  IconBrandGolang,
  IconBrandGraphql,
  IconBrandLaravel,
  IconBrandNextjs,
  IconBrandPhp,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandTypescript,
  IconBrandVite,
  IconComponents,
  IconDatabase,
  IconStack2,
} from '@tabler/icons-react'
import type { Icon } from '@tabler/icons-react'

// Data (and later the API) stores only the key; components resolve it here.
export const TECH_ICONS = {
  nextjs: IconBrandNextjs,
  react: IconBrandReact,
  typescript: IconBrandTypescript,
  tailwind: IconBrandTailwind,
  shadcn: IconComponents, // no shadcn brand icon in Tabler
  vite: IconBrandVite,
  go: IconBrandGolang,
  laravel: IconBrandLaravel,
  php: IconBrandPhp,
  postgres: IconDatabase, // no PostgreSQL brand icon in Tabler
  graphql: IconBrandGraphql,
  rest: IconApi,
  state: IconStack2,
} as const satisfies Record<string, Icon>

export type TechIconKey = keyof typeof TECH_ICONS
