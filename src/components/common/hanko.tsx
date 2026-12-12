import cn from '@/lib/cn'

type HankoProps = {
  children: string
  className?: string
}

// Decorative rotated stamp in the style of a Japanese hanko.
export default function Hanko({ children, className }: HankoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid shrink-0 -rotate-6 place-items-center rounded-lg border-3 border-wine font-jp leading-none text-wine',
        className,
      )}
    >
      {children}
    </span>
  )
}
