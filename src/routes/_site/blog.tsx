import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_site/blog')({
  component: BlogPage,
})

const POSTS = [
  {
    category: 'Engineering',
    title: 'Why Strong Fundamentals Still Matter in the Age of AI',
    excerpt:
      'AI can accelerate development, but understanding the code, evaluating solutions, and making sound technical decisions still matter.',
    readTime: '5 min read',
  },
  {
    category: 'Frontend',
    title: 'Building Maintainable Frontend Applications',
    excerpt:
      'Some thoughts on component architecture, code organization, and making frontend projects easier to maintain as they grow.',
    readTime: '7 min read',
  },
  {
    category: 'Learning',
    title: 'Learning Beyond the Code',
    excerpt:
      'Exploring new technologies, understanding engineering trade-offs, and continuously improving the way we build software.',
    readTime: '4 min read',
  },
] as const

function BlogPage() {
  return (
    <section aria-labelledby="blog-title" className="w-full">
      <header className="mb-8">
        <h1
          id="blog-title"
          className="font-display text-[clamp(2.25rem,3.6vw,4rem)] leading-[0.9] font-black text-sage-deep uppercase font-stretch-expanded"
        >
          Blog
        </h1>

        <p className="mt-2 text-sm leading-relaxed tracking-wide text-[#2B0A0A] sm:text-base">
          Thoughts, ideas, and lessons from things I build, explore, and learn
          along the way.
        </p>
      </header>

      <div className="rounded-4xl border-2 border-ink bg-cream px-6 py-8 sm:px-10 sm:py-10 xl:px-16 xl:py-14">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-black text-sage-deep uppercase">
            Latest writing
          </h2>
          <span className="text-xs tracking-wider text-sage-deep">
            03 ARTICLES
          </span>
        </div>

        <div className="divide-y-2 divide-ink/15">
          {POSTS.map((post, index) => (
            <article
              key={post.title}
              className="group py-6 first:pt-0 last:pb-0"
            >
              <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wider text-wine uppercase">
                <span>{post.category}</span>
                <span aria-hidden="true">/</span>
                <span>{post.readTime}</span>
              </div>

              <h3 className="max-w-2xl font-display text-xl leading-snug font-bold text-ink transition-colors group-hover:text-wine sm:text-2xl">
                {post.title}
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75 sm:text-base">
                {post.excerpt}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-wine">
                Read article
                <span aria-hidden="true">↗</span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
