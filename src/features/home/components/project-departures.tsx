import { TECH_ICONS } from '@/components/icons/tech-icons'
import type { Project } from '@/features/home/types'
import cn from '@/lib/cn'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import type { PanInfo, Transition } from 'motion/react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react'
import type { KeyboardEvent, ReactNode } from 'react'
import { useRef, useState } from 'react'

const MAX_VISIBLE = 3
const DEPTH_Y = 18
const DEPTH_SCALE = 0.06
const DEPTH_DIM = 0.12
const SWIPE_OFFSET = 100
const SWIPE_VELOCITY = 500

const MAX_TECH = 4

const SHUFFLE_DURATION = 0.6
const SHUFFLE_PEAK = 0.42
const LIFT_Y = -150
const Z_SWAP_DELAY_MS = Math.round(SHUFFLE_DURATION * SHUFFLE_PEAK * 1000)

const SPRING = { type: 'spring', stiffness: 260, damping: 30 } as const

type Direction = 1 | -1

type Shuffle = 'back' | 'front' | null

const pad = (value: number) => String(value).padStart(2, '0')

function slot(depth: number) {
  const d = Math.min(depth, MAX_VISIBLE)
  return {
    x: 0,
    y: -d * DEPTH_Y,
    scale: 1 - d * DEPTH_SCALE,
    opacity: depth >= MAX_VISIBLE ? 0 : 1,
    filter: `brightness(${1 - d * DEPTH_DIM})`,
  }
}

function cardMotion(depth: number, shuffle: Shuffle) {
  const target = slot(depth)
  if (!shuffle) {
    return { animate: target, transition: SPRING satisfies Transition }
  }
  return {
    animate: {
      ...target,
      y: [null, LIFT_Y, target.y],
      scale: [null, 1, target.scale],
    },
    transition: {
      duration: SHUFFLE_DURATION,
      ease: 'easeInOut',
      times: [0, SHUFFLE_PEAK, 1],
    } satisfies Transition,
  }
}

type DeckCardProps = {
  project: Project
  number: number
  depth: number
  total: number
  shuffle: Shuffle
  canNext: boolean
  canPrev: boolean
  onNext: () => void
  onPrev: () => void
}

function DeckCard({
  project,
  number,
  depth,
  total,
  shuffle,
  canNext,
  canPrev,
  onNext,
  onPrev,
}: DeckCardProps) {
  const isTop = depth === 0
  const canMove = canNext || canPrev
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-240, 240], [-10, 10])
  const dragged = useRef(false)
  const { animate, transition } = cardMotion(depth, shuffle)

  function handleDragEnd(
    _: MouseEvent | TouchEvent | PointerEvent,
    { offset, velocity }: PanInfo,
  ) {
    const swipedLeft = offset.x < -SWIPE_OFFSET || velocity.x < -SWIPE_VELOCITY
    const swipedRight = offset.x > SWIPE_OFFSET || velocity.x > SWIPE_VELOCITY
    if (swipedLeft && canNext) onNext()
    else if (swipedRight && canPrev) onPrev()
  }

  function handleClick() {
    if (dragged.current) {
      dragged.current = false
      return
    }
    onNext()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      onNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onPrev()
    }
  }

  return (
    <motion.button
      type="button"
      initial={false}
      animate={animate}
      transition={transition}
      style={{
        x,
        rotate,
        originY: 0,
        zIndex: total - depth,
        transitionProperty: 'z-index',
        transitionDuration: '0s',
        transitionDelay: `${Z_SWAP_DELAY_MS}ms`,
      }}
      drag={isTop ? 'x' : false}
      dragConstraints={{
        left: canNext ? -Infinity : 0,
        right: canPrev ? Infinity : 0,
      }}
      dragElastic={0.15}
      dragSnapToOrigin
      onDragStart={() => {
        dragged.current = true
      }}
      onDragEnd={handleDragEnd}
      onClick={isTop ? handleClick : undefined}
      onKeyDown={isTop ? handleKeyDown : undefined}
      tabIndex={isTop ? 0 : -1}
      aria-hidden={!isTop}
      aria-label={
        isTop
          ? canNext
            ? `${project.title}. Show next project`
            : project.title
          : undefined
      }
      className={cn(
        'flex w-full touch-pan-y flex-col gap-3 rounded-2xl border-2 border-ink bg-wine p-2.5 text-left shadow-hard select-none [grid-area:1/1] sm:gap-4 sm:rounded-3xl sm:p-4 sm:shadow-hard-md',
        isTop
          ? 'focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-amber'
          : 'pointer-events-none',
        isTop && canMove && 'cursor-grab active:cursor-grabbing',
      )}
    >
      <span className="block aspect-video overflow-hidden rounded-xl border-2 border-ink sm:rounded-2xl">
        <img
          src={project.image.url}
          alt={isTop ? project.image.alt : ''}
          draggable={false}
          loading={depth < MAX_VISIBLE ? 'eager' : 'lazy'}
          decoding="async"
          className="block size-full object-cover"
        />
      </span>
      <span className="flex items-center justify-between gap-3 px-1 pb-0.5 text-blush-soft">
        <span className="truncate font-display text-base font-black uppercase font-stretch-expanded sm:text-xl">
          {project.title}
        </span>
        <span className="shrink-0 font-mono text-xs font-bold sm:text-sm">
          {pad(number)}
        </span>
      </span>
    </motion.button>
  )
}

