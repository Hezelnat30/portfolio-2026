import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import cn from '@/lib/cn'
import type { Job, Ticket } from '@/features/home/types'
import { toTickets } from '@/features/home/utils'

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
  'grid size-11 place-items-center rounded-full border-2 border-ink bg-cream focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer'

type TicketCardProps = {
  ticket: Ticket
  index: number
}

function TicketCard({ ticket, index }: TicketCardProps) {
  const badge = STATUS_BADGE[ticket.status]
  const isCurrent = ticket.status === 'in-flight'
  const titleId = `ticket-${ticket.id}`

  return (
    <li className="flex w-[calc(100%-2.5rem)] shrink-0 snap-start flex-col gap-3 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2*1.25rem)/3)]">
      <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase">
        <span
          aria-hidden="true"
          className={cn(
            'size-3 shrink-0 rounded-full',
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
          'flex flex-1 rounded-[1.25rem] border-2 border-ink shadow-[5px_5px_0_var(--color-ink)]',
          isCurrent ? 'bg-cream' : LANDED_TONES[index % LANDED_TONES.length],
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 px-5 py-5 sm:px-5.5">
          <div className="flex items-center justify-between text-[0.6875rem] font-bold tracking-[0.12em] uppercase">
            <span>Pass · {ticket.pass}</span>
            <span className={cn('rounded-full px-2 py-px', badge.className)}>
              {badge.label}
            </span>
          </div>

          <h3
            id={titleId}
            className="font-display text-[clamp(1.75rem,6vw,2.125rem)] leading-none font-black uppercase font-stretch-expanded"
          >
            {ticket.from}{' '}
            <span className="text-wine">
              <span aria-hidden="true">→</span>
              <span className="sr-only">to</span> {ticket.code}
            </span>
          </h3>

          <p className="text-xs">
            {ticket.company} · {ticket.role} · {ticket.periodLabel}
          </p>

          <ul className="list-disc pl-4 text-[0.8125rem] leading-normal">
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
          className="w-10 shrink-0 border-l-2 border-dashed border-ink bg-(image:--barcode) bg-clip-content px-2.5 py-5"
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
        <div className="flex flex-col gap-1.5">
          <h2
            id="flight-log-title"
            className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-black text-sage-deep uppercase font-stretch-expanded"
          >
            Flight log
          </h2>
          <p className="text-sm sm:text-[0.9375rem]">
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
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto overscroll-x-contain px-4 pt-1 pb-4 scrollbar-thin focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine sm:mx-0 sm:scroll-px-0 sm:px-0 sm:pr-1.5"
      >
        {tickets.map((ticket, index) => (
          <TicketCard key={ticket.id} ticket={ticket} index={index} />
        ))}
      </ol>
    </section>
  )
}
