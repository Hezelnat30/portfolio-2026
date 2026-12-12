import Hanko from '@/components/common/hanko'
import AboutHighlights from '@/features/about/components/about-highlights'
import HoverPhotoCard from '@/features/about/components/hover-photo-card'
import SkillsMarquee from '@/features/about/components/skills-marque'
import { SOCIAL_ICONS } from '@/features/about/components/social-icons'
import type { SocialLink } from '@/features/about/constants'
import { LOCATION } from '@/features/weather/constant'
import isExternal from '@/lib/is-external'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_site/about')({
  component: AboutPage,
})

const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'size-6',
} as const

const SOCIAL_LINKS: ReadonlyArray<SocialLink> = [
  {
    id: 'whatsapp',
    platform: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/6287784701457',
  },
  {
    id: 'gmail',
    platform: 'gmail',
    label: 'Email',
    href: 'mailto:justinehezekiel@gmail.com',
  },
  {
    id: 'github',
    platform: 'github',
    label: 'GitHub',
    href: 'https://github.com/Hezelnat30',
  },
  {
    id: 'instagram',
    platform: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/justinehezelnat',
  },
  {
    id: 'linkedin',
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/justinehezekiel',
  },
]

function IntroCard() {
  return (
    <section
      aria-labelledby="about-title"
      className="flex flex-col gap-5 rounded-3xl border-2 border-ink bg-[#FFE9E9] px-5 pt-5 pb-6 sm:px-8 sm:pb-8"
    >
      <div className="flex items-baseline justify-between font-clock text-xl font-black text-sage-deep uppercase font-stretch-expanded">
        <p>Justine portfolio</p>
        <p>2026</p>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-9 xl:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <HoverPhotoCard
            src="/images/about-photo.webp"
            revealSrc="/images/about-photo-default.webp"
            alt="Justine adjusting his glasses"
            className="aspect-9/10"
          />
          <a
            href="/cv-justine.pdf"
            download
            className="flex items-center justify-between gap-3 rounded-full border-2 border-ink bg-peach px-5.5 py-3 text-base font-semibold transition-all hover:bg-amber focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine"
          >
            Download CV
            <svg {...ICON_PROPS} className="size-5">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
          </a>
        </div>

        <div className="flex flex-col gap-5">
          <h1
            id="about-title"
            className="font-display text-4xl md:text-5xl xl:text-6xl leading-[0.9] font-black text-sage-deep uppercase font-stretch-expanded"
          >
            Hello!
          </h1>

          <p className="text-justify text-sm leading-relaxed tracking-wide hyphens-auto sm:text-base">
            I’m a Frontend Engineer with{' '}
            <strong className="text-wine">3+ years of experience</strong>{' '}
            building web applications using{' '}
            <strong>React, Next.js, and TypeScript</strong>. I currently work in
            the <strong>multi-finance industry</strong>, where I focus on
            developing modern web applications, building scalable frontend
            architectures, and delivering reliable user experiences. Beyond my
            professional work, I also take on{' '}
            <strong>freelance projects</strong> and continuously explore new
            technologies, software architecture, and better ways to build
            software.
          </p>

          <p className="text-justify text-sm leading-relaxed tracking-wide hyphens-auto sm:text-base">
            As a Software Engineer, <strong>AI is a valuable partner</strong> in
            my development workflow, helping me explore ideas, solve problems,
            and work more efficiently. However,{' '}
            <strong className="text-wine">
              strong engineering fundamentals
            </strong>{' '}
            remain essential to making the most of these tools. Understanding
            the code, <strong>evaluating AI-generated solutions</strong>, and
            making informed technical decisions allow me to build software that
            is reliable, maintainable, and built with purpose.
          </p>
        </div>
      </div>
    </section>
  )
}

function EducationCard() {
  return (
    <section
      aria-labelledby="education-title"
      className="flex flex-col gap-3.5 rounded-[1.75rem] border-2 border-ink bg-cream p-6 sm:p-7"
    >
      <h2
        id="education-title"
        className="font-display text-xl font-black text-sage-deep uppercase font-stretch-expanded"
      >
        Education
      </h2>
      <div className="flex flex-col gap-1.5 text-sage-deep">
        <p className="text-xs tracking-[0.12em]">
          <time dateTime="2021-09">Sep 2021</time> –{' '}
          <time dateTime="2024-08">Aug 2024</time>
        </p>
        <p className="text-base font-bold tracking-wide">
          Soegijapranata Catholic University
        </p>
        <p className="text-sm tracking-wide">B.Sc. in Information Systems</p>
      </div>
      <p className="mt-1 self-start rounded-full bg-sage-deep px-4 py-1.5 text-sm text-white">
        <strong className="mr-2">GPA</strong>3.86
      </p>
    </section>
  )
}

type MeetUpCardProps = {
  links: ReadonlyArray<SocialLink>
}

function MeetUpCard({ links }: MeetUpCardProps) {
  return (
    <section
      aria-labelledby="meetup-title"
      className="relative flex flex-col justify-between gap-5 rounded-[1.75rem] border-2 border-ink bg-peach p-6 sm:p-7"
    >
      <Hanko className="absolute top-5 right-5 size-12 text-lg [writing-mode:vertical-rl] sm:top-6 sm:right-6">
        連絡
      </Hanko>

      <div className="pr-16">
        <h2
          id="meetup-title"
          className="font-display text-2xl font-black text-maroon uppercase font-stretch-expanded"
        >
          Meet up?
        </h2>
        <p className="mt-1.5 text-sm text-maroon">Let’s work together</p>
      </div>

      {/* Only on xl, where the card stretches to fill the grid row. */}
      <p className="hidden items-baseline gap-2 leading-none text-maroon xl:flex">
        <span className="font-mono text-2xs font-bold tracking-[0.2em] text-wine">
          BASED IN
        </span>
        <span className="font-display text-sm font-black uppercase font-stretch-expanded">
          {LOCATION.city}
        </span>
        <span className="font-mono text-2xs font-bold tracking-[0.12em]">
          · GMT+7
        </span>
      </p>

      {links.length > 0 && (
        <ul className="flex gap-2.5 md:gap-3 xl:gap-2.5">
          {links.map((link) => (
            <li
              key={link.id}
              className="min-w-0 max-w-14 flex-1 md:max-w-none xl:max-w-14"
            >
              <a
                href={link.href}
                aria-label={link.label}
                target={isExternal(link.href) ? '_blank' : undefined}
                rel={isExternal(link.href) ? 'noreferrer' : undefined}
                className="grid aspect-square w-full place-items-center rounded-2xl border-2 border-ink bg-cream text-wine transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine motion-reduce:transition-none"
              >
                {SOCIAL_ICONS[link.platform]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function AboutPage() {
  return (
    <div className="grid gap-4 sm:gap-6 lg:gap-8 xl:grid-cols-12">
      <div className="xl:col-span-9">
        <IntroCard />
      </div>
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8 xl:col-span-3 xl:grid-cols-1 xl:grid-rows-[auto_1fr]">
        <EducationCard />
        <MeetUpCard links={SOCIAL_LINKS} />
      </div>
      <div className="xl:col-span-12">
        <SkillsMarquee />
      </div>
      <div className="xl:col-span-12">
        <AboutHighlights />
      </div>
    </div>
  )
}
