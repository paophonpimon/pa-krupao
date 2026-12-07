import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Krung-Travel-inspired smooth dot cursor:
 * - 26px translucent circle following pointer
 * - 38px lighter circle over clickable elements
 * - 44px hollow ring while pressed
 * Automatically disabled on touch devices and inside /admin/* routes.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  useEffect(() => {
    if (isAdminRoute) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    document.documentElement.classList.add('has-custom-cursor')
    const el = dotRef.current
    if (!el) return

    let visible = false

    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true
        el.style.opacity = '1'
      }
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`

      const target = e.target as HTMLElement | null
      const clickable = target?.closest(
        'a, button, input, select, textarea, [role="button"], .cine-card, .cine-thumb, .cine-search-field',
      )
      el.classList.toggle('is-hover', Boolean(clickable))
    }

    const onDown = () => el.classList.add('is-pressed')
    const onUp = () => el.classList.remove('is-pressed')
    const onLeave = () => {
      visible = false
      el.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [isAdminRoute])

  if (isAdminRoute) return null
  return <div ref={dotRef} className="cine-cursor" aria-hidden="true" />
}
