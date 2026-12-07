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
  PA_ALL_DOCUMENTS,
  PA_DOCUMENT_GROUPS,
  PA_ROUND_META,
  type PaDocumentCatalogItem,
  type PaLinkBucketId,
} from '../data/paData'
import {
  saveResourceLink,
  subscribeToMultipleResourceBuckets,
  type ResourceLinkMap,
} from '../services/resourceLinkService'

function DownloadsPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  const { isAdmin, user } = useAuth()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [group, setGroup] = useState<string>('all')
  const [notice, setNotice] = useState<string | null>(null)
  const [linksByBucket, setLinksByBucket] = useState<Record<PaLinkBucketId, ResourceLinkMap>>({
    pa_links_core: {},
    pa_links_aspect1: {},
    pa_links_aspect2: {},
    pa_links_aspect3: {},
  })
  const [editingItem, setEditingItem] = useState<PaDocumentCatalogItem | null>(null)
  const [previewItem, setPreviewItem] = useState<{
    item: PaDocumentCatalogItem
    url: string
  } | null>(null)

  useEffect(() => {
    return subscribeToMultipleResourceBuckets(
      ['pa_links_core', 'pa_links_aspect1', 'pa_links_aspect2', 'pa_links_aspect3'],
      setLinksByBucket,
    )
  }, [])

  const getUrl = (item: PaDocumentCatalogItem) =>
    linksByBucket[item.bucket]?.[item.id] || item.defaultUrl || ''

  const linkedCount = useMemo(
    () => PA_ALL_DOCUMENTS.filter((item) => Boolean(getUrl(item))).length,
    [linksByBucket],
  )

  const filteredDocuments = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('th')
    return PA_ALL_DOCUMENTS.filter((item) => {
      const matchesGroup = group === 'all' || item.group === group
      const matchesQuery =
        !normalizedQuery ||
        [item.title, item.caption, item.groupLabel, item.indicatorCode || '', item.type]
          .join(' ')
          .toLocaleLowerCase('th')
          .includes(normalizedQuery)
      return matchesGroup && matchesQuery
    })
  }, [group, query])

  const handleCardClick = (item: PaDocumentCatalogItem) => {
    const savedUrl = getUrl(item)
    if (savedUrl) {
      setPreviewItem({ item, url: savedUrl })
      return
    }
    if (isAdmin) {
      setEditingItem(item)
      return
    }
    setNotice(`📄 ${item.title} (${item.indicatorCode || item.groupLabel}) — ครูผู้สอนกำลังอัปโหลดลิงก์เอกสารนี้`)
  }

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow={`📄 คลังเอกสาร ว.PA • ${PA_ROUND_META.title}`}
        title="คลังเอกสาร PA / SAR"
        description="รวบรวมเอกสารข้อตกลง PA บันทึกข้อความ รายงาน SAR คำสั่งสอน วิจัยในชั้นเรียน โครงการ และเกียรติบัตรครบทุกตัวชี้วัด เปิดอ่านบนหน้าเว็บได้ทันที"
        bgImage="/assets/images/banner-library.png"
        stats={[
          { value: PA_ALL_DOCUMENTS.length, label: 'เอกสารทั้งหมด' },
          { value: linkedCount, label: 'แนบลิงก์แล้ว' },
          { value: 'PDF / Drive', label: 'เปิดอ่านทันที' },
        ]}
      />

      <section className="bento-card sub-bento-toolbar anim-rise anim-d2" aria-label="ตัวกรองเอกสาร ว.PA">
        <div className="sub-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            placeholder="ค้นหาชื่อเอกสาร เช่น SAR, คำสั่ง, วิจัย, SDQ, ID Plan, PLC, เกียรติบัตร..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="sub-pill-tabs" role="tablist" aria-label="หมวดเอกสาร">
          {PA_DOCUMENT_GROUPS.map((g) => (
            <button
              key={g.value}
              type="button"
              className={group === g.value ? 'active' : ''}
              onClick={() => setGroup(g.value)}
            >
              {g.label}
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

      {filteredDocuments.length > 0 ? (
        <section className="sub-downloads-grid" aria-label="รายการเอกสาร ว.PA">
          {filteredDocuments.map((item, idx) => {
            const accent =
              item.group === 'core'
                ? 'purple'
                : item.group === 'aspect1'
                  ? 'pink'
                  : item.group === 'aspect2'
                    ? 'blue'
                    : item.group === 'aspect3'
                      ? 'orange'
                      : 'green'
            const hasLink = Boolean(getUrl(item))
            return (
              <div
                role="button"
                tabIndex={0}
                className={`bento-card bento-course-card course-card-rich course-btn-reset anim-rise ${accent}`}
                style={{ animationDelay: `${80 + (idx % 6) * 45}ms` }}
                key={item.id}
                onClick={() => handleCardClick(item)}
                onKeyDown={(e) => e.key === 'Enter' && handleCardClick(item)}
              >
                <div className="course-rich-banner">
                  <div className="course-rich-banner-top">
                    <span className="course-rich-cat">{item.indicatorCode || item.groupLabel}</span>
                    <span className="course-rich-code">
                      {hasLink ? '✅ ' : ''}
                      {item.type.toUpperCase()}
                    </span>
                  </div>
                  <div className="course-rich-title-row">
                    <span className="course-rich-symbol" aria-hidden="true">
                      {item.type === 'pdf' ? '📄' : item.type === 'image' ? '🖼️' : '🔗'}
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                </div>
                <div className="course-rich-body">
                  <p>{item.caption}</p>
                </div>
                <div className="bento-course-foot">
                  <span>{hasLink ? 'พร้อมเปิดอ่าน / โหลด' : item.groupLabel}</span>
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
                    <strong>{hasLink ? 'เปิดอ่าน ›' : 'ดูรายละเอียด ›'}</strong>
                  </div>
                </div>
              </div>
            )
          })}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบเอกสารที่ค้นหา</strong>
          <p>ลองเลือกหมวดเอกสารอื่นหรือเปลี่ยนคำค้นหา</p>
        </div>
      )}

      {!hideExtraBlocks && <PageExtraBlocks pageId="pa_builtin_documents" />}

      <ResourceLinkEditorModal
        isOpen={Boolean(editingItem)}
        itemTitle={editingItem?.title || ''}
        itemCategory={
          editingItem
            ? `${editingItem.groupLabel} • ${editingItem.indicatorCode || editingItem.type.toUpperCase()}`
            : undefined
        }
        initialUrl={editingItem ? getUrl(editingItem) : ''}
        onClose={() => setEditingItem(null)}
        onSave={async (nextUrl) => {
          if (!editingItem) return
          const currentMap = linksByBucket[editingItem.bucket] || {}
          const updated = await saveResourceLink(
            editingItem.bucket,
            currentMap,
            editingItem.id,
            nextUrl,
            user?.email || 'paopornpimon@gmail.com',
          )
          setLinksByBucket((prev) => ({ ...prev, [editingItem.bucket]: updated }))
          setNotice(
            nextUrl
              ? `✅ บันทึกลิงก์ไฟล์ "${editingItem.title}" เรียบร้อยแล้ว!`
              : `🗑️ ลบลิงก์ไฟล์ "${editingItem.title}" แล้ว`,
          )
        }}
      />

      <ResourcePreviewModal
        isOpen={Boolean(previewItem)}
        title={previewItem?.item.title || ''}
        subtitle={
          previewItem
            ? `${previewItem.item.groupLabel} • ${previewItem.item.indicatorCode || ''}`
            : undefined
        }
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

export default DownloadsPage
