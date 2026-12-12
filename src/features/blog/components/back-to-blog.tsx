import { IconArrowUp } from '@tabler/icons-react'
import { Link } from '@tanstack/react-router'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const FOCUS_RING =
  'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine'

export default function BackToBlog() {
  const anchorRef = useRef<HTMLDivElement>(null)
  const [isFloating, setIsFloating] = useState<boolean>(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const anchor = anchorRef.current
    if (!anchor) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsFloating(!entry.isIntersecting)
    })
    observer.observe(anchor)
    return () => observer.disconnect()
  }, [])

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div ref={anchorRef}>
        <Link
          to="/blog"
          className={`inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-blush-soft px-5 text-sm font-semibold shadow-[3px_3px_0_var(--color-ink)] transition-colors hover:bg-peach ${FOCUS_RING}`}
        >
          ← Back to blog
        </Link>
      </div>

      <AnimatePresence>
        {isFloating && (
          <motion.button
            key="scroll-top"
            type="button"
            aria-label="Scroll to top"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 24, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className={`fixed right-4 bottom-4 z-40 grid size-14 cursor-pointer place-items-center rounded-full border-2 border-ink bg-peach text-ink shadow-[4px_4px_0_var(--color-ink)] transition-colors hover:bg-amber sm:right-6 sm:bottom-6 ${FOCUS_RING}`}
          >
            <IconArrowUp className="size-6" aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
