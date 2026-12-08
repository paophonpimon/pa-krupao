import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { PA_CORE_DOCUMENTS, type PaAttachment } from '../../data/paData'
import {
  saveResourceLink,
  subscribeToResourceLinks,
  type ResourceLinkMap,
} from '../../services/resourceLinkService'
import { convertGoogleDriveImageUrl } from '../../utils/embedHelpers'
import { ScrollReveal } from '../cinematic/ScrollReveal'
import {
  ResourceLinkEditorModal,
  ResourcePreviewModal,
} from '../editor/ResourceLinkModal'

const DEFAULT_COVER_BY_ID: Record<string, string> = {
  'doc-pa': '/assets/images/pa-docs/cover-pa.jpg',
  'doc-memo': '/assets/images/pa-docs/cover-memo-sar.png',
  'doc-sar': '/assets/images/pa-docs/cover-pa.jpg',
}

type EditModeTarget = {
  kind: 'pdf' | 'cover'
  doc: PaAttachment
  key: string
  label: string
  initialUrl: string
}

export function PaCoreDocsCoverSection() {
  const { isAdmin, user } = useAuth()
  const [coreLinks, setCoreLinks] = useState<ResourceLinkMap>({})
  const [notice, setNotice] = useState<string | null>(null)
  const [editTarget, setEditTarget] = useState<EditModeTarget | null>(null)
  const [previewDoc, setPreviewDoc] = useState<{ doc: PaAttachment; url: string } | null>(null)

  useEffect(() => {
    return subscribeToResourceLinks('pa_links_core', setCoreLinks)
  }, [])

  const getPdfUrl = (doc: PaAttachment) => coreLinks[doc.id] || doc.url || ''

  const getCoverSrc = (doc: PaAttachment) => {
    const customCover = coreLinks[`cover-${doc.id}`]
    if (customCover) return convertGoogleDriveImageUrl(customCover)
    return DEFAULT_COVER_BY_ID[doc.id] || '/assets/images/pa-docs/cover-pa.jpg'
  }

  const handleOpenDoc = (doc: PaAttachment) => {
    const pdfUrl = getPdfUrl(doc)
    if (pdfUrl) {
      setPreviewDoc({ doc, url: pdfUrl })
      return
    }
    if (isAdmin) {
      setEditTarget({
        kind: 'pdf',
        doc,
        key: doc.id,
        label: `ลิงก์ไฟล์ PDF • ${doc.title}`,
        initialUrl: '',
      })
      return
    }
    setNotice(`📄 ${doc.title} — ครูผู้สอนกำลังแนบลิงก์ไฟล์ PDF`)
  }

  return (
    <section
      id="pa-core-documents"
      className="pa-coredocs-section"
      aria-labelledby="pa-coredocs-heading"
    >
      <ScrollReveal y={26} duration={0.72}>
        <div className="pa-coredocs-card bento-card">
          <div className="pa-coredocs-header">
            <span className="pa-pill-gold">เอกสารหลักประจำรอบการประเมิน</span>
            <h2 id="pa-coredocs-heading">
              ข้อตกลงในการปฏิบัติงาน (PA) และรายงานผลการปฏิบัติงาน (SAR)
            </h2>
            <p>คลิกที่เอกสารเพื่อเปิดอ่านไฟล์ PDF บนหน้าเว็บได้ทันที</p>
          </div>

          {notice && (
            <div className="bento-sample-toast" role="status" style={{ marginBottom: 18 }}>
              <span>{notice}</span>
              <button type="button" onClick={() => setNotice(null)} aria-label="ปิด">
                ✕
              </button>
            </div>
          )}

          <div className="pa-coredocs-cover-grid">
            {PA_CORE_DOCUMENTS.map((doc, idx) => {
              const pdfUrl = getPdfUrl(doc)
              const hasPdf = Boolean(pdfUrl)
              const coverSrc = getCoverSrc(doc)

              return (
                <article key={doc.id} className="pa-doc-showcase-tile">
                  <div className="pa-doc-tile-head">
                    <span className="pa-doc-tile-num">0{idx + 1}</span>
                    <h3>{doc.title}</h3>
                  </div>

                  <div
                    role="button"
                    tabIndex={0}
                    className="pa-doc-gallery-mat"
                    onClick={() => handleOpenDoc(doc)}
                    onKeyDown={(e) => e.key === 'Enter' && handleOpenDoc(doc)}
                    aria-label={`เปิดอ่านไฟล์ PDF ${doc.title}`}
                  >
                    <img
                      src={coverSrc}
                      alt={doc.title}
                      loading="lazy"
                      className="pa-doc-paper-sheet"
                    />
                  </div>

                  <div className="pa-doc-tile-foot">
                    <button
                      type="button"
                      className={`pa-doc-open-btn${hasPdf ? ' is-ready' : ''}`}
                      onClick={() => handleOpenDoc(doc)}
                    >
                      {hasPdf ? 'เปิดอ่านเอกสาร PDF ›' : 'รอแนบไฟล์ PDF'}
                    </button>

                    {isAdmin && (
                      <div className="pa-doc-admin-bar">
                        <button
                          type="button"
                          className="kdc-inline-edit-link-btn"
                          onClick={() =>
                            setEditTarget({
                              kind: 'pdf',
                              doc,
                              key: doc.id,
                              label: `ลิงก์ไฟล์ PDF • ${doc.title}`,
                              initialUrl: pdfUrl,
                            })
                          }
                        >
                          ✏️ แก้ลิงก์ PDF
                        </button>
                        <button
                          type="button"
                          className="kdc-inline-edit-link-btn"
                          onClick={() =>
                            setEditTarget({
                              kind: 'cover',
                              doc,
                              key: `cover-${doc.id}`,
                              label: `รูปหน้าปก • ${doc.title}`,
                              initialUrl: coreLinks[`cover-${doc.id}`] || '',
                            })
                          }
                        >
                          🖼️ เปลี่ยนรูปปก
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </ScrollReveal>

      <ResourceLinkEditorModal
        isOpen={Boolean(editTarget)}
        itemTitle={editTarget?.label || ''}
        itemCategory={
          editTarget?.kind === 'cover'
            ? 'วางลิงก์รูปภาพ Google Drive หรือ URL รูปภาพหน้าปก'
            : 'วางลิงก์ไฟล์ PDF จาก Google Drive (เช่น https://drive.google.com/file/d/.../view)'
        }
        initialUrl={editTarget?.initialUrl || ''}
        onClose={() => setEditTarget(null)}
        onSave={async (nextUrl) => {
          if (!editTarget) return
          const updated = await saveResourceLink(
            'pa_links_core',
            coreLinks,
            editTarget.key,
            nextUrl,
            user?.email || 'paopornpimon@gmail.com',
          )
          setCoreLinks(updated)
          setNotice(
            nextUrl
              ? `✅ บันทึก "${editTarget.label}" เรียบร้อยแล้ว!`
              : `🗑️ ลบลิงก์ "${editTarget.label}" แล้ว`,
          )
        }}
      />

      <ResourcePreviewModal
        isOpen={Boolean(previewDoc)}
        title={previewDoc?.doc.title || ''}
        subtitle={previewDoc?.doc.caption}
        rawUrl={previewDoc?.url || ''}
        onClose={() => setPreviewDoc(null)}
        onEdit={
          isAdmin && previewDoc
            ? () => {
                const target = previewDoc.doc
                const currentUrl = previewDoc.url
                setPreviewDoc(null)
                setEditTarget({
                  kind: 'pdf',
                  doc: target,
                  key: target.id,
                  label: `ลิงก์ไฟล์ PDF • ${target.title}`,
                  initialUrl: currentUrl,
                })
              }
            : undefined
        }
      />
    </section>
  )
}
