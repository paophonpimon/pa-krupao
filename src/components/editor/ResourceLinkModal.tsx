import { useEffect, useState } from 'react'
import {
  extractGoogleDriveFileId,
  toSmartDownloadUrl,
  toSmartPreviewUrl,
} from '../../services/resourceLinkService'

type ResourceLinkEditorModalProps = {
  isOpen: boolean
  itemTitle: string
  itemCategory?: string
  initialUrl: string
  onClose: () => void
  onSave: (url: string) => Promise<void> | void
}

export function ResourceLinkEditorModal({
  isOpen,
  itemTitle,
  itemCategory,
  initialUrl,
  onClose,
  onSave,
}: ResourceLinkEditorModalProps) {
  const [url, setUrl] = useState(initialUrl)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setUrl(initialUrl)
    setError(null)
  }, [initialUrl, isOpen])

  if (!isOpen) return null

  const trimmed = url.trim()
  const previewUrl = toSmartPreviewUrl(trimmed)
  const isDrive = Boolean(extractGoogleDriveFileId(trimmed))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      await onSave(trimmed)
      onClose()
    } catch (err: unknown) {
      const msg = (err as { message?: string })?.message || 'ไม่สามารถบันทึกลิงก์ได้ กรุณาลองใหม่'
      setError(msg)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="kdc-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="kdc-link-modal" onClick={(e) => e.stopPropagation()}>
        <div className="kdc-link-modal-head">
          <div>
            <span className="kdc-link-modal-kicker">✏️ แก้ไขลิงก์ไฟล์ PDF / Google Drive</span>
            <h3>{itemTitle}</h3>
            {itemCategory && <small>{itemCategory}</small>}
          </div>
          <button type="button" className="kdc-modal-x" onClick={onClose} aria-label="ปิด">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="kdc-link-modal-body">
          <label className="kdc-link-label">
            <span>วางลิงก์แชร์ Google Drive, ไฟล์ PDF, YouTube, Slides, Canva หรือ Google Forms</span>
            <input
              type="url"
              placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              data-keep-arabic="true"
              autoFocus
            />
          </label>

          <div className="kdc-link-hint">
            💡 <strong>สำหรับ Google Drive:</strong> ตั้งค่าการแชร์เป็น <em>"ทุกคนที่มีลิงก์ (Anyone with the link)"</em> แล้ววางลิงก์แชร์ได้เลย ระบบจะแปลงเป็นหน้าต่างอ่าน PDF และปุ่มดาวน์โหลดให้อัตโนมัติ
          </div>

          {trimmed && (
            <div className="kdc-link-preview-box">
              <div className="kdc-link-preview-bar">
                <span>
                  {isDrive ? '✅ ตรวจพบลิงก์ Google Drive (แปลงเป็นพรีวิวอัตโนมัติ)' : '🔗 ตัวอย่างการเปิดลิงก์'}
                </span>
                <a href={trimmed} target="_blank" rel="noopener noreferrer">
                  ทดสอบเปิดแท็บใหม่ ↗
                </a>
              </div>
              <iframe
                src={previewUrl}
                title={`ตัวอย่าง ${itemTitle}`}
                className="kdc-link-preview-frame"
                allow="autoplay; fullscreen"
              />
            </div>
          )}

          {error && <div className="kdc-link-error">⚠️ {error}</div>}

          <div className="kdc-link-modal-actions">
            {initialUrl && (
              <button
                type="button"
                className="kdc-btn-danger-ghost"
                disabled={saving}
                onClick={async () => {
                  setSaving(true)
                  try {
                    await onSave('')
                    onClose()
                  } finally {
                    setSaving(false)
                  }
                }}
              >
                🗑️ ลบลิงก์
              </button>
            )}
            <div className="kdc-link-actions-right">
              <button type="button" className="kdc-btn-ghost" onClick={onClose} disabled={saving}>
                ยกเลิก
              </button>
              <button type="submit" className="kdc-btn-primary" disabled={saving}>
                {saving ? '⏳ กำลังบันทึก...' : '💾 บันทึกลิงก์ขึ้นเว็บทันที'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

type ResourcePreviewModalProps = {
  isOpen: boolean
  title: string
  subtitle?: string
  rawUrl: string
  onClose: () => void
  onEdit?: () => void
}

export function ResourcePreviewModal({
  isOpen,
  title,
  subtitle,
  rawUrl,
  onClose,
  onEdit,
}: ResourcePreviewModalProps) {
  if (!isOpen || !rawUrl) return null

  const previewUrl = toSmartPreviewUrl(rawUrl)
  const downloadUrl = toSmartDownloadUrl(rawUrl)
  const isDrive = Boolean(extractGoogleDriveFileId(rawUrl))

  return (
    <div className="kdc-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="kdc-preview-modal" onClick={(e) => e.stopPropagation()}>
        <div className="kdc-link-modal-head">
          <div>
            <span className="kdc-link-modal-kicker">📄 เปิดอ่านเอกสาร / สื่อการเรียนรู้</span>
            <h3>{title}</h3>
            {subtitle && <small>{subtitle}</small>}
          </div>
          <div className="kdc-preview-head-actions">
            {onEdit && (
              <button type="button" className="kdc-btn-edit-pill" onClick={onEdit}>
                ✏️ แก้ลิงก์
              </button>
            )}
            <a
              href={rawUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kdc-btn-ghost"
            >
              เปิดแท็บใหม่ ↗
            </a>
            {isDrive && (
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kdc-btn-primary"
              >
                ⬇ ดาวน์โหลด
              </a>
            )}
            <button type="button" className="kdc-modal-x" onClick={onClose} aria-label="ปิด">
              ✕
            </button>
          </div>
        </div>

        <div className="kdc-preview-stage">
          <iframe
            src={previewUrl}
            title={title}
            className="kdc-preview-iframe"
            allow="autoplay; fullscreen"
          />
        </div>
      </div>
    </div>
  )
}
