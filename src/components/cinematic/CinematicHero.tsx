import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { PA_ASPECTS } from '../../data/paData'
import {
  DEFAULT_PA_HERO_SLIDES,
  resetPaHeroSlides,
  savePaHeroSlides,
  subscribeToPaHeroSlides,
  type PaHeroSlideConfig,
} from '../../services/heroStyleService'
import { HeroTextCustomizerDrawer } from '../editor/HeroTextCustomizerDrawer'

const RAIL_ORDER = [0, 1, 2]

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

type CinematicHeroProps = {
  onScrollToShowcase: () => void
  onFilterChange?: (filters: { pillar: string; group: string; category: string }) => void
  forceOpenCustomizer?: boolean
  onCloseExternalCustomizer?: () => void
}

export function CinematicHero({
  onScrollToShowcase,
  onFilterChange,
  forceOpenCustomizer = false,
  onCloseExternalCustomizer,
}: CinematicHeroProps) {
  const navigate = useNavigate()
  const { isAdmin, user } = useAuth()

  const [slides, setSlides] = useState<PaHeroSlideConfig[]>(DEFAULT_PA_HERO_SLIDES)
  const [customizerOpen, setCustomizerOpen] = useState(false)

  const [activeIndex, setActiveIndex] = useState(0)
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null)
  const [wipeProgress, setWipeProgress] = useState(1)
  const [introReady, setIntroReady] = useState(false)
  const [captionVisible, setCaptionVisible] = useState(false)
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440))

  // Floating 4-field PA Quick-Jump Bar
  const [openPopover, setOpenPopover] = useState<'pillar' | 'group' | 'round' | 'type' | null>(null)
  const [selectedPillar, setSelectedPillar] = useState('ทุกองค์ประกอบ')
  const [selectedGroup, setSelectedGroup] = useState('ทุกหมวดหมู่')
  const [selectedRound, setSelectedRound] = useState('ปีงบ 2569 / 1')
  const [selectedType, setSelectedType] = useState('แฟ้มผลงานรวม')
  const searchBarRef = useRef<HTMLDivElement | null>(null)

  const slideStackRef = useRef<HTMLDivElement | null>(null)
  const bottomCloudRef = useRef<HTMLDivElement | null>(null)
  const topCloudRef = useRef<HTMLDivElement | null>(null)
  const railRef = useRef<HTMLDivElement | null>(null)
  const photoRefs = useRef<Record<number, HTMLImageElement | null>>({})
  const targetPointerRef = useRef({ x: 0, y: 0 })
  const smoothPointerRef = useRef({ x: 0, y: 0 })
  const kenBurnsStartRef = useRef(performance.now())
  const currentScaleRef = useRef(1.01)
  const outgoingStartScaleRef = useRef(1.01)
  const wipeProgressRef = useRef(1)
  const outgoingIndexRef = useRef<number | null>(null)
  const isWipingRef = useRef(false)
  const activeIndexRef = useRef(0)

  const isDrawerOpen = customizerOpen || forceOpenCustomizer

  // Subscribe to live Hero slide settings from Firestore
  useEffect(() => {
    return subscribeToPaHeroSlides((remoteSlides) => {
      setSlides(remoteSlides)
    })
  }, [])

  useEffect(() => {
    const t1 = window.setTimeout(() => setIntroReady(true), 220)
    const t2 = window.setTimeout(() => setCaptionVisible(true), 880)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target as Node)) {
        setOpenPopover(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const goToSlide = useCallback((nextIdx: number) => {
    if (isWipingRef.current || nextIdx === activeIndexRef.current) return
    isWipingRef.current = true
    const prevIdx = activeIndexRef.current
    activeIndexRef.current = nextIdx
    outgoingIndexRef.current = prevIdx
    outgoingStartScaleRef.current = currentScaleRef.current
    wipeProgressRef.current = 0

    setOutgoingIndex(prevIdx)
    setActiveIndex(nextIdx)
    setCaptionVisible(false)
    setWipeProgress(0)

    const start = performance.now()
    const duration = 1250

    const captionTimer = window.setTimeout(() => {
      setCaptionVisible(true)
    }, 640)

    const tick = (now: number) => {
      const raw = Math.min((now - start) / duration, 1)
      const eased = easeInOutCubic(raw)
      wipeProgressRef.current = eased
      setWipeProgress(eased)

      if (raw < 1) {
        requestAnimationFrame(tick)
      } else {
        isWipingRef.current = false
        outgoingIndexRef.current = null
        kenBurnsStartRef.current = performance.now()
        currentScaleRef.current = 1.01
        setOutgoingIndex(null)
      }
    }

    requestAnimationFrame(tick)
    return () => window.clearTimeout(captionTimer)
  }, [])

  // Pause auto-advance while admin is actively customizing text
  useEffect(() => {
    if (isDrawerOpen) return
    const interval = window.setInterval(() => {
      if (!isWipingRef.current) {
        goToSlide((activeIndexRef.current + 1) % slides.length)
      }
    }, 5600)
    return () => window.clearInterval(interval)
  }, [goToSlide, isDrawerOpen, slides.length])

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      targetPointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      targetPointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    let rafId = 0
    const loop = (now: number) => {
      smoothPointerRef.current.x += (targetPointerRef.current.x - smoothPointerRef.current.x) * 0.08
      smoothPointerRef.current.y += (targetPointerRef.current.y - smoothPointerRef.current.y) * 0.08
      const px = -smoothPointerRef.current.x * 0.6
      const py = -smoothPointerRef.current.y * 0.5

      const activeEl = photoRefs.current[activeIndexRef.current]
      if (isWipingRef.current) {
        const p = wipeProgressRef.current
        if (activeEl) {
          const inScale = 1.05 - 0.04 * p
          const inTx = 1.4 * (1 - p) + px
          activeEl.style.transform = `translate3d(${inTx.toFixed(3)}%, ${py.toFixed(3)}%, 0) scale(${inScale.toFixed(4)})`
        }
        const outIdx = outgoingIndexRef.current
        if (outIdx !== null) {
          const outEl = photoRefs.current[outIdx]
          if (outEl) {
            const outScale = outgoingStartScaleRef.current + 0.025 * p
            const outTx = -1.4 * p + px
            outEl.style.transform = `translate3d(${outTx.toFixed(3)}%, ${py.toFixed(3)}%, 0) scale(${outScale.toFixed(4)})`
          }
        }
      } else if (activeEl) {
        const elapsedSec = Math.min((now - kenBurnsStartRef.current) / 1000, 12)
        const scale = 1.01 + elapsedSec * 0.002
        currentScaleRef.current = scale
        activeEl.style.transform = `translate3d(${px.toFixed(3)}%, ${py.toFixed(3)}%, 0) scale(${scale.toFixed(4)})`
      }

      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const vh = window.innerHeight || 900

      if (slideStackRef.current) {
        slideStackRef.current.style.transform = `translate3d(0, ${Math.min(y * 0.42, vh * 0.6)}px, 0)`
      }
      if (bottomCloudRef.current) {
        const cloudScale = 1 + Math.min(y / vh, 1.2) * 0.32
        bottomCloudRef.current.style.transform = `translate3d(0, ${-y * 0.34}px, 0) scale(${cloudScale.toFixed(3)})`
      }
      if (topCloudRef.current) {
        const topOp = Math.min(Math.max(y / (vh * 0.48), 0), 0.9)
        topCloudRef.current.style.opacity = topOp.toFixed(3)
        topCloudRef.current.style.transform = `translate3d(0, ${-y * 0.18}px, 0) scaleY(-1)`
      }
      if (railRef.current) {
        const railOp = Math.max(1 - y / (vh * 0.48), 0)
        railRef.current.style.opacity = railOp.toFixed(3)
        railRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0)`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isMobile = vw <= 768
  const scaleFactor = isMobile ? Math.max(0.46, vw / 820) : Math.min(1, Math.max(0.74, vw / 1440))

  const activeSize = isMobile ? 46 : Math.max(72, Math.min(104, vw * 0.068))
  const inactiveSize = isMobile ? 34 : Math.max(40, Math.min(54, vw * 0.036))
  const gap = isMobile ? 12 : Math.max(10, vw * 0.008)
  const railCenterX = vw * 0.94
  const railStartY = 112 + Math.min(48, vw * 0.03)
  const mobileRowY = 308

  const thumbPositions = (() => {
    if (isMobile) {
      const totalWidth =
        RAIL_ORDER.reduce((sum, slideIdx) => sum + (slideIdx === activeIndex ? activeSize : inactiveSize), 0) +
        gap * (RAIL_ORDER.length - 1)
      let cursorX = (vw - totalWidth) / 2
      return RAIL_ORDER.map((slideIdx) => {
        const isActive = slideIdx === activeIndex
        const size = isActive ? activeSize : inactiveSize
        const left = cursorX
        const top = mobileRowY + (activeSize - size) / 2
        const centerY = top + size / 2
        cursorX += size + gap
        return { slideIdx, isActive, size, left, top, centerY }
      })
    }

    let cursorY = railStartY
    return RAIL_ORDER.map((slideIdx) => {
      const isActive = slideIdx === activeIndex
      const size = isActive ? activeSize : inactiveSize
      const top = cursorY
      const centerY = top + size / 2
      cursorY += size + gap
      return { slideIdx, isActive, size, left: railCenterX - size / 2, top, centerY }
    })
  })()

  const activeThumb = thumbPositions.find((t) => t.isActive) || thumbPositions[0]
  const innerRingR = activeSize / 2 + Math.max(24, vw * 0.024)
  const outerRingR = activeSize / 2 + Math.max(52, vw * 0.052)

  const isWiping = outgoingIndex !== null && wipeProgress < 1
  const opaqueStop = Math.max(0, wipeProgress * 135 - 35)
  const midStop = Math.max(0, wipeProgress * 135 - 17.5)
  const clearStop = Math.min(100, wipeProgress * 135)
  const wipeMask = isWiping
    ? `linear-gradient(to left, rgba(0,0,0,1) ${opaqueStop}%, rgba(0,0,0,0.6) ${midStop}%, rgba(0,0,0,0) ${clearStop}%)`
    : 'none'
  const mistOpacity = isWiping ? Math.sin(Math.PI * wipeProgress) * 0.95 : 0
  const mistLeftPct = 100 - wipeProgress * 120

  const handleSearchSubmit = () => {
    setOpenPopover(null)
    if (selectedType === 'เอกสาร PA / SAR') {
      navigate('/documents')
      return
    }
    if (selectedType === 'นวัตกรรม & รางวัล') {
      navigate('/innovations')
      return
    }
    if (selectedType === 'ประวัติ & ภาระงาน') {
      navigate('/about')
      return
    }
    if (selectedPillar === 'ประเด็นท้าทาย ว.PA') {
      navigate('/challenge')
      return
    }
    const aspectMatch = PA_ASPECTS.find((a) => a.title === selectedPillar)
    if (aspectMatch) {
      navigate(`/aspects/${aspectMatch.id}`)
      return
    }
    onFilterChange?.({ pillar: selectedPillar, group: selectedGroup, category: selectedType })
    onScrollToShowcase()
  }

  const activeSlide = slides[activeIndex] || DEFAULT_PA_HERO_SLIDES[0]

  // Helper to compute live custom typography styles for any slide
  const getTitleStyles = (slide: PaHeroSlideConfig) => {
    const computedFontPx = Math.round(slide.titleSizePx * scaleFactor)
    const computedTop = Math.round(82 + slide.titleTopOffset * scaleFactor)
    const glow = slide.titleGlowStrength
    const glowFilter =
      glow > 0
        ? `drop-shadow(0 3px 10px rgba(34, 16, 78, 0.34)) drop-shadow(0 0 ${Math.round(glow * 0.55)}px ${slide.titleGlowColor}) drop-shadow(0 0 ${Math.round(glow * 1.25)}px ${slide.titleGlowColor}88)`
        : 'drop-shadow(0 3px 10px rgba(34, 16, 78, 0.34))'

    const wordStyle: React.CSSProperties =
      slide.titleColorMode === 'solid'
        ? {
            background: 'none',
            WebkitBackgroundClip: 'initial',
            backgroundClip: 'initial',
            color: slide.titleColor,
          }
        : slide.titleColorMode === 'custom-gradient'
          ? {
              background: `linear-gradient(180deg, ${slide.titleColor} 0%, ${slide.titleColorEnd} 100%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }
          : {
              background: `linear-gradient(180deg, ${slide.titleColor} 0%, #fff9e6 38%, #f9d678 76%, ${slide.titleColorEnd} 100%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }

    return {
      containerStyle: {
        top: `${computedTop}px`,
        fontSize: `${computedFontPx}px`,
        fontFamily: slide.titleFont,
        fontWeight: slide.titleWeight,
        textAlign: slide.textAlign,
      } as React.CSSProperties,
      lineStyle: {
        justifyContent:
          slide.textAlign === 'left'
            ? 'flex-start'
            : slide.textAlign === 'right'
              ? 'flex-end'
              : 'center',
        filter: glowFilter,
      } as React.CSSProperties,
      wordStyle,
      computedTop,
      computedFontPx,
    }
  }

  // Active slide caption styles
  const activeTitleMetrics = getTitleStyles(activeSlide)
  const captionTopPx = Math.round(
    activeTitleMetrics.computedTop +
      activeTitleMetrics.computedFontPx * 1.24 +
      activeSlide.captionGapPx * scaleFactor,
  )
  const shadowAlpha = (activeSlide.captionShadowStrength / 100) * 0.92
  const textShadowCss =
    activeSlide.captionShadowStrength > 0
      ? `0 2px 14px rgba(20, 8, 52, ${shadowAlpha.toFixed(2)}), 0 1px 4px rgba(16, 6, 40, ${(shadowAlpha * 0.95).toFixed(2)})`
      : 'none'
  const captionBgAlpha = activeSlide.captionBgOpacity / 100

  return (
    <section className={`cine-hero${introReady ? ' is-ready' : ''}`} id="top">
      {/* Stacked Full-Bleed Slides */}
      <div ref={slideStackRef} className="cine-slide-stack">
        {slides.map((slide, idx) => {
          const isIncoming = idx === activeIndex
          const isOutgoing = idx === outgoingIndex
          if (!isIncoming && !isOutgoing) return null

          const titleMetrics = getTitleStyles(slide)

          return (
            <div
              key={slide.id}
              className={`cine-slide${isIncoming ? ' is-incoming' : ' is-outgoing'}`}
              style={{
                zIndex: isIncoming ? 3 : 2,
                WebkitMaskImage: isIncoming && isWiping ? wipeMask : undefined,
                maskImage: isIncoming && isWiping ? wipeMask : undefined,
              }}
            >
              <img
                ref={(el) => {
                  photoRefs.current[idx] = el
                }}
                src={slide.imageUrl}
                alt=""
                aria-hidden="true"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
                className="cine-slide-photo"
                style={{
                  objectPosition: slide.photoPos,
                }}
              />
              <div className="cine-slide-top-tint" aria-hidden="true" />

              <div className="cine-giant-title size-wide" style={titleMetrics.containerStyle}>
                <div className="cine-title-line" style={titleMetrics.lineStyle}>
                  {(slide.titleText || 'E-Portfolio').split(' ').map((word, wordIdx) => (
                    <span key={`w-${wordIdx}`} className="cine-word-mask">
                      <span
                        className="cine-word"
                        style={{
                          ...titleMetrics.wordStyle,
                          transitionDelay: `${wordIdx * 95}ms`,
                        }}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}

        {isWiping && (
          <div
            className="cine-mist-band"
            aria-hidden="true"
            style={{
              left: `${mistLeftPct}%`,
              opacity: mistOpacity,
            }}
          />
        )}
      </div>

      {/* Volumetric Drifting Clouds */}
      <div ref={bottomCloudRef} className="cine-cloud-bank" aria-hidden="true">
        <div className="cine-cloud-layer front" />
        <div className="cine-cloud-layer back" />
      </div>
      <div ref={topCloudRef} className="cine-cloud-top" aria-hidden="true" />
      <div className="cine-bottom-fade" aria-hidden="true" />

      {/* Right Rail + Dynamic Caption */}
      <div ref={railRef} className="cine-rail">
        <div
          className="cine-ring inner"
          aria-hidden="true"
          style={{
            width: `${innerRingR * 2}px`,
            height: `${innerRingR * 2}px`,
            left: `${railCenterX - innerRingR}px`,
            top: `${activeThumb.centerY - innerRingR}px`,
          }}
        />
        <div
          className="cine-ring outer"
          aria-hidden="true"
          style={{
            width: `${outerRingR * 2}px`,
            height: `${outerRingR * 2}px`,
            left: `${railCenterX - outerRingR}px`,
            top: `${activeThumb.centerY - outerRingR}px`,
          }}
        />

        <div
          className={`cine-caption cine-caption-left${captionVisible ? ' is-open' : ''}${
            captionBgAlpha === 0 ? ' is-borderless' : ' has-custom-bg'
          }`}
          style={{
            top: `${captionTopPx}px`,
            textAlign: activeSlide.textAlign,
            alignItems:
              activeSlide.textAlign === 'left'
                ? 'flex-start'
                : activeSlide.textAlign === 'right'
                  ? 'flex-end'
                  : 'center',
            ['--pa-caption-bg' as string]: `rgba(28, 16, 62, ${captionBgAlpha.toFixed(2)})`,
            borderRadius: captionBgAlpha > 0 ? '24px' : '0',
            padding: captionBgAlpha > 0 ? '14px 26px' : '6px 16px',
          }}
        >
          <span className="cine-caption-bar" aria-hidden="true" />
          <div className="cine-caption-text">
            <h3
              style={{
                fontFamily: activeSlide.captionTitleFont,
                fontSize: `${Math.round(activeSlide.captionTitleSizePx * (isMobile ? 0.66 : scaleFactor))}px`,
                color: activeSlide.captionTitleColor,
                textShadow: textShadowCss,
              }}
            >
              {activeSlide.captionTitle}
            </h3>
            {activeSlide.captionSubLines.length > 0 && (
              <div
                className="pa-hero-sublines"
                style={{ gap: `${activeSlide.captionLineGapPx}px` }}
              >
                {activeSlide.captionSubLines.map((line, i) => (
                  <p
                    key={`${i}-${line}`}
                    style={{
                      fontFamily: activeSlide.captionSubFont,
                      fontSize: `${Math.round(
                        (i === 0 ? activeSlide.captionSubSizePx * 1.15 : activeSlide.captionSubSizePx) *
                          (isMobile ? 0.72 : scaleFactor),
                      )}px`,
                      color: activeSlide.captionSubColor,
                      textShadow: textShadowCss,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            )}
            {activeSlide.captionDesc && (
              <p
                className="pa-hero-meta-line"
                style={{
                  fontFamily: activeSlide.captionSubFont,
                  fontSize: `${Math.round(activeSlide.captionDescSizePx * (isMobile ? 0.78 : scaleFactor))}px`,
                  color: activeSlide.captionDescColor,
                  textShadow: textShadowCss,
                }}
              >
                {activeSlide.captionDesc}
              </p>
            )}
          </div>
        </div>

        {thumbPositions.map((t, orderIdx) => {
          const slide = slides[t.slideIdx] || DEFAULT_PA_HERO_SLIDES[t.slideIdx]
          return (
            <button
              key={slide.id}
              type="button"
              className={`cine-thumb${t.isActive ? ' is-active' : ''}`}
              aria-label={`สลับไปยัง ${slide.captionTitle}`}
              onClick={() => goToSlide(t.slideIdx)}
              style={{
                width: `${t.size}px`,
                height: `${t.size}px`,
                left: `${t.left}px`,
                top: `${t.top}px`,
                transitionDelay: introReady ? '0ms' : `${320 + orderIdx * 130}ms`,
              }}
            >
              <img src={slide.thumbUrl} alt={slide.captionTitle} />
            </button>
          )
        })}
      </div>

      {/* Admin Floating Quick-Customize Button (Visible only when signed in as Teacher Admin) */}
      {isAdmin && !isDrawerOpen && (
        <button
          type="button"
          className="pa-hero-admin-edit-btn"
          onClick={() => setCustomizerOpen(true)}
          title="แก้ไขข้อความ สี ฟอนต์ ขนาด และแสงเงาของหน้าแรกได้อิสระ"
        >
          🎨 แต่งข้อความ / สี / ฟอนต์
        </button>
      )}

      {/* Live Hero Text Customizer Drawer */}
      <HeroTextCustomizerDrawer
        isOpen={isDrawerOpen}
        slides={slides}
        activeSlideIndex={activeIndex}
        onSelectSlideIndex={(idx) => goToSlide(idx)}
        onChangeSlides={setSlides}
        onSave={async (nextSlides) => {
          await savePaHeroSlides(nextSlides, user?.email || 'paopornpimon@gmail.com')
        }}
        onReset={async () => {
          const defaults = await resetPaHeroSlides(user?.email || 'paopornpimon@gmail.com')
          setSlides(defaults)
        }}
        onClose={() => {
          setCustomizerOpen(false)
          onCloseExternalCustomizer?.()
        }}
      />

      {/* Floating Liquid Glass PA Quick-Jump Bar */}
      <div ref={searchBarRef} className="cine-search-bar" role="search" aria-label="ค้นหาองค์ประกอบ ว.PA และหลักฐาน">
        <div
          className={`cine-search-field wide${openPopover === 'pillar' ? ' is-raised' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => setOpenPopover(openPopover === 'pillar' ? null : 'pillar')}
          onKeyDown={(e) => e.key === 'Enter' && setOpenPopover(openPopover === 'pillar' ? null : 'pillar')}
        >
          <span className="cine-field-icon" aria-hidden="true">📋</span>
          <div>
            <strong>{selectedPillar}</strong>
            <small>เลือกด้าน / ประเด็น ว.PA</small>
          </div>
          {openPopover === 'pillar' && (
            <div className="cine-popover" onClick={(e) => e.stopPropagation()}>
              <div className="cine-popover-title">เลือกองค์ประกอบ ว.PA ครูเภา</div>
              {['ทุกองค์ประกอบ', ...PA_ASPECTS.map((a) => a.title), 'ประเด็นท้าทาย ว.PA'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`cine-popover-opt${selectedPillar === opt ? ' active' : ''}`}
                  onClick={() => {
                    setSelectedPillar(opt)
                    setOpenPopover('group')
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className={`cine-search-field${openPopover === 'group' ? ' is-raised' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => setOpenPopover(openPopover === 'group' ? null : 'group')}
          onKeyDown={(e) => e.key === 'Enter' && setOpenPopover(openPopover === 'group' ? null : 'group')}
        >
          <span className="cine-field-icon" aria-hidden="true">🎯</span>
          <div>
            <strong>{selectedGroup}</strong>
            <small>หมวดหลักฐาน</small>
          </div>
          {openPopover === 'group' && (
            <div className="cine-popover" onClick={(e) => e.stopPropagation()}>
              <div className="cine-popover-title">กรองตามหมวดหลักฐาน</div>
              {['ทุกหมวดหมู่', 'มาตรฐาน 3 ด้าน', 'นวัตกรรม & วิจัย', 'เอกสาร PA / ผู้จัดทำ'].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  className={`cine-popover-opt${selectedGroup === grp ? ' active' : ''}`}
                  onClick={() => {
                    setSelectedGroup(grp)
                    setOpenPopover('round')
                  }}
                >
                  {grp}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className={`cine-search-field${openPopover === 'round' ? ' is-raised' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => setOpenPopover(openPopover === 'round' ? null : 'round')}
          onKeyDown={(e) => e.key === 'Enter' && setOpenPopover(openPopover === 'round' ? null : 'round')}
        >
          <span className="cine-field-icon" aria-hidden="true">📅</span>
          <div>
            <strong>{selectedRound}</strong>
            <small>รอบการประเมิน</small>
          </div>
          {openPopover === 'round' && (
            <div className="cine-popover" onClick={(e) => e.stopPropagation()}>
              <div className="cine-popover-title">รอบการประเมิน ว.PA</div>
              {['ปีงบ 2569 / 1', 'ภาคเรียน 1/2568', 'ภาคเรียน 2/2568'].map((rd) => (
                <button
                  key={rd}
                  type="button"
                  className={`cine-popover-opt${selectedRound === rd ? ' active' : ''}`}
                  onClick={() => {
                    setSelectedRound(rd)
                    setOpenPopover('type')
                  }}
                >
                  {rd}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className={`cine-search-field${openPopover === 'type' ? ' is-raised' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => setOpenPopover(openPopover === 'type' ? null : 'type')}
          onKeyDown={(e) => e.key === 'Enter' && setOpenPopover(openPopover === 'type' ? null : 'type')}
        >
          <span className="cine-field-icon" aria-hidden="true">✨</span>
          <div>
            <strong>{selectedType}</strong>
            <small>ไปยังหน้า</small>
          </div>
          {openPopover === 'type' && (
            <div className="cine-popover" onClick={(e) => e.stopPropagation()}>
              <div className="cine-popover-title">เลือกปลายทางที่ต้องการ</div>
              {['แฟ้มผลงานรวม', 'เอกสาร PA / SAR', 'นวัตกรรม & รางวัล', 'ประวัติ & ภาระงาน'].map((tp) => (
                <button
                  key={tp}
                  type="button"
                  className={`cine-popover-opt${selectedType === tp ? ' active' : ''}`}
                  onClick={() => {
                    setSelectedType(tp)
                    setOpenPopover(null)
                  }}
                >
                  {tp}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="cine-send-btn"
          aria-label="ไปยังส่วน ว.PA ที่เลือก"
          onClick={handleSearchSubmit}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </section>
  )
}
