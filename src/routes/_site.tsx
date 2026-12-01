import ClockWidget from '@/features/weather/clock-widget'
import { getWeather } from '@/features/weather/weather.api'
import cn from '@/lib/cn'
import {
  createFileRoute,
  Link,
  Outlet,
  useLoaderData,
} from '@tanstack/react-router'

export const Route = createFileRoute('/_site')({
  loader: () => getWeather(),
  staleTime: 10 * 60_000,
  component: SiteLayout,
})

type NavItem = {
  label: string
  to: '/' | '/about' | '/blog'
  image: { src: string; width: number; height: number }
  nudgeClassName?: string
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    to: '/',
    image: { src: '/images/characters/home.png', width: 190, height: 253 },
    nudgeClassName: '-translate-x-[6%]',
  },
  {
    label: 'About',
    to: '/about',
    image: { src: '/images/characters/about.png', width: 219, height: 304 },
  },
  {
    label: 'Blog',
    to: '/blog',
    image: { src: '/images/characters/blog.png', width: 213, height: 261 },
  },
]

type CharacterFigureProps = {
  item: NavItem
  isActive: boolean
}

function CharacterFigure({ item, isActive }: CharacterFigureProps) {
  return (
    <>
      <span className={cn('relative flex justify-center', item.nudgeClassName)}>
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[calc(var(--char)*1.2)] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_173_71/0.6),rgb(255_173_71/0))] opacity-0 transition-opacity duration-300 motion-reduce:transition-none',
            isActive && 'opacity-100',
          )}
        />
        <img
          src={item.image.src}
          alt=""
          width={item.image.width}
          height={item.image.height}
          className={cn(
            'relative h-(--char) w-auto origin-bottom scale-75 object-contain transition-[scale,translate] duration-200 group-hover:-translate-y-1 motion-reduce:transition-none',
            isActive && 'scale-105',
          )}
        />
      </span>
      <span
        className={cn(
          'relative -mt-3.5 mb-[calc(var(--floor)-0.875rem)] rounded-xl border-2 border-ink bg-maroon px-3.5 py-1.5 font-display text-xs font-black text-coral uppercase font-stretch-expanded transition-colors md:px-4 md:text-[0.8125rem] xl:px-5.5 xl:text-[0.9375rem]',
          isActive
            ? 'border-amber bg-amber text-maroon shadow-[0_0_16px_rgb(255_173_71/0.6)]'
            : 'group-hover:bg-ink',
        )}
      >
        {item.label}
      </span>
    </>
  )
}

function CharacterNav() {
  return (
    <nav aria-label="Main">
      <ul className="flex items-end justify-between gap-1 md:justify-start md:gap-1.5 xl:gap-3">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              activeOptions={{ exact: item.to === '/' }}
              className="group relative flex flex-col items-center rounded-xl opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blush data-[status=active]:opacity-100"
            >
              {({ isActive }) => (
                <CharacterFigure item={item} isActive={isActive} />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function SiteLayout() {
  const weather = useLoaderData({ from: '/_site' })

  return (
    <div className="flex flex-col gap-4 p-4 sm:gap-6 sm:p-6 lg:gap-8 lg:p-8">
      <header className="grid gap-4 sm:gap-6 lg:gap-8 xl:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
        <div className="relative isolate flex flex-col gap-5 overflow-hidden rounded-3xl border-2 border-ink bg-wine px-5 pt-5 [--char:8rem] [--floor:1.75rem] md:flex-row md:justify-between md:gap-6 md:px-9 md:pt-6 md:[--char:10rem] md:[--floor:2.75rem] xl:gap-7 xl:px-10 xl:pt-7 xl:[--char:10.5rem] xl:[--floor:3.25rem]">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-(--floor) border-t-2 border-ink bg-maroon"
          />
          <div className="flex flex-col justify-between gap-2.5 md:pb-[calc(var(--floor)+0.875rem)]">
            <p className="text-[0.625rem] font-semibold tracking-[0.2em] text-blush uppercase md:text-[0.6875rem] xl:text-xs">
              Frontend Software Engineer
            </p>
            <p className="font-display text-[2.625rem] leading-[0.88] font-black text-blush uppercase font-stretch-expanded md:text-5xl xl:text-[3.625rem]">
              <span className="block">I’m</span>
              <span className="block">Justine</span>
            </p>
          </div>
          <CharacterNav />
        </div>
        <ClockWidget weather={weather} />
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
