import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_site/')({
  component: HomePage,
})

function HomePage() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden rounded-4xl border-2 border-ink bg-cream px-6 pt-10 sm:px-10 xl:px-16 xl:pt-14"
    >
      <div className="grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-6">
        <div className="flex flex-col gap-6 md:col-start-1 md:row-start-1 md:self-end xl:self-stretch xl:justify-between xl:pb-16">
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.25rem,3.6vw,4rem)] leading-[0.9] font-black uppercase font-stretch-expanded"
          >
            <span className="block text-wine">Frontend</span>
            <span className="block text-sage">Software Engineer</span>
          </h1>
          <p className="max-w-xs text-sm leading-snug tracking-[0.15em]">
            Focused on modern UI/UX development with React, Next.js, and
            TypeScript.
          </p>
        </div>

        <div className="relative order-last mx-auto w-full max-w-xs self-end md:order-0 md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-sm xl:row-span-1">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -z-10 aspect-square w-full scale-150 -translate-x-1/2 rounded-full bg-rose xl:scale-175"
          />
          <img
            src="/images/hero-photo.png"
            alt="Justine with his arms crossed"
            width={408}
            height={612}
            fetchPriority="high"
            className="relative -mb-px block w-full"
          />
        </div>

        <div className="flex flex-col gap-6 md:col-start-1 md:row-start-2 md:self-start md:pb-10 xl:col-start-3 xl:row-start-1 xl:self-stretch xl:justify-between xl:pb-16">
          <p className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[0.95] font-black text-sage uppercase font-stretch-expanded">
            Building scalable performant &amp; intuitive web, web apps
          </p>
          <p className="max-w-sm text-sm leading-snug tracking-[0.15em]">
            Combining clean-code architecture, high performance, and responsive
            user experiences.
          </p>
        </div>
      </div>
    </section>
  )
}
