import type { Job, Ticket } from '@/features/home/types'
import { toTickets } from '@/features/home/utils'
import cn from '@/lib/cn'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import type { CSSProperties } from 'react'
import { useRef } from 'react'

const LANDED_TONES = ['bg-rose', 'bg-peach', 'bg-blush'] as const

const BARCODES = [
  'repeating-linear-gradient(0deg, var(--color-ink) 0 3px, transparent 3px 6px)',
  'repeating-linear-gradient(0deg, var(--color-ink) 0 2px, transparent 2px 4px, var(--color-ink) 4px 7px, transparent 7px 9px)',
  'repeating-linear-gradient(0deg, var(--color-ink) 0 4px, transparent 4px 6px)',
] as const

const STATUS_BADGE = {
  landed: { label: 'Landed', className: 'bg-ink text-cream' },
  'in-flight': { label: 'In flight', className: 'bg-sage-deep text-white' },
} as const satisfies Record<
  Ticket['status'],
  { label: string; className: string }
>

const NAV_BUTTON =
  'grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink bg-cream focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine'

type TicketCardProps = {
  ticket: Ticket
  index: number
}

function TicketCard({ ticket, index }: TicketCardProps) {
  const badge = STATUS_BADGE[ticket.status]
  const isCurrent = ticket.status === 'in-flight'
  const titleId = `ticket-${ticket.id}`

  return (
    <li className="relative flex w-72 shrink-0 snap-start flex-col gap-3 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2*1.25rem)/3)]">
      <p className="flex items-center gap-2 text-[0.6875rem] font-bold tracking-[0.12em] uppercase sm:text-xs">
        <span
          aria-hidden="true"
          className={cn(
            'size-2.5 shrink-0 rounded-full sm:size-3',
            isCurrent ? 'bg-wine' : 'bg-ink',
          )}
        />
        <time dateTime={ticket.startedAt} className="whitespace-nowrap">
          {ticket.boardedLabel}
        </time>
        <span
          aria-hidden="true"
          className="flex-1 border-t-2 border-dashed border-ink"
        />
      </p>

      <article
        aria-labelledby={titleId}
        className={cn(
          'flex flex-1 rounded-[1.25rem] border-2 border-ink shadow-[4px_4px_0_var(--color-ink)] sm:shadow-[5px_5px_0_var(--color-ink)]',
          isCurrent ? 'bg-cream' : LANDED_TONES[index % LANDED_TONES.length],
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-3.5 sm:gap-2.5 sm:p-5">
          <div className="flex items-center justify-between gap-2 text-[0.5625rem] font-bold tracking-[0.12em] uppercase sm:text-[0.6875rem]">
            <span className="min-w-0 truncate">{ticket.role}</span>
            <span
              className={cn(
                'shrink-0 rounded-full px-1.5 py-px sm:px-2',
                badge.className,
              )}
            >
              {badge.label}
            </span>
          </div>

          <h3
            id={titleId}
            className="font-display text-xl leading-none font-black uppercase font-stretch-expanded sm:text-3xl"
          >
            {ticket.from}{' '}
            <span className="text-wine">
              <span aria-hidden="true">→</span>
              <span className="sr-only">to</span> {ticket.code}
            </span>
          </h3>

          <p className="truncate text-[0.6875rem] leading-snug font-semibold sm:text-sm">
            {ticket.company}
          </p>
          <ul className="list-disc space-y-0.5 border-t-2 border-dashed border-ink/25 pt-2 pl-4 text-[0.6875rem] leading-snug sm:text-xs max-sm:min-h-[calc(2lh+0.5rem+2px)] max-sm:[&>li:nth-child(n+2)]:hidden">
            {ticket.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden="true"
          style={
            { '--barcode': BARCODES[index % BARCODES.length] } as CSSProperties
          }
          className="w-6 shrink-0 border-l-2 border-dashed border-ink bg-(image:--barcode) bg-clip-content px-1.5 py-3.5 sm:w-10 sm:px-2.5 sm:py-5"
        />
      </article>
    </li>
  )
}

type FlightLogProps = {
  jobs: ReadonlyArray<Job>
}

export default function FlightLog({ jobs }: FlightLogProps) {
  const scrollerRef = useRef<HTMLOListElement>(null)
  const tickets = toTickets(jobs)

  if (tickets.length === 0) return null

  function scrollByCard(direction: 1 | -1) {
    const scroller = scrollerRef.current
    const card = scroller?.firstElementChild
    if (!scroller || !(card instanceof HTMLElement)) return

    const gap = parseFloat(getComputedStyle(scroller).columnGap) || 0
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    scroller.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  const navVisibility = cn(
    'hidden gap-2',
    tickets.length > 2 && 'sm:flex',
    tickets.length <= 3 && 'lg:hidden',
  )

  return (
    <section
      aria-labelledby="flight-log-title"
      className="flex min-w-0 flex-col gap-5"
    >
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2
            id="flight-log-title"
            className="w-fit bg-linear-to-r from-sage-deep to-[#5b8a7f] bg-clip-text text-transparent pb-1 font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-black uppercase font-stretch-expanded"
          >
            Flight log
          </h2>
          <p className="text-sm sm:text-base">
            Every role is a ticket: where I boarded, what I shipped, and where
            I'm flying now.
          </p>
        </div>

        <div className={navVisibility}>
          <button
            type="button"
            aria-label="Previous tickets"
            onClick={() => scrollByCard(-1)}
            className={NAV_BUTTON}
          >
            <IconChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next tickets"
            onClick={() => scrollByCard(1)}
            className={NAV_BUTTON}
          >
            <IconChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <ol
        ref={scrollerRef}
        tabIndex={0}
        aria-label="Career timeline, scroll horizontally"
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pt-1 pb-4 scrollbar-thin focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine sm:mx-0 sm:gap-5 sm:scroll-px-0 sm:px-0 sm:pr-1.5"
      >
        {tickets.map((ticket, index) => (
          <TicketCard key={ticket.id} ticket={ticket} index={index} />
        ))}
      </ol>
    </section>
  )
}
