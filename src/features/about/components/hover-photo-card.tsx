import cn from '@/lib/cn'
import { useState } from 'react'

const GREETINGS = [
  {
    text: 'よっ!',
    className:
      'top-[16%] left-[2%] text-3xl md:text-4xl revealed:-rotate-12 revealed:delay-75',
  },
  {
    text: 'ハロー!',
    className:
      '-top-[4%] right-[2%] text-2xl md:text-3xl revealed:rotate-15 revealed:delay-150',
  },
  {
    text: 'こんにちは!',
    className:
      'top-1/2 left-1/2 -translate-x-1/2 text-3xl md:text-4xl revealed:delay-225',
  },
] as const

type HoverPhotoCardProps = {
  src: string
  revealSrc: string
  alt: string
  className?: string
}

export default function HoverPhotoCard({
  src,
  revealSrc,
  alt,
  className,
}: HoverPhotoCardProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <button
      type="button"
      data-reveal
      data-open={isOpen}
      aria-pressed={isOpen}
      aria-label="Say hello"
      onClick={() => setIsOpen((open) => !open)}
      className={cn(
        'relative block aspect-538/435 w-full cursor-pointer rounded-[1.75rem] @container focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-wine',
        className,
      )}
    >
      {/* Card background: full height by default, collapses to the bottom ~half on reveal */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-0 rounded-[1.75rem] border-2 border-ink bg-sage overflow-hidden transition-[top] duration-500 ease-spring revealed:top-[50%] motion-reduce:transition-none"
      />

      {/* Default photo: fully clipped inside the card */}
      <span className="absolute inset-0 [clip-path:inset(2px_round_calc(1.75rem-2px))] transition-opacity duration-200 revealed:opacity-0 motion-reduce:transition-none">
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 size-full object-contain object-bottom-right scale-125"
        />
      </span>

      {/* Hint label: visible only in the default state */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-5 text-center font-display text-4xl font-black whitespace-nowrap text-coral uppercase font-stretch-expanded text-shadow-[0_0.6cqi_1.2cqi_rgb(0_0_0/0.25)] transition-[opacity,scale] duration-200 revealed:scale-80 revealed:opacity-0 motion-reduce:transition-none"
      >
        Hover me!
      </span>

      {/* Reveal photo: clipped at the card's sides and rounded bottom, free to pop out the top */}
      <span
        aria-hidden="true"
        className="absolute inset-0 [clip-path:inset(-20%_2px_2px_2px_round_0_0_calc(1.75rem-2px)_calc(1.75rem-2px))]"
      >
        <img
          src={revealSrc}
          alt=""
          className="absolute bottom-[-20%] left-1/2 h-[118%] w-auto max-w-none -translate-x-1/2 translate-y-[8%] scale-95 origin-bottom opacity-0 transition-[opacity,scale,translate] duration-500 ease-spring revealed:translate-y-0 revealed:scale-100 revealed:opacity-100 motion-reduce:transition-none"
        />
      </span>

      {GREETINGS.map((greeting) => (
        <span
          key={greeting.text}
          aria-hidden="true"
          lang="ja"
          className={cn(
            'absolute scale-30 font-jp font-normal whitespace-nowrap text-coral opacity-0 transition-[opacity,scale,rotate] duration-500 ease-spring revealed:scale-100 revealed:opacity-100 motion-reduce:transition-none',
            'text-shadow-[0_2px_4px_rgb(0_0_0/0.25)]', // text shadow
            greeting.className,
          )}
        >
          {greeting.text}
        </span>
      ))}
    </button>
  )
}
