import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type ScrollRevealProps = {
  children: ReactNode
  delay?: number
  duration?: number
  y?: number
  className?: string
  style?: CSSProperties
}

/**
 * Silky scroll-triggered fade-up reveal matching krupao-pa's FadeIn curve
 * (ease: [0.25, 0.1, 0.25, 1], duration: 0.72s, y: 30px -> 0).
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.72,
  y = 30,
  className = '',
  style,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`kdc-scroll-reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{
        ...style,
        ['--reveal-y' as string]: `${y}px`,
        ['--reveal-dur' as string]: `${duration}s`,
        ['--reveal-delay' as string]: `${delay}s`,
      }}
    >
      {children}
    </div>
  )
}
