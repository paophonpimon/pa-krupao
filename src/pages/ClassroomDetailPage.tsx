import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { TypewriterText } from '../components/bento/TypewriterText'
import {
  ResourceLinkEditorModal,
  ResourcePreviewModal,
} from '../components/editor/ResourceLinkModal'
import { useAuth } from '../context/AuthContext'
import {
  PA_ASPECTS,
  PA_ROUND_META,
  PA_STUDENT_INFO_TABLES,
  type PaAttachment,
  type PaAttachmentType,
  type PaIndicator,
} from '../data/paData'
import {
  saveResourceLink,
  subscribeToResourceLinks,
  type ResourceLinkMap,
} from '../services/resourceLinkService'

const ATTACHMENT_TYPE_META: Record<
  PaAttachmentType,
  { label: string; icon: string; tone: string }
> = {
  pdf: { label: 'เอกสาร PDF', icon: '📄', tone: 'purple' },
  image: { label: 'ภาพประกอบ / เกียรติบัตร', icon: '🖼️', tone: 'pink' },
  video: { label: 'วิดีโอ', icon: '🎬', tone: 'orange' },
  link: { label: 'ลิงก์นวัตกรรม / เว็บ', icon: '🔗', tone: 'gold' },
}

function StudentInfoTablesCard() {
  const rows = PA_STUDENT_INFO_TABLES.gradeRows

  const totals = rows.reduce(
    (acc, r) => ({
      g4: acc.g4 + Number(r.g4 || 0),
      g35: acc.g35 + Number(r.g35 || 0),
      g3: acc.g3 + Number(r.g3 || 0),
      g25: acc.g25 + Number(r.g25 || 0),
      g2: acc.g2 + Number(r.g2 || 0),
      g15: acc.g15 + Number(r.g15 || 0),
      g1: acc.g1 + Number(r.g1 || 0),
      g0: acc.g0 + Number(r.g0 || 0),
      ro: acc.ro + Number(r.ro || 0),
      ms: acc.ms + Number(r.ms || 0),
      total: acc.total + Number(r.total || 0),
    }),
    { g4: 0, g35: 0, g3: 0, g25: 0, g2: 0, g15: 0, g1: 0, g0: 0, ro: 0, ms: 0, total: 0 },
  )

  const pct = (val: number) =>
    totals.total > 0 ? ((val / totals.total) * 100).toFixed(2) : '0.00'

  return (
    <div className="pa-tables-stack">
      <div className="pa-table-panel">
        <div className="pa-table-head">
          <h4>
            1. ตารางแสดงผลสัมฤทธิ์ทางการเรียนของนักเรียน ({PA_STUDENT_INFO_TABLES.academicTermLabel})
          </h4>
          <div className="pa-table-badges">
            <span className="pa-pill-purple">X̄ = {PA_STUDENT_INFO_TABLES.averageGpa}</span>
            <span className="pa-pill-gold">รวมผู้เรียน {totals.total} คน</span>
          </div>
        </div>

        <div className="pa-table-scroll">
          <table className="pa-data-table">
            <thead>
              <tr>
                <th>ที่</th>
                <th>รหัสวิชา</th>
                <th className="align-left">รายวิชา</th>
                <th>ระดับชั้น</th>
                <th>4</th>
                <th>3.5</th>
                <th>3</th>
                <th>2.5</th>
                <th>2</th>
                <th>1.5</th>
                <th>1</th>
                <th>0</th>
                <th>ร</th>
                <th>มส</th>
                <th>รวม</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.code}>
                  <td>{row.order}</td>
                  <td className="cell-code">{row.code}</td>
                  <td className="align-left cell-strong">{row.subject}</td>
                  <td>{row.gradeLevel}</td>
                  <td>{row.g4}</td>
                  <td>{row.g35}</td>
                  <td>{row.g3}</td>
                  <td>{row.g25}</td>
                  <td>{row.g2}</td>
                  <td>{row.g15}</td>
                  <td>{row.g1}</td>
                  <td>{row.g0}</td>
                  <td>{row.ro}</td>
                  <td>{row.ms}</td>
                  <td className="cell-strong">{row.total}</td>
                </tr>
              ))}
              <tr className="row-summary">
                <td colSpan={4}>รวม (คน)</td>
                <td>{totals.g4}</td>
                <td>{totals.g35}</td>
                <td>{totals.g3}</td>
                <td>{totals.g25}</td>
                <td>{totals.g2}</td>
                <td>{totals.g15}</td>
                <td>{totals.g1}</td>
                <td>{totals.g0}</td>
                <td>{totals.ro}</td>
                <td>{totals.ms}</td>
                <td>{totals.total}</td>
              </tr>
              <tr className="row-percent">
                <td colSpan={4}>ร้อยละ</td>
                <td>{pct(totals.g4)}</td>
                <td>{pct(totals.g35)}</td>
                <td>{pct(totals.g3)}</td>
                <td>{pct(totals.g25)}</td>
                <td>{pct(totals.g2)}</td>
                <td>{pct(totals.g15)}</td>
                <td>{pct(totals.g1)}</td>
                <td>{pct(totals.g0)}</td>
                <td>{pct(totals.ro)}</td>
                <td>{pct(totals.ms)}</td>
                <td>100.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="pa-eval-tables-grid">
        <div className="pa-table-panel">
          <div className="pa-table-head">
            <h4>
              2. คุณลักษณะอันพึงประสงค์ ({PA_STUDENT_INFO_TABLES.desirableAttributesTermLabel})
            </h4>
          </div>
          <div className="pa-table-scroll">
            <table className="pa-data-table compact">
              <thead>
                <tr>
                  <th className="align-left">รายการ</th>
                  <th>รวม</th>
                  <th>ดีเยี่ยม</th>
                  <th>ดี</th>
                  <th>ผ่าน</th>
                  <th>ไม่ผ่าน</th>
                  <th>ร้อยละผ่าน</th>
                </tr>
              </thead>
              <tbody>
                {PA_STUDENT_INFO_TABLES.desirableAttributes.map((row) => (
                  <tr key={row.item}>
                    <td className="align-left cell-strong">{row.item}</td>
                    <td>{row.totalStudents}</td>
                    <td>{row.excellent}</td>
                    <td>{row.good}</td>
                    <td>{row.pass}</td>
                    <td>{row.fail}</td>
                    <td className="cell-pass">{row.passPercent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="pa-table-panel">
          <div className="pa-table-head">
            <h4>
              3. การอ่าน คิดวิเคราะห์ และเขียน (
              {PA_STUDENT_INFO_TABLES.readingThinkingWritingTermLabel})
            </h4>
          </div>
          <div className="pa-table-scroll">
            <table className="pa-data-table compact">
              <thead>
                <tr>
                  <th className="align-left">รายการ</th>
                  <th>รวม</th>
                  <th>ดีเยี่ยม</th>
                  <th>ดี</th>
                  <th>ผ่าน</th>
                  <th>ไม่ผ่าน</th>
                  <th>ร้อยละผ่าน</th>
                </tr>
              </thead>
              <tbody>
                {PA_STUDENT_INFO_TABLES.readingThinkingWriting.map((row) => (
                  <tr key={row.item}>
                    <td className="align-left cell-strong">{row.item}</td>
                    <td>{row.totalStudents}</td>
                    <td>{row.excellent}</td>
                    <td>{row.good}</td>
                    <td>{row.pass}</td>
                    <td>{row.fail}</td>
                    <td className="cell-pass">{row.passPercent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

function ClassroomDetailPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const { isAdmin, user } = useAuth()

  const aspect = useMemo(
    () => PA_ASPECTS.find((item) => item.id === id) || PA_ASPECTS[0],
    [id],
  )

  const initialInd = searchParams.get('ind')
  const [activeCode, setActiveCode] = useState<string>(() => {
    if (initialInd && aspect.indicators.some((i) => i.code === initialInd)) {
      return initialInd
    }
    return aspect.indicators[0].code
  })

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const manualScrollLockUntil = useRef<number>(0)

  const [linkMap, setLinkMap] = useState<ResourceLinkMap>({})
  const [notice, setNotice] = useState<{ title: string; detail: string } | null>(null)
  const [editingTarget, setEditingTarget] = useState<{
    att: PaAttachment
    indicator: PaIndicator
  } | null>(null)
  const [previewAttachment, setPreviewAttachment] = useState<{
    att: PaAttachment
    indicator: PaIndicator
    url: string
  } | null>(null)

  useEffect(() => {
    return subscribeToResourceLinks(aspect.bucket, setLinkMap)
  }, [aspect.bucket])

  // Jump smoothly to ?ind=X.X when arriving via deep link
  useEffect(() => {
    const requested = searchParams.get('ind')
    if (requested && aspect.indicators.some((i) => i.code === requested)) {
      setActiveCode(requested)
      window.requestAnimationFrame(() => {
        sectionRefs.current[requested]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      setActiveCode(aspect.indicators[0].code)
    }
    setNotice(null)
  }, [aspect])

  // Deterministic RAF Scroll-Spy: evaluates ALL indicator cards against a single reading anchor line (zero bounce, 100% accurate!)
  useEffect(() => {
    let rafId = 0

    const computeActiveIndicator = () => {
      if (Date.now() < manualScrollLockUntil.current) return

      const items = aspect.indicators
        .map((ind) => ({ code: ind.code, el: sectionRefs.current[ind.code] }))
        .filter((item): item is { code: string; el: HTMLElement } => Boolean(item.el))

      if (items.length === 0) return

      // If user scrolled to the very bottom of the page, highlight the last indicator
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      if (nearBottom) {
        const lastCode = items[items.length - 1].code
        setActiveCode((prev) => (prev === lastCode ? prev : lastCode))
        return
      }

      // Single fixed reading line ~200px below top of viewport (right where card title sits)
      const anchorY = Math.min(220, window.innerHeight * 0.28)
      let currentCode = items[0].code

      for (const { code, el } of items) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= anchorY) {
          currentCode = code
        } else {
          break
        }
      }

      setActiveCode((prev) => (prev === currentCode ? prev : currentCode))
    }

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(computeActiveIndicator)
    }

    computeActiveIndicator()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [aspect])

  const totalAttachments = aspect.indicators.reduce(
    (sum, ind) => sum + ind.attachments.length,
    0,
  )

  const handleSelectIndicator = (code: string) => {
    setActiveCode(code)
    manualScrollLockUntil.current = Date.now() + 900
    const el = sectionRefs.current[code]
    if (!el) return
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 98)
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  const handleAttachmentClick = (att: PaAttachment, indicator: PaIndicator) => {
    const savedUrl = linkMap[att.id] || att.url
    if (savedUrl) {
      setPreviewAttachment({ att, indicator, url: savedUrl })
      return
    }
    if (isAdmin) {
      setEditingTarget({ att, indicator })
      return
    }
    setNotice({
      title: att.title,
      detail: 'ครูผู้สอนกำลังแนบลิงก์เอกสาร Google Drive / PDF สำหรับหลักฐานรายการนี้',
    })
  }

  return (
    <main className="course-studio-page">
      {/* Aspect Scenic Banner */}
      <section className={`course-banner anim-rise anim-d1 ${aspect.accent}`}>
        <img
          src={aspect.coverImage}
          alt=""
          aria-hidden="true"
          className="course-banner-bg"
        />
        <div className="course-banner-scrim" aria-hidden="true" />
        <div className="course-banner-inner">
          <div className="course-banner-top">
            <Link className="course-back-btn" to="/aspects">
              ‹ มาตรฐาน ว.PA 3 ด้าน
            </Link>
            <span className="course-level-tag">
              {aspect.code} • {PA_ROUND_META.title}
            </span>
          </div>

          <div className="course-banner-body">
            <div>
              <h1 aria-label={aspect.title}>
                <TypewriterText
                  phrases={[aspect.title]}
                  loop={false}
                  typingSpeed={18}
                  className="sub-hero-typewriter"
                />
              </h1>
              <p>{aspect.description}</p>
            </div>
            <div className="course-banner-stats">
              <div>
                <strong>{aspect.indicators.length}</strong>
                <span>ตัวชี้วัด</span>
              </div>
              <div>
                <strong>{totalAttachments}</strong>
                <span>เอกสาร/หลักฐาน</span>
              </div>
              <div>
                <strong>{aspect.aspectNumber === 2 ? '273' : '2/2568'}</strong>
                <span>{aspect.aspectNumber === 2 ? 'ผู้เรียน' : 'ภาคเรียนหลักฐาน'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {notice && (
        <div className="bento-sample-toast" role="status">
          <div>
            <strong>📌 {notice.title}</strong>
            <span> — {notice.detail}</span>
          </div>
          <button type="button" onClick={() => setNotice(null)} aria-label="ปิด">
            ✕
          </button>
        </div>
      )}

      {/* 2-Pane Dual-Mode Workspace: Sticky Sidebar (Click-to-Jump + Scroll-Spy) + Continuous All-Indicators Stream */}
      <div className="course-workspace pa-scrollspy-workspace">
        <aside className="course-sidebar pa-sticky-sidebar anim-rise anim-d2" aria-label="สารบัญตัวชี้วัด">
          <div className="sidebar-section-label">
            ตัวชี้วัด {aspect.code} (เลื่อนอ่านหรือคลิกเลือกได้)
          </div>
          <nav className="course-unit-nav">
            {aspect.indicators.map((ind) => {
              const isSelected = activeCode === ind.code
              return (
                <button
                  key={ind.code}
                  type="button"
                  className={`unit-nav-item${isSelected ? ' active' : ''}`}
                  onClick={() => handleSelectIndicator(ind.code)}
                >
                  <span className="unit-nav-num">{ind.code}</span>
                  <span className="unit-nav-text">
                    <strong>{ind.title}</strong>
                    <small>
                      {ind.code === '2.1'
                        ? '3 ตารางสารสนเทศผู้เรียน'
                        : `${ind.attachments.length} เอกสาร/หลักฐาน`}
                    </small>
                  </span>
                </button>
              )
            })}

            <div className="sidebar-divider" />
            <div className="sidebar-section-label" style={{ paddingTop: 4 }}>
              สลับด้าน ว.PA
            </div>
            {PA_ASPECTS.filter((a) => a.id !== aspect.id).map((other) => (
              <Link key={other.id} to={`/aspects/${other.id}`} className="unit-nav-item plan-item">
                <span className="unit-nav-num gold">{other.symbol}</span>
                <span className="unit-nav-text">
                  <strong>{other.code}: {other.shortTitle}</strong>
                  <small>{other.badge}</small>
                </span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Continuous Scrollable Stack of ALL Indicators in this Aspect */}
        <div className="pa-indicators-stream">
          {aspect.indicators.map((ind) => (
            <section
              key={ind.code}
              id={`ind-${ind.code.replace('.', '-')}`}
              data-ind-code={ind.code}
              ref={(el) => {
                sectionRefs.current[ind.code] = el
              }}
              className={`course-stage pa-indicator-stage-card${
                activeCode === ind.code ? ' is-active-stage' : ''
              }`}
            >
              <div className="stage-header">
                <span className="stage-eyebrow">
                  {aspect.code} • ตัวชี้วัดที่ {ind.code}
                </span>
                <h2>
                  {ind.code} {ind.title}
                </h2>
                <p>{ind.description}</p>

                {ind.highlights.length > 0 && (
                  <div className="pa-tag-row" style={{ marginTop: 12 }}>
                    {ind.highlights.map((h) => (
                      <span key={h} className="pa-mini-chip">
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {ind.attachments.length > 0 && (
                <div className="stage-section">
                  <div className="stage-section-head">
                    <h3>เอกสาร &amp; หลักฐานเชิงประจักษ์</h3>
                    <span>{ind.attachments.length} รายการ</span>
                  </div>

                  <div className="stage-plans-grid">
                    {ind.attachments.map((att) => {
                      const meta = ATTACHMENT_TYPE_META[att.type]
                      const hasLink = Boolean(linkMap[att.id] || att.url)
                      return (
                        <div
                          key={att.id}
                          role="button"
                          tabIndex={0}
                          className="bento-plan-card"
                          onClick={() => handleAttachmentClick(att, ind)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAttachmentClick(att, ind)}
                        >
                          <div className="bento-plan-sheet" aria-hidden="true">
                            <span className="sheet-badge">
                              {hasLink ? '✅ ' : ''}
                              {att.type.toUpperCase()}
                            </span>
                            <div className="sheet-lines">
                              <span className="l1" />
                              <span className="l2" />
                              <span className="l3" />
                              <span className="l4" />
                            </div>
                          </div>
                          <div className="bento-plan-info">
                            <strong>
                              {meta.icon} {att.title}
                            </strong>
                            <small>{att.caption || meta.label}</small>
                            <div className="bento-plan-foot">
                              <span>{hasLink ? 'พร้อมเปิดอ่าน / โหลด' : meta.label}</span>
                              <div className="kdc-foot-actions">
                                {isAdmin && (
                                  <button
                                    type="button"
                                    className="kdc-inline-edit-link-btn"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setEditingTarget({ att, indicator: ind })
                                    }}
                                  >
                                    ✏️ แก้ลิงก์ PDF / Drive
                                  </button>
                                )}
                                <em>{hasLink ? 'เปิดดู ›' : 'รายละเอียด ›'}</em>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {aspect.aspectNumber === 2 && ind.code === '2.1' && (
                <div className="stage-section">
                  <div className="stage-section-head">
                    <h3>ข้อมูลสารสนเทศผลสัมฤทธิ์ทางการเรียนและการประเมินผู้เรียน</h3>
                    <span>ภาคเรียนที่ 2 ปีการศึกษา 2568</span>
                  </div>
                  <StudentInfoTablesCard />
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      <ResourceLinkEditorModal
        isOpen={Boolean(editingTarget)}
        itemTitle={editingTarget?.att.title || ''}
        itemCategory={
          editingTarget
            ? `${aspect.code} • ตัวชี้วัด ${editingTarget.indicator.code}`
            : undefined
        }
        initialUrl={
          editingTarget
            ? linkMap[editingTarget.att.id] || editingTarget.att.url || ''
            : ''
        }
        onClose={() => setEditingTarget(null)}
        onSave={async (nextUrl) => {
          if (!editingTarget) return
          const updated = await saveResourceLink(
            aspect.bucket,
            linkMap,
            editingTarget.att.id,
            nextUrl,
            user?.email || 'paopornpimon@gmail.com',
          )
          setLinkMap(updated)
          setNotice({
            title: editingTarget.att.title,
            detail: nextUrl
              ? '✅ บันทึกลิงก์ไฟล์ PDF / Google Drive เรียบร้อยแล้ว'
              : '🗑️ ลบลิงก์แล้ว',
          })
        }}
      />

      <ResourcePreviewModal
        isOpen={Boolean(previewAttachment)}
        title={previewAttachment?.att.title || ''}
        subtitle={previewAttachment?.att.caption}
        rawUrl={previewAttachment?.url || ''}
        onClose={() => setPreviewAttachment(null)}
        onEdit={
          isAdmin && previewAttachment
            ? () => {
                const target = previewAttachment
                setPreviewAttachment(null)
                setEditingTarget({ att: target.att, indicator: target.indicator })
              }
            : undefined
        }
      />
    </main>
  )
}

export default ClassroomDetailPage
