import cn from '@/lib/cn'
import type { IconProps } from '@tabler/icons-react'
import {
  IconArrowRight,
  IconBallBasketball,
  IconDeviceGamepad2,
  IconGuitarPick,
  IconSoup,
} from '@tabler/icons-react'
import type { ComponentType } from 'react'

const CARD_BASE =
  'rounded-3xl border-2 border-ink shadow-[6px_6px_0_var(--color-ink)]'

const HEADING =
  'font-display font-black uppercase leading-none font-stretch-expanded'

const EYEBROW = 'text-[0.6875rem] font-bold tracking-[0.12em] uppercase'

type WorkflowStep = { label: string; className: string }

const WORKFLOW: ReadonlyArray<WorkflowStep> = [
  { label: 'Why', className: 'border-white/40 text-white/80' },
  { label: 'How', className: 'border-white/40 text-white/80' },
  { label: 'Code', className: 'border-white/60 bg-white/15 text-white' },
]

type Principle = { title: string; description: string }

const PRINCIPLES: ReadonlyArray<Principle> = [
  {
    title: 'Product first',
    description:
      'I learn the business context, the why and the how, before I touch the code. If an API makes the frontend harder than it should be, I speak up and help shape it.',
  },
  {
    title: 'Built on best practices',
    description:
      'Then the technical side: proven patterns and standards, not shortcuts.',
  },
  {
    title: 'Easy to maintain',
    description:
      'Strict types, less state, and code the next person can read without asking me.',
  },
]

type Activity = { period: string; title: string; description: string }

const ACTIVITIES: ReadonlyArray<Activity> = [
  {
    period: '2022 – 2024',
    title: 'Music lead',
    description: 'Led the church worship team and trained new players.',
  },
  {
    period: '2023',
    title: 'Esports caster',
    description: 'Called matches at the SCU Fair tournament.',
  },
]

type Hobby = { label: string; icon: ComponentType<IconProps> }

const HOBBIES: ReadonlyArray<Hobby> = [
  { label: 'Electric guitar', icon: IconGuitarPick },
  { label: 'Basketball', icon: IconBallBasketball },
  { label: 'Cooking', icon: IconSoup },
  { label: 'Games', icon: IconDeviceGamepad2 },
]

type Language = { code: string; name: string; level: string; tone: string }

const LANGUAGES: ReadonlyArray<Language> = [
  { code: 'ID', name: 'Indonesian', level: 'Native', tone: 'text-sage-deep' },
  { code: 'EN', name: 'English', level: 'Conversational', tone: 'text-wine' },
  { code: 'JA', name: 'Japanese', level: 'Learning', tone: 'text-wine' },
  { code: 'ZH', name: 'Mandarin', level: 'Learning', tone: 'text-sage-deep' },
]

const COURSES = ['BuildWithAngga', 'Fast Campus'] as const

