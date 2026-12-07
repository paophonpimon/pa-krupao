import { FormEvent, MouseEvent, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { navigationItems } from '../../data/navigation'
import { subscribeToDynamicPages } from '../../services/pageService'
import type { DynamicPageDocument } from '../../types/editor'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollOpacity, setScrollOpacity] = useState(1)
  const [scrollOffset, setScrollOffset] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [customPages, setCustomPages] = useState<DynamicPageDocument[]>([])
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  })
  const navRef = useRef<HTMLElement | null>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()

  useEffect(() => {
    const unsubscribe = subscribeToDynamicPages((pages) => {
      setCustomPages(pages.filter((p) => p.showInNav))
    })
    return () => unsubscribe()
  }, [])

  // Measure active NavLink so the purple pill glides smoothly across the Topbar
  useLayoutEffect(() => {
    const updatePill = () => {
      const navEl = navRef.current
      if (!navEl) return
      const activeEl = navEl.querySelector<HTMLAnchorElement>('a.active')
      if (!activeEl) {
        setPillStyle((prev) => ({ ...prev, visible: false }))
        return
      }
      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        visible: true,
      })
    }

    const frame = window.requestAnimationFrame(updatePill)
    window.addEventListener('resize', updatePill)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', updatePill)
    }
  }, [location.pathname, customPages.length])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search, location.hash])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const scrollingUp = y < lastY - 4
      lastY = y

      if (y <= 20 || scrollingUp) {
        setScrollOpacity(1)
        setScrollOffset(0)
        return
      }

      const progress = Math.min(Math.max((y - 20) / 240, 0), 1)
      setScrollOpacity(Number((1 - progress).toFixed(3)))
      setScrollOffset(Math.round(-progress * 18))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const getNavOrderIndex = (path: string) => {
    const baseIdx = navigationItems.findIndex((item) =>
      item.to === '/' ? path === '/' : path.startsWith(item.to),
    )
    if (baseIdx !== -1) return baseIdx
    const customIdx = customPages.findIndex((p) => path === `/p/${p.slug}`)
    if (customIdx !== -1) return navigationItems.length + customIdx
    return 0
  }

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, targetPath: string) => {
    setMenuOpen(false)
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      location.pathname === targetPath
    ) {
      return
    }

    const currentIdx = getNavOrderIndex(location.pathname)
    const targetIdx = getNavOrderIndex(targetPath)
    document.documentElement.dataset.navDir = targetIdx >= currentIdx ? 'forward' : 'backward'

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => unknown
    }

    if (typeof docWithTransition.startViewTransition === 'function') {
      event.preventDefault()
      docWithTransition.startViewTransition(() => {
        flushSync(() => {
          navigate(targetPath)
        })
      })
    }
  }

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = searchTerm.trim()
    navigate(value ? `/documents?q=${encodeURIComponent(value)}` : '/documents')
  }

  const effectiveOpacity = menuOpen || isHovered ? 1 : scrollOpacity
  const effectiveOffset = menuOpen || isHovered ? 0 : scrollOffset

  return (
    <div
      className="bento-header-wrap"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        opacity: effectiveOpacity,
        transform: `translateY(${effectiveOffset}px)`,
      }}
    >
      <header className="bento-header" style={{ pointerEvents: effectiveOpacity < 0.08 ? 'none' : 'auto' }}>
        <Link className="bento-brand" to="/" aria-label="PA KRUPAO หน้าแรก">
          <span className="bento-brand-ring">
            <img
              src="/assets/images/logo-โรงเรียน.png"
              alt="ตราโรงเรียนคิชฌกูฏวิทยา"
              className="bento-brand-logo"
            />
          </span>
          <span className="bento-brand-text">
            <strong>
              ครูพรพิมล <span className="brand-accent">พูลสวัสดิ์</span>
            </strong>
            <small>E-Portfolio • ว.PA โรงเรียนคิชฌกูฏวิทยา</small>
          </span>
        </Link>

        <nav
          ref={navRef}
          className={`bento-nav${menuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="เมนูหลัก"
        >
          <span
            className="bento-nav-glide-pill"
            aria-hidden="true"
            style={{
              opacity: pillStyle.visible ? 1 : 0,
              width: `${pillStyle.width}px`,
              transform: `translateX(${pillStyle.left}px)`,
            }}
          />
          {navigationItems.map((item) => (
            <NavLink
              end={item.to === '/'}
              key={item.to}
              to={item.to}
              onClick={(event) => handleNavClick(event, item.to)}
            >
              {item.label}
            </NavLink>
          ))}
          {customPages.map((page) => (
            <NavLink
              key={page.id}
              to={`/p/${page.slug}`}
              onClick={(event) => handleNavClick(event, `/p/${page.slug}`)}
            >
              {page.title}
            </NavLink>
          ))}
        </nav>

        <div className="bento-header-actions">
          <form className="bento-search" role="search" onSubmit={handleSearch}>
            <label className="sr-only" htmlFor="site-search">
              ค้นหาเอกสาร ว.PA
            </label>
            <input
              id="site-search"
              type="search"
              placeholder="ค้นหา ว.PA..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button type="submit" aria-label="ค้นหาเอกสาร ว.PA">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.2" y2="16.2" />
              </svg>
            </button>
          </form>

          {isAdmin ? (
            <Link className="bento-studio-btn" to="/admin/editor" title="เปิด PA Studio แก้ไขหน้าเว็บ">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
              <span>Studio</span>
            </Link>
          ) : (
            <Link className="bento-login-btn" to="/admin/login">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20a7 7 0 0 1 14 0" />
              </svg>
              <span>สำหรับครู</span>
            </Link>
          )}

          <button
            className="bento-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>
    </div>
  )
}

export default SiteHeader