type TechStackListProps = {
  techStack: Project['techStack']
}

function TechStackList({ techStack }: TechStackListProps) {
  const shown = techStack.slice(0, MAX_TECH)
  const hidden = techStack.slice(MAX_TECH)
  const narrowExtra = shown.length === MAX_TECH ? 1 : 0
  const hiddenNames = hidden.map((tech) => tech.name).join(', ')
  const narrowNames = techStack
    .slice(MAX_TECH - narrowExtra)
    .map((tech) => tech.name)
    .join(', ')

  return (
    <ul aria-label="Tech stack" className="hidden flex-nowrap gap-1.5 sm:flex">
      {shown.map((tech, index) => {
        const TechIcon = TECH_ICONS[tech.icon]
        return (
          <li
            key={tech.id}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-blush-soft py-0.75 pr-2.5 pl-0.75 text-xs font-semibold whitespace-nowrap shadow-hard-xs',
              index === MAX_TECH - 1 && 'lg:max-xl:sr-only',
            )}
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

      {hidden.length + narrowExtra > 0 && (
        <li
          aria-hidden={hidden.length === 0}
          title={narrowNames}
          className={cn(
            'inline-flex items-center rounded-lg border-2 border-dashed border-ink/60 px-2 py-0.75 font-mono text-xs font-bold whitespace-nowrap',
            hidden.length === 0 && 'hidden lg:max-xl:inline-flex',
          )}
        >
          <span aria-hidden="true" className="lg:max-xl:hidden">
            +{hidden.length}
          </span>
          <span aria-hidden="true" className="hidden lg:max-xl:inline">
            +{hidden.length + narrowExtra}
          </span>
          {hidden.length > 0 && (
            <span className="sr-only">{`and ${hiddenNames}`}</span>
          )}
        </li>
      )}
    </ul>
  )
}

type ProjectInfoProps = {
  project: Project
}

function ProjectInfo({ project }: ProjectInfoProps) {
  return (
    <motion.article
      aria-labelledby={`project-${project.id}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-3.5"
    >
      <p className="text-xs font-semibold tracking-label uppercase sm:text-sm">
        {project.category} · {project.year}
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
      <TechStackList techStack={project.techStack} />
    </motion.article>
  )
}

type NavButtonProps = {
  label: string
  variant: 'outline' | 'solid'
  disabled: boolean
  onClick: () => void
  children: ReactNode
}

function NavButton({
  label,
  variant,
  disabled,
  onClick,
  children,
}: NavButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink shadow-hard-xs transition-[translate,opacity] not-disabled:hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber not-disabled:active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none',
        variant === 'solid'
          ? 'bg-wine text-blush-soft'
          : 'bg-blush-soft text-wine',
      )}
    >
      {children}
    </button>
  )
}

type DeckControlsProps = {
  active: number
  total: number
  canNext: boolean
  canPrev: boolean
  onNext: () => void
  onPrev: () => void
}

function DeckControls({
  active,
  total,
  canNext,
  canPrev,
  onNext,
  onPrev,
}: DeckControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-sm font-bold text-wine tabular-nums">
        {pad(active + 1)} / {pad(total)}
      </span>
      <span
        aria-hidden="true"
        className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10"
      >
        <motion.span
          className="block h-full origin-left rounded-full bg-wine"
          initial={false}
          animate={{ scaleX: (active + 1) / total }}
          transition={SPRING}
        />
      </span>
      <div className="flex gap-2">
        <NavButton
          label="Previous project"
          variant="outline"
          disabled={!canPrev}
          onClick={onPrev}
        >
          <IconChevronLeft className="size-5" stroke={2.5} aria-hidden="true" />
        </NavButton>
        <NavButton
          label="Next project"
          variant="solid"
          disabled={!canNext}
          onClick={onNext}
        >
          <IconChevronRight
            className="size-5"
            stroke={2.5}
            aria-hidden="true"
          />
        </NavButton>
      </div>
    </div>
  )
}

type DeckState = {
  active: number
  direction: Direction
}

type ProjectDeckProps = {
  projects: ReadonlyArray<Project>
}

export default function ProjectDeck({ projects }: ProjectDeckProps) {
  const [{ active, direction }, setDeck] = useState<DeckState>({
    active: 0,
    direction: 1,
  })

  const total = projects.length
  if (total === 0) return null

  // No looping: stays put at the first / last project.
  function paginate(step: Direction) {
    setDeck((state) => {
      const target = state.active + step
      if (target < 0 || target >= total) return state
      return { active: target, direction: step }
    })
  }

  function showNext() {
    paginate(1)
  }

  function showPrev() {
    paginate(-1)
  }

  // Every project stays in the pile. Order is a rotation starting at the
  // active one, so cards you've passed sit behind instead of disappearing.
  const depthOf = (index: number) => (index - active + total) % total
  // The card that changes ends of the pile on this step (if any).
  const shuffledIndex = direction > 0 ? active - 1 : active
  const current = projects[active]
  const canPrev = active > 0
  const canNext = active < total - 1
  const canNavigate = total > 1

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="project-log-title"
        className="grid min-w-0 gap-6 [grid-template-areas:'header'_'deck'_'info'] md:gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:gap-y-8 lg:[grid-template-areas:'header_.'_'info_deck']"
      >
        <div className="flex min-w-0 flex-col gap-1.5 [grid-area:header]">
          <h2
            id="project-log-title"
            className="w-fit bg-linear-to-r from-sage-deep to-[#5b8a7f] bg-clip-text pb-1 font-display text-3xl md:text-4xl leading-none font-black text-transparent uppercase font-stretch-expanded"
          >
            Selected projects
          </h2>
          <p className="text-sm sm:text-base">
            Tap the card, swipe it, or use the arrows to browse.
          </p>
        </div>

        <p aria-live="polite" className="sr-only">
          {`Project ${active + 1} of ${total}: ${current.title}`}
        </p>

        {/* lg: starts on the same row as the info block so the front card's
            top lines up with the category line; back cards peek into the
            row gap via transform, which doesn't affect layout. */}
        <div className="mx-auto grid w-full max-w-xl pt-10 [grid-area:deck] sm:pt-12 lg:max-w-none lg:self-start lg:pt-0">
          {projects.map((project, index) => (
            <DeckCard
              key={project.id}
              project={project}
              number={index + 1}
              depth={depthOf(index)}
              total={total}
              shuffle={
                index === shuffledIndex
                  ? direction > 0
                    ? 'back'
                    : 'front'
                  : null
              }
              canNext={canNext}
              canPrev={canPrev}
              onNext={showNext}
              onPrev={showPrev}
            />
          ))}
        </div>

        <div className="flex min-w-0 flex-col gap-6 [grid-area:info] lg:self-start">
          <AnimatePresence mode="wait" initial={false}>
            <ProjectInfo key={current.id} project={current} />
          </AnimatePresence>
          {canNavigate && (
            <DeckControls
              active={active}
              total={total}
              canNext={canNext}
              canPrev={canPrev}
              onNext={showNext}
              onPrev={showPrev}
            />
          )}
        </div>
      </section>
    </MotionConfig>
  )
}
