import { Link } from '@tanstack/react-router'
import type { PostSummary } from '../types'
import { formatDate, splitDate } from '../utils'
import Hanko from '@/components/common/hanko'

type PostHeroProps = {
  post: PostSummary
}

export default function PostHero({ post }: PostHeroProps) {
  const { day, month } = splitDate(post.created_at)

  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group flex flex-col overflow-hidden rounded-3xl border-2 border-ink bg-blush-soft shadow-[6px_6px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-wine motion-reduce:transition-none md:flex-row"
    >
      <div className="seigaiha flex h-35 shrink-0 flex-col justify-between border-b-2 border-ink p-5 text-blush-soft md:h-auto md:min-h-75 md:w-md md:border-r-2 md:border-b-0 md:p-7">
        <span className="self-start rounded-full border-2 border-ink bg-blush-soft px-3 py-1 font-mono text-xs font-bold tracking-[0.14em] text-ink">
          LATEST
        </span>
        <span
          aria-hidden="true"
          className="flex items-end gap-3 md:flex-col md:items-start md:gap-1.5"
        >
          <span className="font-display text-5xl leading-[0.85] font-black text-peach font-stretch-expanded md:text-8xl">
            {day}
          </span>
          <span className="font-mono text-sm font-bold tracking-[0.16em] md:text-base">
            {month}
          </span>
        </span>
      </div>

      <div className="relative flex flex-col justify-center gap-3 p-5 md:gap-4 md:p-8">
        <Hanko className="absolute top-4 right-4 size-11 text-base [writing-mode:vertical-rl] md:top-6 md:right-6 md:size-16 md:text-xl">
          記録
        </Hanko>

        <p className="pr-14 font-mono text-xs font-bold tracking-[0.14em] text-wine uppercase md:pr-20">
          <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
          {' · '}
          {post.reading_time} min read
        </p>
        <h2 className="pr-14 md:pr-20 font-display text-2xl leading-[0.98] font-black uppercase font-stretch-expanded transition-colors group-hover:text-wine md:text-5xl">
          {post.title}
        </h2>
        <p className="text-base leading-relaxed text-maroon md:text-lg">
          {post.excerpt}
        </p>
      </div>
    </Link>
  )
}
