import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { BentoSlideItem } from '../../data/bentoHome'

type PhotoSliderCardProps = {
  title: string
  slides: BentoSlideItem[]
  moreLink?: string
  moreLabel?: string
}

export function PhotoSliderCard({
  title,
  slides,
  moreLink = '/media',
  moreLabel = 'ดูสื่อทั้งหมด ›',
}: PhotoSliderCardProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || slides.length <= 1) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [isPaused, slides.length])

  if (slides.length === 0) return null
  const safeIndex = ((activeIndex % slides.length) + slides.length) % slides.length
  const current = slides[safeIndex]

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }

  return (
    <section
      className="bento-card bento-slider-card"
      aria-label={title}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="bento-section-top">
        <h2>🖼️ {title}</h2>
        <Link to={moreLink}>{moreLabel}</Link>
      </div>

      <div className="bento-slider-stage">
        <img
          src={current.imageUrl}
          alt={current.title}
          loading="lazy"
          decoding="async"
          className="bento-slider-img"
        />
        <div className="bento-slider-caption">
          <div>
            <strong>{current.title}</strong>
            <span>{current.caption}</span>
          </div>
          {slides.length > 1 && (
            <div className="bento-slider-controls">
              <button
                type="button"
                className="bento-slider-btn"
                onClick={goPrev}
                aria-label="ภาพก่อนหน้า"
              >
                ‹
              </button>
              <button
                type="button"
                className="bento-slider-btn"
                onClick={goNext}
                aria-label="ภาพถัดไป"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="bento-slider-dots" role="tablist" aria-label="เลือกภาพสไลด์">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`ภาพที่ ${idx + 1}: ${slide.title}`}
              className={`bento-slider-dot${idx === activeIndex ? ' active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
