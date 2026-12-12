import { Link } from '@tanstack/react-router'
import type { PostSummary } from '../types'
import { formatDate } from '../utils'

type PostListProps = {
  posts: ReadonlyArray<PostSummary>
}

export default function PostList({ posts }: PostListProps) {
  return (
    <section aria-labelledby="issue-title" className="flex flex-col">
      <h2
        id="issue-title"
        className="mb-2 font-mono text-xs font-bold tracking-[0.16em] text-wine"
      >
        <span lang="ja" className="font-jp tracking-[0.05em]">
          目次
        </span>{' '}
        · IN THIS ISSUE
      </h2>

      <ol>
        {posts.map((post, index) => (
          <li key={post.id} className="border-t-2 border-ink">
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group flex gap-4 py-6 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine md:gap-7"
            >
              <span
                aria-hidden="true"
                className="w-12 shrink-0 font-display text-4xl leading-[0.9] font-black text-wine font-stretch-expanded md:w-19 md:text-5xl"
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="flex flex-wrap gap-x-2 font-mono text-2xs font-bold tracking-[0.12em] md:hidden">
                  <time dateTime={post.created_at}>
                    {formatDate(post.created_at)}
                  </time>
                </p>
                <h3 className="font-display text-lg leading-[1.08] font-black uppercase font-stretch-expanded transition-colors group-hover:text-wine md:text-2xl">
                  {post.title}
                </h3>
                <p className="max-w-180 text-sm leading-relaxed text-maroon md:text-base">
                  {post.excerpt}
                </p>
              </div>

              <div className="hidden w-38 shrink-0 flex-col items-end gap-1 font-mono text-xs font-bold tracking-[0.12em] md:flex">
                <time dateTime={post.created_at}>
                  {formatDate(post.created_at)}
                </time>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
