import { TECH_ICONS } from '@/components/icons/tech-icons'
import type { Project } from '@/features/home/types'
import cn from '@/lib/cn'
import { useEffect, useState } from 'react'

const FLAP_LENGTH = 10
const NUMBER_LENGTH = 2
const YEAR_LENGTH = 4
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const FLAP_TICK_MS = 45

const FLAP_OFFSET = { number: 0, destination: 2, type: 6, year: 10 } as const
const SETTLED = Math.max(
  FLAP_OFFSET.type + FLAP_LENGTH,
  FLAP_OFFSET.year + YEAR_LENGTH,
)

const LAYER_LABEL = {
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Data',
} as const

const BOARD_GRID =
  'grid grid-cols-[auto_1fr] gap-x-3 lg:grid-cols-[auto_1fr_auto_auto] lg:gap-x-6'
const ROW =
  'col-span-full grid grid-cols-subgrid items-center gap-y-1.5 border-l-6 px-2.5 sm:px-3'
const BOARD_THEME = {
  board: 'bg-wine',
  label: 'text-blush',
  active: 'border-amber bg-ink/20',
  idle: 'border-transparent hover:bg-ink/10',
  focus: 'focus-visible:outline-amber',
} as const

const pad = (value: number) => String(value).padStart(NUMBER_LENGTH, '0')

// "WEB APP · EDUCATION" -> "EDUCATION". Swap for a dedicated field if the
// category format ever changes.
function toFlightType(category: string) {
  return category.split('·').at(-1)?.trim() ?? category
}

function toCells(text: string, length: number, step: number, offset: number) {
  const chars = text.toUpperCase()
  return Array.from({ length }, (_, j) =>
    step >= j + offset
      ? (chars[j] ?? '')
      : GLYPHS[(j * 7 + step * 13) % GLYPHS.length],
  )
}

type FlapTilesProps = {
  cells: ReadonlyArray<string>
  className?: string
}

function FlapTiles({ cells, className }: FlapTilesProps) {
  return (
    <span aria-hidden="true" className={cn('flex gap-0.75', className)}>
      {cells.map((char, i) => (
        <span
          key={i}
          className="relative grid h-7.5 w-5.5 place-items-center rounded-sm border-2 border-ink bg-blush-soft font-mono text-md font-bold after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-ink/25 sm:h-9 sm:w-6.5 sm:text-xl"
        >
          {char}
        </span>
      ))}
    </span>
  )
}

type ProjectDetailProps = {
  project: Project
  id: string
}

