import { Link } from 'react-router-dom'
import { classrooms, featuredClassrooms } from '../../data/classrooms'
import { downloads } from '../../data/downloads'
import { lessons } from '../../data/lessons'
import { mediaItems } from '../../data/media'
import type { HomeBentoConfig } from '../../services/siteConfigService'
import { convertGoogleDriveImageUrl } from '../../utils/embedHelpers'
import { PhotoSliderCard } from './PhotoSliderCard'
import { TypewriterText } from './TypewriterText'

export type EditableHomeSection = 'hero' | 'pillars' | 'slides' | 'announcement' | 'profile'

type HomeBentoViewProps = {
  config: HomeBentoConfig
  isEditMode?: boolean
  onEditSection?: (section: EditableHomeSection) => void
  children?: React.ReactNode
}

export function HomeBentoView({
  config,
  isEditMode = false,
  onEditSection,
  children,
}: HomeBentoViewProps) {
  const heroBg = convertGoogleDriveImageUrl(config.hero.bgImageUrl)
  const preventInEdit = (e: React.MouseEvent) => {
    if (isEditMode) e.preventDefault()
  }

  return (
    <div className={`bento-home-wrapper${isEditMode ? ' is-studio-preview' : ''}`}>
      {/* Scenic Background (viewport-fixed on live site, scoped inside frame in Studio) */}
      <div className="bento-fixed-backdrop" aria-hidden="true">
        <img
          src={heroBg}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="bento-fixed-backdrop-img"
        />
        <div className="bento-fixed-backdrop-veil" />
      </div>

      {/* Scenic Hero Title Layer */}
      <section className="bento-scenic-hero editable-section-host" id="top" aria-labelledby="hero-title">
        {isEditMode && onEditSection && (
          <button
            type="button"
            className="wysiwyg-edit-chip"
            onClick={() => onEditSection('hero')}
          >
            ✏️ แก้ไข Hero &amp; พื้นหลัง
          </button>
        )}
        <div className="bento-scenic-inner">
          <div className="bento-scenic-copy">
            <div className="bento-typewriter-line anim-rise anim-d1">
              <TypewriterText phrases={config.typewriterPhrases} />
            </div>
            <h1 id="hero-title" className="anim-rise anim-d2">
              {config.hero.titlePrefix}
              <span className="krupao-shimmer">{config.hero.titleHighlight}</span>
            </h1>
            <p className="bento-scenic-desc anim-rise anim-d3">{config.hero.description}</p>
            <div className="bento-scenic-actions anim-rise anim-d4">
              <Link
                className="bento-btn-purple"
                to={isEditMode ? '#' : config.hero.primaryCta.to}
                onClick={preventInEdit}
              >
                {config.hero.primaryCta.label}
              </Link>
              <Link
                className="bento-btn-white"
                to={isEditMode ? '#' : config.hero.secondaryCta.to}
                onClick={preventInEdit}
              >
                {config.hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Studio Grid */}
      <div className="bento-main">
        {/* Row 1: 3 Media Pillar Bento Cards */}
        <section className="bento-grid-12 editable-section-host" aria-label="หมวดหมู่เนื้อหาหลัก">
          {isEditMode && onEditSection && (
            <button
              type="button"
              className="wysiwyg-edit-chip"
              onClick={() => onEditSection('pillars')}
            >
              ✏️ แก้ไขการ์ด 3 หมวด
            </button>
          )}
          {config.pillars.map((pillar, idx) => {
            const categoryMeta =
              pillar.id === 'pillar-media'
                ? { eyebrow: 'MULTIMEDIA', count: `${mediaItems.length} รายการ`, theme: 'red' }
                : pillar.id === 'pillar-docs'
                  ? { eyebrow: 'DOCUMENTS', count: `${downloads.length} ไฟล์`, theme: 'amber' }
                  : { eyebrow: 'LESSONS', count: `${lessons.length} บทเรียน`, theme: 'violet' }

            return (
              <Link
                key={pillar.id}
                to={isEditMode ? '#' : pillar.to}
                onClick={preventInEdit}
                className={`bento-card bento-pillar-card pillar-cat-${categoryMeta.theme} anim-rise anim-card-${idx + 1}`}
              >
                <span className="pillar-accent-bar" aria-hidden="true" />
                <span className="bento-pillar-icon" aria-hidden="true">
                  {pillar.id === 'pillar-media' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="4" />
                      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
                    </svg>
                  )}
                  {pillar.id === 'pillar-docs' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="8" y1="13" x2="16" y2="13" />
                      <line x1="8" y1="17" x2="13" y2="17" />
                    </svg>
                  )}
                  {pillar.id === 'pillar-lessons' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v18H4.5A2.5 2.5 0 0 1 2 18.5z" />
                      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v18h7.5a2.5 2.5 0 0 0 2.5-2.5z" />
                    </svg>
                  )}
                </span>

                <div className="bento-pillar-copy">
                  <div className="pillar-eyebrow-row">
                    <span className="pillar-eyebrow">{categoryMeta.eyebrow}</span>
                    <span className="pillar-eyebrow-line" aria-hidden="true" />
                    <span className="pillar-eyebrow-count">{categoryMeta.count}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.subtitle}</p>
                </div>

                <span className="bento-pillar-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            )
          })}
        </section>

        {/* Row 2: Photo Slider + Announcements & Docs */}
        <section className="bento-grid-12" id="announcements" aria-label="ภาพสไลด์และเอกสารล่าสุด">
          <div className="bento-slider-span7 editable-section-host">
            {isEditMode && onEditSection && (
              <button
                type="button"
                className="wysiwyg-edit-chip"
                onClick={() => onEditSection('slides')}
              >
                ✏️ แก้ไขภาพสไลด์
              </button>
            )}
            <PhotoSliderCard
              title="ภาพสไลด์กิจกรรม & ผลงานเด่น"
              slides={config.slides.map((s) => ({
                ...s,
                imageUrl: convertGoogleDriveImageUrl(s.imageUrl),
              }))}
              moreLink={isEditMode ? '#' : '/media'}
              moreLabel="ดูสื่อทั้งหมด ›"
            />
          </div>

          <div className="bento-card bento-docs-card editable-section-host">
            {isEditMode && onEditSection && (
              <button
                type="button"
                className="wysiwyg-edit-chip"
                onClick={() => onEditSection('announcement')}
              >
                ✏️ แก้ไขประกาศ
              </button>
            )}
            <div className="bento-section-top">
              <h2>📄 เอกสาร &amp; ประกาศล่าสุด</h2>
              <Link to={isEditMode ? '#' : '/downloads'} onClick={preventInEdit}>
                ดูทั้งหมด ›
              </Link>
            </div>

            <div className="bento-announce-banner">
              <span>{config.announcement.label}</span>
              <p>{config.announcement.message}</p>
            </div>

            <div className="bento-doc-list">
              {downloads.slice(0, 4).map((doc) => (
                <Link
                  key={doc.id}
                  to={isEditMode ? '#' : '/downloads'}
                  onClick={preventInEdit}
                  className="bento-doc-row"
                >
                  <div className="bento-doc-left">
                    <span className={`bento-doc-type${doc.fileType === 'PDF' ? ' pdf' : ''}`}>
                      {doc.fileType}
                    </span>
                    <span className="bento-doc-title">{doc.title}</span>
                  </div>
                  <span className="bento-doc-meta">{doc.size}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Row 3: Featured Classrooms (8 cols) + Teacher Profile & Stats (4 cols) */}
        <section className="bento-grid-12" id="classrooms" aria-labelledby="classroom-title">
          <div className="bento-card bento-classrooms-span8">
            <div className="bento-section-top">
              <h2 id="classroom-title">🏫 ห้องเรียนของฉัน</h2>
              <Link to={isEditMode ? '#' : '/classrooms'} onClick={preventInEdit}>
                ดูทั้งหมด ({classrooms.length}) ›
              </Link>
            </div>

            <div className="bento-classrooms-grid-2x2">
              {featuredClassrooms.slice(0, 4).map((classroom) => (
                <Link
                  key={classroom.id}
                  to={isEditMode ? '#' : `/classrooms/${classroom.id}`}
                  onClick={preventInEdit}
                  className={`bento-course-card course-card-rich compact ${classroom.accent}`}
                >
                  <div className="course-rich-banner">
                    <div className="course-rich-banner-top">
                      <span className="course-rich-cat">{classroom.category}</span>
                      <span className="course-rich-code">{classroom.code}</span>
                    </div>
                    <div className="course-rich-title-row">
                      <span className="course-rich-symbol" aria-hidden="true">
                        {classroom.symbol}
                      </span>
                      <h3>{classroom.title}</h3>
                    </div>
                  </div>
                  <div className="bento-course-foot">
                    <span>{classroom.level}</span>
                    <strong>เข้าห้องเรียน ›</strong>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <aside className="bento-card bento-profile-card editable-section-host">
            {isEditMode && onEditSection && (
              <button
                type="button"
                className="wysiwyg-edit-chip"
                onClick={() => onEditSection('profile')}
              >
                ✏️ แก้ไขข้อมูลครู
              </button>
            )}
            <div className="bento-badge-row">
              <span className="bento-eyebrow">{config.profile.eyebrow}</span>
              <span className="bento-new-pill">{config.profile.badge}</span>
            </div>

            <div className="bento-profile-body">
              <h2>{config.profile.title}</h2>
              <p>{config.profile.description}</p>
            </div>

            <div className="bento-stats-grid" aria-label="ภาพรวมคลังข้อมูล">
              <div className="bento-stat-box">
                <strong>{classrooms.length}</strong>
                <span>ห้องเรียน</span>
              </div>
              <div className="bento-stat-box warm">
                <strong>{downloads.length}</strong>
                <span>ไฟล์เอกสาร</span>
              </div>
              <div className="bento-stat-box">
                <strong>{mediaItems.length}</strong>
                <span>สื่อ &amp; วิดีโอ</span>
              </div>
            </div>

            <Link
              className="bento-profile-footer"
              to={isEditMode ? '#' : config.profile.linkTo}
              onClick={preventInEdit}
            >
              <span>{config.profile.linkLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </section>

        {/* Optional Extra Custom Blocks Added via KDC Studio */}
        {children}
      </div>
    </div>
  )
}
