import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'
import {
  PA_ALL_DOCUMENTS,
  PA_ASPECTS,
  PA_ROUND_META,
  PA_TOTAL_INDICATORS,
} from '../data/paData'

function ClassroomsPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  const [query, setQuery] = useState('')
  const [selectedAspect, setSelectedAspect] = useState<'all' | 'aspect-1' | 'aspect-2' | 'aspect-3'>('all')

  const flatIndicators = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('th')
    return PA_ASPECTS.flatMap((aspect) =>
      aspect.indicators.map((ind) => ({
        aspect,
        ind,
      })),
    ).filter(({ aspect, ind }) => {
      const matchesAspect = selectedAspect === 'all' || aspect.id === selectedAspect
      const matchesQuery =
        !normalizedQuery ||
        [ind.code, ind.title, ind.description, ...ind.highlights, aspect.title]
          .join(' ')
          .toLocaleLowerCase('th')
          .includes(normalizedQuery)
      return matchesAspect && matchesQuery
    })
  }, [query, selectedAspect])

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow={`📋 ส่วนที่ 1 • ข้อตกลงในการพัฒนางานตามมาตรฐานตำแหน่ง (${PA_ROUND_META.title})`}
        title="มาตรฐาน ว.PA 3 ด้าน"
        description="รวบรวมผลการปฏิบัติงานและหลักฐานเชิงประจักษ์ครบทั้ง 3 ด้าน 15 ตัวชี้วัด พร้อมตารางข้อมูลสารสนเทศผู้เรียนและเอกสารประกอบ"
        bgImage="/assets/images/thai-pa/scene-literature.jpg"
        stats={[
          { value: PA_ASPECTS.length, label: 'มาตรฐานด้าน' },
          { value: PA_TOTAL_INDICATORS, label: 'ตัวชี้วัดทั้งหมด' },
          { value: PA_ALL_DOCUMENTS.length, label: 'เอกสาร/หลักฐาน' },
        ]}
      />

      {/* 3 Primary Aspect Overview Cards */}
      <section className="pa-aspects-overview-grid" aria-label="ภาพรวมมาตรฐาน ว.PA 3 ด้าน">
        {PA_ASPECTS.map((aspect, idx) => (
          <Link
            key={aspect.id}
            to={`/aspects/${aspect.id}`}
            className={`bento-card bento-course-card course-card-rich anim-rise ${aspect.accent}`}
            style={{ animationDelay: `${100 + idx * 65}ms` }}
          >
            <div className="course-rich-banner">
              <div className="course-rich-banner-top">
                <span className="course-rich-cat">{aspect.code}</span>
                <span className="course-rich-code">{aspect.badge}</span>
              </div>
              <div className="course-rich-title-row">
                <span className="course-rich-symbol" aria-hidden="true">
                  {aspect.symbol}
                </span>
                <h3>{aspect.shortTitle}</h3>
              </div>
            </div>

            <div className="course-rich-body">
              <p>{aspect.description}</p>
              <div className="pa-tag-row">
                {aspect.tags.map((tag) => (
                  <span key={tag} className="pa-mini-chip">
                    ✦ {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bento-course-foot">
              <span>{aspect.indicators.length} ตัวชี้วัดพร้อมหลักฐาน</span>
              <strong>เปิดดูหลักฐาน ›</strong>
            </div>
          </Link>
        ))}
      </section>

      {/* Search & Filter All 15 Indicators */}
      <section className="bento-card sub-bento-toolbar anim-rise anim-d2" aria-label="ค้นหาตัวชี้วัด ว.PA">
        <div className="sub-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            placeholder="ค้นหาเลขตัวชี้วัด เช่น 1.6 วิจัย, 2.1 ผลสัมฤทธิ์, PLC, ID Plan..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="sub-pill-tabs" role="tablist" aria-label="กรองตามด้าน">
          <button
            type="button"
            className={selectedAspect === 'all' ? 'active' : ''}
            onClick={() => setSelectedAspect('all')}
          >
            ทั้งหมด ({PA_TOTAL_INDICATORS})
          </button>
          {PA_ASPECTS.map((aspect) => (
            <button
              key={aspect.id}
              type="button"
              className={selectedAspect === aspect.id ? 'active' : ''}
              onClick={() => setSelectedAspect(aspect.id)}
            >
              {aspect.code} ({aspect.indicators.length})
            </button>
          ))}
        </div>
      </section>

      {flatIndicators.length > 0 ? (
        <section className="pa-indicators-directory" aria-label="รายการตัวชี้วัด ว.PA ทั้งหมด">
          {flatIndicators.map(({ aspect, ind }, idx) => (
            <Link
              key={ind.code}
              to={`/aspects/${aspect.id}?ind=${encodeURIComponent(ind.code)}`}
              className="bento-card pa-indicator-row-card anim-rise"
              style={{ animationDelay: `${80 + (idx % 6) * 45}ms` }}
            >
              <div className={`pa-indicator-code-badge accent-${aspect.accent}`}>
                <strong>{ind.code}</strong>
                <span>{aspect.code}</span>
              </div>

              <div className="pa-indicator-row-body">
                <h3>{ind.title}</h3>
                <p>{ind.description}</p>
                <div className="pa-tag-row">
                  {ind.highlights.map((h) => (
                    <span key={h} className="pa-mini-chip">
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pa-indicator-row-meta">
                <span>
                  {ind.code === '2.1'
                    ? '3 ตารางสารสนเทศ'
                    : `${ind.attachments.length} เอกสาร/หลักฐาน`}
                </span>
                <strong>เปิดดู ›</strong>
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบตัวชี้วัดที่ค้นหา</strong>
          <p>ลองเปลี่ยนคำค้นหาหรือเลือกดูทุกด้านอีกครั้ง</p>
        </div>
      )}

      {!hideExtraBlocks && <PageExtraBlocks pageId="pa_builtin_aspects" />}
    </main>
  )
}

export default ClassroomsPage
