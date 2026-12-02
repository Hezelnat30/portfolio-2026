import cn from '@/lib/cn'

type Skill = {
  label: string
  short: string
}

const SKILLS: ReadonlyArray<Skill> = [
  { label: 'Next.js', short: 'Nx' },
  { label: 'React.js', short: 'Re' },
  { label: 'TypeScript', short: 'TS' },
  { label: 'Tailwind CSS', short: 'Tw' },
  { label: 'Shadcn UI', short: 'Sh' },
  { label: 'State Management', short: 'St' },
  { label: 'REST', short: 'API' },
  { label: 'GraphQL', short: 'GQL' },
]

type MarqueeRowProps = {
  items: ReadonlyArray<Skill>
  reverse?: boolean
}

function MarqueeRow({ items, reverse = false }: MarqueeRowProps) {
  const loop = [...items, ...items]

  return (
    <div className="overflow-hidden mask-[linear-gradient(90deg,transparent,#000_8%,#000_92%)]">
      <ul
        className={cn(
          'flex w-max animate-marquee gap-3 sm:gap-6 group-hover:[animation-play-state:paused] motion-reduce:animate-none',
          reverse && '[animation-direction:reverse]',
        )}
      >
        {loop.map((skill, index) => (
          <li
            key={`${skill.label}-${index}`}
            aria-hidden={index >= items.length || undefined}
            className="flex items-center gap-2 sm:gap-2.5 rounded-xl sm:rounded-2xl border-2 border-ink bg-cream py-1.5 sm:py-2 pr-3 sm:pr-4 pl-1.5 sm:pl-2 text-xs sm:text-sm font-semibold whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="grid size-6 sm:size-7.5 min-w-6 sm:min-w-7.5 place-items-center rounded-full bg-ink px-1 text-2xs sm:text-xs font-bold text-cream text-center"
            >
              {skill.short}
            </span>
            {skill.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function SkillsMarquee() {
  return (
    <section
      aria-labelledby="skills-title"
      className="group grid items-center gap-5 overflow-hidden rounded-[1.75rem] border-2 border-ink bg-wine py-6 lg:grid-cols-[15rem_minmax(0,1fr)]"
    >
      <div className="flex items-start sm:items-baseline justify-between gap-4 px-6 lg:flex-col lg:justify-start lg:gap-2.5 lg:px-8">
        <h2
          id="skills-title"
          className="font-display text-2xl leading-[0.95] font-black text-peach uppercase font-stretch-expanded"
        >
          Modern web
          <br />
          ecosystem
        </h2>
        <p className="text-xs font-semibold hidden sm:block leading-none tracking-[0.2em] text-blush">
          Since 2024
        </p>
      </div>
      <div className="flex min-w-0 flex-col gap-6">
        <MarqueeRow items={SKILLS} />
        <MarqueeRow items={[...SKILLS].reverse()} reverse />
      </div>
    </section>
  )
}
