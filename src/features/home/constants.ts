import type { Job } from './types'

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
