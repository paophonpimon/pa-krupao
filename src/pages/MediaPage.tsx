import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'
import {
  ResourceLinkEditorModal,
  ResourcePreviewModal,
} from '../components/editor/ResourceLinkModal'
import { useAuth } from '../context/AuthContext'
import {
  PA_INNOVATIONS,
  PA_INNOVATION_CATEGORIES,
  type PaInnovationItem,
  type PaLinkBucketId,
} from '../data/paData'
import {
  saveResourceLink,
  subscribeToMultipleResourceBuckets,
  type ResourceLinkMap,
} from '../services/resourceLinkService'

function MediaPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  const { isAdmin, user } = useAuth()
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') ?? 'all'
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const [linksByBucket, setLinksByBucket] = useState<Record<PaLinkBucketId, ResourceLinkMap>>({
    pa_links_core: {},
    pa_links_aspect1: {},
    pa_links_aspect2: {},
    pa_links_aspect3: {},
  })
  const [editingItem, setEditingItem] = useState<PaInnovationItem | null>(null)
  const [previewItem, setPreviewItem] = useState<{ item: PaInnovationItem; url: string } | null>(
    null,
  )

  useEffect(() => {
    return subscribeToMultipleResourceBuckets(
      ['pa_links_core', 'pa_links_aspect1', 'pa_links_aspect3'],
      setLinksByBucket,
    )
  }, [])

  const getUrl = (item: PaInnovationItem) => linksByBucket[item.bucket]?.[item.attachmentId] || ''

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('th')
    return PA_INNOVATIONS.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category
      const matchesQuery =
        !normalizedQuery ||
        [item.title, item.subtitle, item.description, item.badge, item.categoryLabel]
          .join(' ')
          .toLocaleLowerCase('th')
          .includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  const handleCardClick = (item: PaInnovationItem) => {
    const savedUrl = getUrl(item)
    if (savedUrl) {
      setPreviewItem({ item, url: savedUrl })
      return
    }
    if (isAdmin) {
      setEditingItem(item)
      return
    }
    setNotice(`🏆 ${item.title} (${item.badge}) — ครูผู้สอนกำลังแนบลิงก์หลักฐาน/เกียรติบัตร`)
  }

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow="🏆 ผลงานที่ภาคภูมิใจ • นวัตกรรม & วิจัย"
        title="นวัตกรรม & รางวัลเด่น"
        description="รวมผลงาน Best Practices นวัตกรรมห้องสมุดพูดได้ วิจัยในชั้นเรียน ม.5 รางวัลครูสอนดี เกียรติบัตร สพฐ. และความสำเร็จของนักเรียน"
        bgImage="/assets/images/banner-media.png"
        stats={[
          { value: PA_INNOVATIONS.length, label: 'ผลงาน/รางวัลเด่น' },
          { value: 'ชนะเลิศ', label: 'Best Practices' },
          { value: '4,000 บ.', label: 'ทุนการศึกษานักเรียน' },
        ]}
      />

      <section className="bento-card sub-bento-toolbar anim-rise anim-d2" aria-label="ตัวกรองนวัตกรรมและรางวัล">
        <div className="sub-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            placeholder="ค้นหาชื่อนวัตกรรม งานวิจัย รางวัล หรือเกียรติบัตร..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="sub-pill-tabs" role="tablist" aria-label="กรองตามหมวดหมู่">
          {PA_INNOVATION_CATEGORIES.map((item) => (
            <button
              key={item.value}
              type="button"
              className={category === item.value ? 'active' : ''}
              onClick={() => setCategory(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {notice && (
        <div className="bento-sample-toast" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="ปิด">
            ✕
          </button>
        </div>
      )}

      {filteredItems.length > 0 ? (
        <section className="sub-media-grid" aria-label="รายการนวัตกรรม วิจัย และรางวัล">
          {filteredItems.map((item, idx) => {
            const hasLink = Boolean(getUrl(item))
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                className={`bento-card bento-course-card course-card-rich course-btn-reset anim-rise ${item.accent}`}
                style={{ animationDelay: `${100 + (idx % 6) * 50}ms` }}
                onClick={() => handleCardClick(item)}
                onKeyDown={(e) => e.key === 'Enter' && handleCardClick(item)}
              >
                <div className="course-rich-banner">
                  <div className="course-rich-banner-top">
                    <span className="course-rich-cat">
                      {hasLink ? '✅ ' : ''}
                      {item.categoryLabel}
                    </span>
                    <span className="course-rich-code">{item.badge}</span>
                  </div>
                  <div className="course-rich-title-row">
                    <span className="course-rich-symbol" aria-hidden="true">
                      {item.category === 'innovation'
                        ? '💡'
                        : item.category === 'research'
                          ? '🔬'
                          : item.category === 'award'
                            ? '🏅'
                            : '🌟'}
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                </div>
                <div className="course-rich-body">
                  <p>{item.description}</p>
                </div>
                <div className="bento-course-foot">
                  <span>{hasLink ? 'พร้อมเปิดดูหลักฐาน' : item.subtitle}</span>
                  <div className="kdc-foot-actions">
                    {isAdmin && (
                      <button
                        type="button"
                        className="kdc-inline-edit-link-btn"
                        onClick={(e) => {
                          e.stopPropagation()
                          setEditingItem(item)
                        }}
                      >
                        ✏️ แก้ลิงก์ PDF / Drive
                      </button>
                    )}
                    <strong>{hasLink ? 'เปิดดู ›' : 'รายละเอียด ›'}</strong>
                  </div>
                </div>
              </div>
            )
          })}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบผลงานที่ตรงกับตัวกรอง</strong>
          <p>ลองเลือกหมวดหมู่อื่นหรือล้างคำค้นหา</p>
        </div>
      )}

      {!hideExtraBlocks && <PageExtraBlocks pageId="pa_builtin_innovations" />}

      <ResourceLinkEditorModal
        isOpen={Boolean(editingItem)}
        itemTitle={editingItem?.title || ''}
        itemCategory={editingItem ? `${editingItem.categoryLabel} • ${editingItem.badge}` : undefined}
        initialUrl={editingItem ? getUrl(editingItem) : ''}
        onClose={() => setEditingItem(null)}
        onSave={async (nextUrl) => {
          if (!editingItem) return
          const currentMap = linksByBucket[editingItem.bucket] || {}
          const updated = await saveResourceLink(
            editingItem.bucket,
            currentMap,
            editingItem.attachmentId,
            nextUrl,
            user?.email || 'paopornpimon@gmail.com',
          )
          setLinksByBucket((prev) => ({ ...prev, [editingItem.bucket]: updated }))
          setNotice(
            nextUrl
              ? `✅ บันทึกลิงก์ "${editingItem.title}" เรียบร้อยแล้ว!`
              : `🗑️ ลบลิงก์ "${editingItem.title}" แล้ว`,
          )
        }}
      />

      <ResourcePreviewModal
        isOpen={Boolean(previewItem)}
        title={previewItem?.item.title || ''}
        subtitle={previewItem?.item.subtitle}
        rawUrl={previewItem?.url || ''}
        onClose={() => setPreviewItem(null)}
        onEdit={
          isAdmin && previewItem
            ? () => {
                const target = previewItem.item
                setPreviewItem(null)
                setEditingItem(target)
              }
            : undefined
        }
      />
    </main>
  )
}

export default MediaPage
