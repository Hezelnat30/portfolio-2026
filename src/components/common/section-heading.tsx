import cn from '@/lib/cn'
import type { ReactNode } from 'react'

type SectionHeadingProps = {
  id: string
  title: ReactNode
  description?: ReactNode
  as?: 'h1' | 'h2'
  className?: string
}

export default function SectionHeading({
  id,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <hgroup className={cn('flex flex-col gap-1', className)}>
      <h2
        id={id}
        className="w-fit bg-linear-to-r from-sage-deep to-[#5b8a7f] bg-clip-text pb-1 font-display text-3xl md:text-4xl leading-none font-black text-transparent uppercase font-stretch-expanded"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-sm sm:text-base">{description}</p>
      ) : null}
    </hgroup>
  )
}
