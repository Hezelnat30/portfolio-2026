import BackToBlog from '@/features/blog/components/back-to-blog'
import BlogError from '@/features/blog/components/blog-error'
import { getPostMock } from '@/features/blog/mocks'
import { formatDate, unwrap } from '@/features/blog/utils'
import cn from '@/lib/cn'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_site/blog/$slug')({
  loader: ({ params }) => unwrap(getPostMock(params.slug)),
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${loaderData.title} — The Layover` : 'The Layover',
      },
    ],
  }),
  errorComponent: BlogError,
  component: PostPage,
})

const COLUMN = 'mx-auto w-full max-w-205'
const PILL = 'rounded-full border-2 border-ink bg-blush-soft px-3.5 py-1.5'

function PostPage() {
  const post = Route.useLoaderData()

  return (
    <article className="flex flex-col gap-10">
      <div className={COLUMN}>
        <BackToBlog />
      </div>

      <header className={cn(COLUMN, 'flex flex-col gap-5.5')}>
        <h1 className="font-display text-3xl leading-[0.94] font-black uppercase font-stretch-expanded md:text-6xl">
          {post.title}
        </h1>
        <p className="text-lg leading-normal text-maroon md:text-xl">
          {post.excerpt}
        </p>
        <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold">
          <span className={PILL}>By Justine</span>
          <span className={PILL}>
            <time dateTime={post.created_at}>
              {formatDate(post.created_at)}
            </time>
          </span>
        </div>
      </header>

      {post.cover_url && (
        <img
          src={post.cover_url}
          alt=""
          className={cn(
            COLUMN,
            'aspect-video rounded-3xl border-2 border-ink object-cover shadow-[6px_6px_0_var(--color-ink)]',
          )}
        />
      )}

      <div
        className={cn(COLUMN, 'article')}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  )
}
