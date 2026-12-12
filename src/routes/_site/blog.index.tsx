import SectionHeading from '@/components/common/section-heading'
import BlogError from '@/features/blog/components/blog-error'
import PostHero from '@/features/blog/components/post-hero'
import PostList from '@/features/blog/components/post-list'
import { getPostsMock } from '@/features/blog/mocks'
import { unwrap } from '@/features/blog/utils'
import { createFileRoute, Link } from '@tanstack/react-router'

const PAGE_LIMIT = 10

type BlogSearch = { page?: number }

export const Route = createFileRoute('/_site/blog/')({
  validateSearch: (search: Record<string, unknown>): BlogSearch => {
    const page = Number(search.page)
    return Number.isInteger(page) && page > 1 ? { page } : {}
  },
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: ({ deps }) => unwrap(getPostsMock(deps.page, PAGE_LIMIT)),
  errorComponent: BlogError,
  component: BlogPage,
})

const PILL_CLASS =
  'inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-blush-soft px-4.5 font-mono text-xs font-bold tracking-[0.12em] shadow-[3px_3px_0_var(--color-ink)] transition-colors hover:bg-peach focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine'

function Masthead() {
  return (
    <header className="flex items-end justify-between gap-6">
      <SectionHeading
        as="h1"
        id="blog-title"
        title="The Layover"
        description="An in-flight magazine of things I build, break and learn between deploys."
      />
    </header>
  )
}

function BlogPage() {
  const { items, meta } = Route.useLoaderData()
  const latest = items.at(0)
  const isFirstPage = meta.page === 1
  const listed = isFirstPage ? items.slice(1) : items

  return (
    <section aria-labelledby="blog-title" className="flex flex-col gap-9">
      <Masthead />

      {isFirstPage && latest ? <PostHero post={latest} /> : null}

      {listed.length > 0 && <PostList posts={listed} />}

      <nav
        aria-label="Pagination"
        className="flex flex-wrap items-center justify-between gap-3 border-t-4 border-ink pt-4.5 font-mono text-xs font-bold tracking-[0.12em]"
      >
        <span>
          PAGE {meta.page} / {meta.total_pages} · {meta.total} STORIES
        </span>
        <div className="flex gap-3">
          {!isFirstPage && (
            <Link
              to="/blog"
              search={meta.page - 1 > 1 ? { page: meta.page - 1 } : {}}
              className={PILL_CLASS}
            >
              ← NEWER
            </Link>
          )}
          {meta.page < meta.total_pages && (
            <Link
              to="/blog"
              search={{ page: meta.page + 1 }}
              className={PILL_CLASS}
            >
              OLDER STORIES →
            </Link>
          )}
        </div>
      </nav>
    </section>
  )
}