function ProjectDetail({ project, id }: ProjectDetailProps) {
  return (
    <article
      id={id}
      aria-labelledby={`project-${project.id}`}
      className="flex flex-col gap-3.5 rounded-2xl border-2 border-ink bg-blush-soft p-4 shadow-hard sm:rounded-3xl sm:p-8 sm:shadow-hard-md lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-9"
    >
      <div className="aspect-video self-start overflow-hidden rounded-xl border-2 border-ink sm:rounded-2xl sm:shadow-hard">
        <img
          src={project.image.url}
          alt={project.image.alt}
          loading="lazy"
          decoding="async"
          className="block size-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-3.5">
        <p className="text-xs font-semibold tracking-label uppercase sm:text-sm">
          {project.category}
        </p>
        <h3
          id={`project-${project.id}`}
          className="font-display text-xl leading-display font-black text-wine uppercase font-stretch-expanded sm:text-3xl"
        >
          {project.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed sm:line-clamp-none sm:text-base">
          {project.summary}
        </p>

        <ul className="hidden list-disc flex-col gap-1 pl-5 text-sm leading-normal sm:flex sm:text-base">
          {project.features.map((feature) => (
            <li key={feature.id}>{feature.label}</li>
          ))}
        </ul>

        <ul
          aria-label="Tech stack"
          className="mt-auto hidden flex-wrap gap-1.5 sm:flex"
        >
          {project.techStack.map((tech) => {
            const TechIcon = TECH_ICONS[tech.icon]
            return (
              <li
                key={tech.id}
                title={LAYER_LABEL[tech.layer]}
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-blush-soft py-0.75 pr-2.5 pl-0.75 text-xs font-semibold whitespace-nowrap shadow-hard-xs"
              >
                <span
                  aria-hidden="true"
                  className="grid size-5.5 place-items-center rounded-full bg-ink text-blush-soft"
                >
                  <TechIcon className="size-3.5" stroke={2} />
                </span>
                {tech.name}
              </li>
            )
          })}
        </ul>
      </div>
    </article>
  )
}

type FlapState = {
  active: number
  step: number
}

type ProjectDeparturesProps = {
  projects: ReadonlyArray<Project>
}

export default function ProjectDepartures({
  projects,
}: ProjectDeparturesProps) {
  const [{ active, step }, setFlap] = useState<FlapState>({
    active: 0,
    step: SETTLED,
  })

  useEffect(() => {
    if (step >= SETTLED) return
    const id = window.setTimeout(
      () => setFlap((state) => ({ ...state, step: state.step + 1 })),
      FLAP_TICK_MS,
    )
    return () => window.clearTimeout(id)
  }, [step])

  if (projects.length === 0) return null

  function select(index: number) {
    if (index === active) return
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    setFlap({ active: index, step: reduceMotion ? SETTLED : 0 })
  }

  const detailId = 'project-departures-detail'
  const current = projects[active]

  return (
    <section
      aria-labelledby="project-log-title"
      className="flex min-w-0 flex-col gap-5"
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <h2
          id="project-log-title"
          className="w-fit bg-linear-to-r from-sage-deep to-[#5b8a7f] bg-clip-text pb-1 font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-black text-transparent uppercase font-stretch-expanded"
        >
          Selected projects
        </h2>
        <p className="text-sm sm:text-base">
          Departures board: pick a flight to see what each project does.
        </p>
      </div>

      <div
        className={cn(
          BOARD_GRID,
          BOARD_THEME.board,
          'gap-y-1 rounded-2xl border-2 border-ink p-2.5 pt-3.5 shadow-hard sm:rounded-3xl sm:p-5 sm:shadow-hard-md',
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            ROW,
            BOARD_THEME.label,
            'border-transparent border-b-2 border-b-ink pb-2 font-mono text-2xs font-bold tracking-label sm:text-xs',
          )}
        >
          <span>NO.</span>
          <span>DESTINATION</span>
          <span className="max-lg:hidden">TYPE</span>
          <span className="max-lg:hidden">YEAR</span>
        </div>

        <ol className="col-span-full grid grid-cols-subgrid gap-y-1">
          {projects.map((project, index) => {
            const isActive = index === active
            const rowStep = isActive ? step : SETTLED
            const type = toFlightType(project.category)
            const year = String(project.year)

            return (
              <li
                key={project.id}
                className="col-span-full grid grid-cols-subgrid"
              >
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls={detailId}
                  onClick={() => select(index)}
                  className={cn(
                    ROW,
                    BOARD_THEME.focus,
                    'cursor-pointer rounded-xl py-2 text-left transition-colors focus-visible:outline-3 focus-visible:-outline-offset-3',
                    isActive ? BOARD_THEME.active : BOARD_THEME.idle,
                  )}
                >
                  <span className="sr-only">
                    {`${pad(index + 1)}: ${project.title}, ${type}, ${year}`}
                  </span>
                  <FlapTiles
                    cells={toCells(
                      pad(index + 1),
                      NUMBER_LENGTH,
                      rowStep,
                      FLAP_OFFSET.number,
                    )}
                  />
                  <FlapTiles
                    cells={toCells(
                      project.tabLabel,
                      FLAP_LENGTH,
                      rowStep,
                      FLAP_OFFSET.destination,
                    )}
                  />
                  <FlapTiles
                    cells={toCells(
                      type,
                      FLAP_LENGTH,
                      rowStep,
                      FLAP_OFFSET.type,
                    )}
                    className="text-wine max-lg:hidden"
                  />
                  <FlapTiles
                    cells={toCells(
                      year,
                      YEAR_LENGTH,
                      rowStep,
                      FLAP_OFFSET.year,
                    )}
                    className="max-lg:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className="col-start-2 font-mono text-2xs font-bold tracking-label text-blush-soft uppercase lg:hidden"
                  >
                    {type} · {year}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <ProjectDetail project={current} id={detailId} />
    </section>
  )
}