function HowIWorkCard() {
  return (
    <section
      aria-labelledby="how-i-work-title"
      className={cn(
        CARD_BASE,
        'flex flex-col gap-5 bg-sage-deep p-6 text-white sm:p-7 lg:col-span-12',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3.5">
        <h2
          id="how-i-work-title"
          className={cn(HEADING, 'text-2xl text-peach sm:text-3xl')}
        >
          How I work
        </h2>

        <ol
          aria-label="My workflow"
          className="hidden flex-wrap items-center gap-2 md:flex"
        >
          {WORKFLOW.map((step, index) => {
            const isLast = index === WORKFLOW.length - 1

            return (
              <li key={step.label} className="flex items-center gap-2">
                <span
                  className={cn(
                    EYEBROW,
                    'rounded-full border-2 px-3.5 py-1.5 text-[0.75rem]',
                    step.className,
                  )}
                >
                  {step.label}
                </span>
                {!isLast && (
                  <IconArrowRight
                    aria-hidden
                    stroke={2.5}
                    className="size-4 shrink-0 text-white/60"
                  />
                )}
              </li>
            )
          })}
        </ol>
      </div>

      <ol className="grid gap-4.5 md:grid-cols-3 md:gap-8">
        {PRINCIPLES.map((principle, index) => (
          <li
            key={principle.title}
            className="flex items-start gap-4.5 border-t-2 border-white/35 pt-4.5 md:flex-col md:gap-3.5"
          >
            <span
              aria-hidden="true"
              className={cn(
                HEADING,
                'text-5xl leading-[0.75] text-peach tabular-nums sm:text-[3.5rem]',
              )}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-lg leading-none font-bold">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed">{principle.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function OffKeyboardCard() {
  return (
    <section
      aria-labelledby="off-keyboard-title"
      className={cn(
        CARD_BASE,
        'flex flex-col justify-between gap-4 bg-rose p-6 sm:p-6.5 lg:col-span-5',
      )}
    >
      <h2
        id="off-keyboard-title"
        className={cn(HEADING, 'text-2xl text-wine sm:text-3xl')}
      >
        Off the keyboard
      </h2>

      <ul className="grid gap-3 sm:grid-cols-2">
        {ACTIVITIES.map((activity) => (
          <li
            key={activity.title}
            className="flex flex-col gap-1 rounded-2xl border-2 border-ink bg-cream px-4 py-3.5"
          >
            <p className={cn(EYEBROW, 'text-wine')}>{activity.period}</p>
            <h3 className="text-[0.9375rem] font-bold">{activity.title}</h3>
            <p className="text-[0.8125rem] leading-snug">
              {activity.description}
            </p>
          </li>
        ))}
      </ul>

      <ul aria-label="Hobbies" className="flex flex-wrap gap-2">
        {HOBBIES.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex items-center gap-2 rounded-full bg-wine px-3.5 py-2 text-[0.8125rem] font-semibold text-white"
          >
            <Icon className="size-4.5" stroke={2} aria-hidden />
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}

function CertifiedCard() {
  return (
    <section
      aria-labelledby="certified-title"
      className={cn(
        CARD_BASE,
        'flex flex-col overflow-hidden bg-cream lg:col-span-7',
      )}
    >
      <h2
        id="certified-title"
        className={cn(
          HEADING,
          'border-b-2 border-ink bg-peach px-6 py-4 text-xl sm:px-6.5 sm:text-2xl',
        )}
      >
        Certified &amp; fluent
      </h2>

      <div className="grid flex-1 sm:grid-cols-2">
        <div className="flex flex-col gap-3.5 border-b-2 border-ink px-5 py-5 sm:border-r-2 sm:border-b-0 sm:px-6.5">
          <div className="flex flex-col gap-0.5">
            <h3 className={cn(EYEBROW, 'text-sage-deep')}>Certification</h3>
            <p className="text-[1.0625rem] font-bold">Frontend Web Developer</p>
            <p className="text-[0.8125rem]">MSIB × Gamelab Indonesia</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className={cn(EYEBROW, 'text-sage-deep')}>Courses</h3>
            <ul className="flex flex-wrap gap-1.5">
              {COURSES.map((course) => (
                <li
                  key={course}
                  className="rounded-full border-[1.5px] border-ink px-3 py-1 text-[0.8125rem]"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul aria-label="Languages" className="grid auto-rows-fr grid-cols-2">
          {LANGUAGES.map((language) => (
            <li
              key={language.code}
              className="flex flex-col justify-center gap-1.5 border-ink px-4 py-4 odd:border-r-2 nth-[-n+2]:border-b-2 sm:px-5"
            >
              <span
                aria-hidden="true"
                className={cn(HEADING, 'text-[2.125rem]', language.tone)}
              >
                {language.code}
              </span>
              <p className="flex flex-col text-[0.8125rem]">
                <strong className="text-[0.9375rem]">{language.name}</strong>
                {language.level}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function AboutHighlights() {
  return (
    <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-8">
      <HowIWorkCard />
      <OffKeyboardCard />
      <CertifiedCard />
    </div>
  )
}
