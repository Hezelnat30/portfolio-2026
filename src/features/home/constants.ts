import type { Job, Project } from './types'

export const ORIGIN_CODE = 'UNI'

export const JOBS: ReadonlyArray<Job> = [
  {
    id: 'mkp',
    code: 'MKP',
    company: 'PT Mitra Kasih Perkasa',
    role: 'Frontend Engineer',
    startedAt: '2024-08',
    endedAt: '2025-02',
    highlights: [
      'E-Ticketing dashboard for port operations',
      'QR code ticket scanning & check-in',
      'Ticket monitoring and reporting',
    ],
  },
  {
    id: 'bsim',
    code: 'BSIM',
    company: 'PT Bank Sinarmas Tbk',
    role: 'Frontend Engineer',
    startedAt: '2025-08',
    endedAt: '2026-08',
    highlights: [
      'Lending suite: LOS, LAMOS & LMS',
      'Credit Decision Engine & leads management',
      'Shared components across lending apps',
    ],
  },
  {
    id: 'smsf',
    code: 'SMSF',
    company: 'SMS Finance',
    role: 'Frontend Engineer',
    startedAt: '2026-10',
    endedAt: null,
    highlights: [
      'Internal tools for finance ops',
      'Supplier portal',
      'MUI → typed Tailwind components',
    ],
  },
]

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: 'prj_lms',
    slug: 'lms',
    year: 2025, // TODO: fill in the real year, e.g. 2024
    tabLabel: 'LMS',
    category: 'Web app · Education',
    title: 'Essay-based LMS',
    summary:
      'A learning platform where students submit essay-style lab reports section by section, and teachers review them in place.',
    image: {
      url: '/images/projects/lms.png',
      alt: 'Essay-based LMS: student writing a lab report in the rich-text editor',
    },
    features: [
      { id: 'lms-f1', label: 'Rich-text editor per report section' },
      { id: 'lms-f2', label: 'Teacher comments on each section' },
      { id: 'lms-f3', label: 'Classes, notifications and answer review' },
    ],
    techStack: [
      { id: 'nextjs', name: 'Next.js', icon: 'nextjs', layer: 'frontend' },
      { id: 'react', name: 'React', icon: 'react', layer: 'frontend' },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        icon: 'tailwind',
        layer: 'frontend',
      },
      { id: 'shadcn', name: 'shadcn/ui', icon: 'shadcn', layer: 'frontend' },
      { id: 'go', name: 'Go', icon: 'go', layer: 'backend' },
      { id: 'postgres', name: 'PostgreSQL', icon: 'postgres', layer: 'data' },
    ],
  },
  {
    id: 'prj_playnplay',
    slug: 'playnplay',
    year: 2025, // TODO: fill in the real year, e.g. 2024
    tabLabel: "Play'nPlay",
    category: 'Web app · Booking',
    title: "Play'nPlay rental",
    summary:
      'Booking system for a PlayStation gaming lounge in Semarang. Guests can book right away; members collect PlayPoints for rewards.',
    image: {
      url: '/images/projects/playnplay.png',
      alt: "Play'nPlay landing page with booking and rewards cards",
    },
    features: [
      { id: 'pnp-f1', label: 'Guest and member booking' },
      { id: 'pnp-f2', label: 'PlayPoints and rewards' },
      { id: 'pnp-f3', label: 'Location, WhatsApp and socials in one page' },
    ],
    techStack: [
      { id: 'vite', name: 'Vite', icon: 'vite', layer: 'frontend' },
      { id: 'react', name: 'React', icon: 'react', layer: 'frontend' },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        icon: 'tailwind',
        layer: 'frontend',
      },
      { id: 'shadcn', name: 'shadcn/ui', icon: 'shadcn', layer: 'frontend' },
      { id: 'laravel', name: 'Laravel', icon: 'laravel', layer: 'backend' },
      { id: 'php', name: 'PHP', icon: 'php', layer: 'backend' },
      { id: 'postgres', name: 'PostgreSQL', icon: 'postgres', layer: 'data' },
    ],
  },
  {
    id: 'prj_prbk',
    slug: 'prbk',
    year: 2023, // TODO: fill in the real year, e.g. 2024
    tabLabel: 'PRBK',
    category: 'Web app · Community',
    title: 'PRBK attendance',
    summary:
      'Attendance system for PRBK GIA Pringgading. Members scan a QR code with their phone camera to check in; admins run everything from a dashboard.',
    image: {
      url: '/images/projects/prbk.png',
      alt: 'PRBK GIA Pringgading site hero: Building the Builders',
    },
    features: [
      { id: 'prbk-f1', label: 'QR check-in from the phone camera' },
      { id: 'prbk-f2', label: 'Church info and upcoming services' },
      {
        id: 'prbk-f3',
        label: 'Dashboard: members, ministry teams, service schedule',
      },
    ],
    techStack: [
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        icon: 'tailwind',
        layer: 'frontend',
      },
      { id: 'laravel', name: 'Laravel', icon: 'laravel', layer: 'backend' },
      { id: 'php', name: 'PHP', icon: 'php', layer: 'backend' },
      { id: 'postgres', name: 'PostgreSQL', icon: 'postgres', layer: 'data' },
    ],
  },
]
