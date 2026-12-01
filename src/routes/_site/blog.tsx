import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_site/blog')({
  component: BlogPage,
})

function BlogPage() {
  return (
    <section
      aria-labelledby="blog-title"
      className="rounded-4xl border-2 border-ink bg-cream px-6 py-10 sm:px-10 xl:px-16 xl:py-14"
    >
      <h1
        id="blog-title"
        className="font-display text-[clamp(2.25rem,3.6vw,4rem)] leading-[0.9] font-black text-sage uppercase font-stretch-expanded"
      >
        Blog
      </h1>
      <p className="mt-6 max-w-md text-sm leading-snug tracking-[0.15em]">
        Placeholder — blog posts go here.
      </p>
    </section>
  )
}
