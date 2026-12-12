import { Link } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

export default function BlogError({ error }: ErrorComponentProps) {
  return (
    <section
      role="alert"
      className="flex flex-col items-start gap-4 rounded-3xl border-2 border-ink bg-blush-soft p-6 shadow-[4px_4px_0_var(--color-ink)] sm:p-8"
    >
      <p className="font-mono text-xs tracking-[0.2em] text-wine uppercase">
        Turbulence
      </p>
      <h1 className="font-display text-3xl font-black text-sage-deep uppercase font-stretch-expanded">
        {error instanceof Error ? error.message : 'Something went wrong'}
      </h1>
      <Link
        to="/blog"
        className="inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-peach px-5 font-semibold transition-colors hover:bg-amber focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine"
      >
        ← Back to the blog
      </Link>
    </section>
  )
}
