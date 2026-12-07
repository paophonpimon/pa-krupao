import { Link } from 'react-router-dom'
import type { HeroBlockData } from '../../../types/editor'

type HeroBlockViewProps = {
  data: HeroBlockData
  isEditMode?: boolean
}

export function HeroBlockView({ data }: HeroBlockViewProps) {
  const bgStyle = data.bgImageUrl
    ? {
        backgroundImage: `linear-gradient(rgba(36, 22, 95, 0.78), rgba(20, 11, 60, 0.88)), url("${data.bgImageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : undefined

  return (
    <section className={`editor-hero-block theme-${data.bgTheme || 'purple'}`} style={bgStyle}>
      <div className="editor-hero-inner">
        <div className="editor-hero-content">
          {data.subtitle && <span className="editor-hero-badge">{data.subtitle}</span>}
          <h1 className="editor-hero-title">{data.title || 'ชื่อหัวข้อหลัก'}</h1>
          {data.description && <p className="editor-hero-desc">{data.description}</p>}
          <div className="editor-hero-actions">
            {data.ctaText && (
              <Link to={data.ctaLink || '/'} className="editor-primary-btn">
                {data.ctaText} <span aria-hidden="true">›</span>
              </Link>
            )}
            {data.secondaryCtaText && (
              <Link to={data.secondaryCtaLink || '/'} className="editor-secondary-btn">
                {data.secondaryCtaText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
