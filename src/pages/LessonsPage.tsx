import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'
import {
  ResourceLinkEditorModal,
  ResourcePreviewModal,
} from '../components/editor/ResourceLinkModal'
import { useAuth } from '../context/AuthContext'
import {
  PA_ASPECT_1_INDICATORS,
  PA_CHALLENGE,
  PA_PROFILE,
  PA_ROUND_META,
  type PaAttachment,
  type PaLinkBucketId,
} from '../data/paData'
import {
  saveResourceLink,
  subscribeToMultipleResourceBuckets,
  type ResourceLinkMap,
} from '../services/resourceLinkService'

function LessonsPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  const { isAdmin, user } = useAuth()
  const [linksByBucket, setLinksByBucket] = useState<Record<PaLinkBucketId, ResourceLinkMap>>({
    pa_links_core: {},
    pa_links_aspect1: {},
    pa_links_aspect2: {},
    pa_links_aspect3: {},
  })
  const [notice, setNotice] = useState<string | null>(null)
  const [editingAtt, setEditingAtt] = useState<PaAttachment | null>(null)
  const [previewAtt, setPreviewAtt] = useState<{ att: PaAttachment; url: string } | null>(null)

  useEffect(() => {
    return subscribeToMultipleResourceBuckets(
      ['pa_links_core', 'pa_links_aspect1'],
      setLinksByBucket,
    )
  }, [])

  const researchIndicator = PA_ASPECT_1_INDICATORS.find((ind) => ind.code === '1.6')
  const challengeDocs: PaAttachment[] = [
    ...PA_CHALLENGE.attachments,
    ...(researchIndicator?.attachments || []),
  ]

  const getUrl = (att: PaAttachment) => linksByBucket[att.bucket]?.[att.id] || att.url

  const handleOpenAtt = (att: PaAttachment) => {
    const savedUrl = getUrl(att)
    if (savedUrl) {
      setPreviewAtt({ att, url: savedUrl })
      return
    }
    if (isAdmin) {
      setEditingAtt(att)
      return
    }
    setNotice(`📄 ${att.title} — ครูผู้สอนกำลังแนบลิงก์เอกสาร Google Drive / PDF`)
  }

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow={`🎯 ส่วนที่ 2 • ประเด็นท้าทาย ว.PA (${PA_ROUND_META.title})`}
        title="ประเด็นท้าทาย ว.PA"
        description={PA_CHALLENGE.title}
        bgImage="/assets/images/kdc-hero-background2.png"
        stats={[
          { value: PA_CHALLENGE.expectedLevel, label: 'ระดับปฏิบัติที่คาดหวัง' },
          { value: 'ม.1', label: 'กลุ่มเป้าหมาย' },
          { value: 'หมวก 6 ใบ', label: 'เทคนิคการจัดการเรียนรู้' },
        ]}
      />

      {notice && (
        <div className="bento-sample-toast" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="ปิด">
            ✕
          </button>
        </div>
      )}

      {/* Main Challenge Overview Card */}
      <section className="bento-card pa-challenge-hero-card anim-rise anim-d2">
        <div className="pa-challenge-head">
          <span className="pa-pill-gold">ส่วนที่ 2 • ข้อตกลงในการพัฒนาที่เป็นประเด็นท้าทาย</span>
          <h2>{PA_CHALLENGE.title}</h2>
          <p className="pa-challenge-lead">{PA_CHALLENGE.description}</p>
        </div>

        <div className="pa-challenge-meta-grid">
          <div className="pa-info-tile">
            <span>กลุ่มเป้าหมาย</span>
            <strong>{PA_CHALLENGE.targetGroup}</strong>
          </div>
          <div className="pa-info-tile">
            <span>ผู้จัดทำข้อตกลง</span>
            <strong>
              {PA_PROFILE.fullName} (ตำแหน่ง {PA_PROFILE.position})
            </strong>
          </div>
          <div className="pa-info-tile">
            <span>ระดับการปฏิบัติที่คาดหวัง</span>
            <strong>{PA_CHALLENGE.expectedLevel} (ครู ไม่มีวิทยฐานะ)</strong>
          </div>
        </div>
      </section>

      {/* 2-Column Split: Methods & Expected Outcomes */}
      <section className="pa-challenge-split">
        <article className="bento-card pa-detail-panel anim-rise anim-card-1">
          <div className="pa-panel-header">
            <span className="pa-pill-purple">4 ขั้นตอนการดำเนินงาน</span>
            <h3>วิธีดำเนินการ</h3>
          </div>
          <ol className="pa-step-list">
            {PA_CHALLENGE.methods.map((step, idx) => (
              <li key={step}>
                <span className="pa-step-num">{idx + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="bento-card pa-detail-panel anim-rise anim-card-2">
          <div className="pa-panel-header">
            <span className="pa-pill-gold">ผลลัพธ์เชิงคุณภาพ &amp; ปริมาณ</span>
            <h3>ผลลัพธ์การเรียนรู้ที่คาดหวัง</h3>
          </div>
          <ul className="pa-outcome-list">
            {PA_CHALLENGE.expectedOutcomes.map((item) => (
              <li key={item}>
                <span className="pa-check-dot" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pa-inline-cta-row">
            <Link to="/aspects/aspect-1?ind=1.6" className="bento-btn-purple">
              ดูวิจัยในชั้นเรียน ม.5 (1.6) ›
            </Link>
            <Link to="/innovations" className="bento-btn-white">
              นวัตกรรม &amp; รางวัลเด่น
            </Link>
          </div>
        </article>
      </section>

      {/* Attached Evidence Documents for Challenge + Research */}
      <section className="bento-card pa-docs-panel anim-rise anim-d3" aria-label="เอกสารประเด็นท้าทายและวิจัยในชั้นเรียน">
        <div className="bento-section-top">
          <h2>📄 เอกสารประเด็นท้าทาย &amp; วิจัยในชั้นเรียนที่เกี่ยวข้อง</h2>
          <Link to="/documents">คลังเอกสารทั้งหมด ›</Link>
        </div>

        <div className="stage-plans-grid">
          {challengeDocs.map((att) => {
            const hasLink = Boolean(getUrl(att))
            return (
              <div
                key={att.id}
                role="button"
                tabIndex={0}
                className="bento-plan-card"
                onClick={() => handleOpenAtt(att)}
                onKeyDown={(e) => e.key === 'Enter' && handleOpenAtt(att)}
              >
                <div className="bento-plan-sheet" aria-hidden="true">
                  <span className="sheet-badge">{hasLink ? '✅ PDF' : 'PDF'}</span>
                  <div className="sheet-lines">
                    <span className="l1" />
                    <span className="l2" />
                    <span className="l3" />
                    <span className="l4" />
                  </div>
                </div>
                <div className="bento-plan-info">
                  <strong>{att.title}</strong>
                  <small>{att.caption}</small>
                  <div className="bento-plan-foot">
                    <span>{hasLink ? 'พร้อมเปิดอ่าน / โหลด' : 'รอแนบลิงก์ Drive'}</span>
                    <div className="kdc-foot-actions">
                      {isAdmin && (
                        <button
                          type="button"
                          className="kdc-inline-edit-link-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            setEditingAtt(att)
                          }}
                        >
                          ✏️ แก้ลิงก์ PDF / Drive
                        </button>
                      )}
                      <em>{hasLink ? 'เปิดดู PDF ›' : 'รายละเอียด ›'}</em>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {!hideExtraBlocks && <PageExtraBlocks pageId="pa_builtin_challenge" />}

      <ResourceLinkEditorModal
        isOpen={Boolean(editingAtt)}
        itemTitle={editingAtt?.title || ''}
        itemCategory="ประเด็นท้าทาย ว.PA / วิจัยในชั้นเรียน"
        initialUrl={editingAtt ? getUrl(editingAtt) : ''}
        onClose={() => setEditingAtt(null)}
        onSave={async (nextUrl) => {
          if (!editingAtt) return
          const currentMap = linksByBucket[editingAtt.bucket] || {}
          const updated = await saveResourceLink(
            editingAtt.bucket,
            currentMap,
            editingAtt.id,
            nextUrl,
            user?.email || 'paopornpimon@gmail.com',
          )
          setLinksByBucket((prev) => ({ ...prev, [editingAtt.bucket]: updated }))
          setNotice(
            nextUrl
              ? `✅ บันทึกลิงก์ "${editingAtt.title}" เรียบร้อยแล้ว!`
              : `🗑️ ลบลิงก์ "${editingAtt.title}" แล้ว`,
          )
        }}
      />

      <ResourcePreviewModal
        isOpen={Boolean(previewAtt)}
        title={previewAtt?.att.title || ''}
        subtitle={previewAtt?.att.caption}
        rawUrl={previewAtt?.url || ''}
        onClose={() => setPreviewAtt(null)}
        onEdit={
          isAdmin && previewAtt
            ? () => {
                const target = previewAtt.att
                setPreviewAtt(null)
                setEditingAtt(target)
              }
            : undefined
        }
      />
    </main>
  )
}

export default LessonsPage
