import FlightLog from '@/features/home/components/flight-log'
import HeroBanner from '@/features/home/components/hero-banner'
import ProjectDepartures from '@/features/home/components/project-departures'
import { JOBS, PROJECTS } from '@/features/home/constants'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_site/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
      <HeroBanner />
      <FlightLog jobs={JOBS} />
      <ProjectDepartures projects={PROJECTS} />
    </div>
  )
}
