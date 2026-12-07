import type { PdfBlockData } from '../../../types/editor'

type PdfBlockViewProps = {
  data: PdfBlockData
  isEditMode?: boolean
}

export function PdfBlockView({ data }: PdfBlockViewProps) {
  const hasUrl = Boolean(data.embedUrl || data.rawUrl)
  const targetUrl = data.embedUrl || data.rawUrl

  return (
    <section className="editor-pdf-block">
      <div className="editor-block-header-text">
        <div className="editor-pdf-badge">
          <span className="pdf-icon">📄</span>
          <span>เอกสาร PDF (Google Drive)</span>
        </div>
        <h2 className="editor-block-title">{data.title || 'เอกสารประกอบการเรียน'}</h2>
        {data.description && <p className="editor-block-desc">{data.description}</p>}
      </div>

      {hasUrl ? (
        <div className="editor-pdf-frame-wrapper" style={{ height: `${data.height || 560}px` }}>
          <iframe
            src={targetUrl}
            title={data.title || 'PDF Document'}
            className="editor-pdf-iframe"
            allow="autoplay"
            loading="lazy"
          />
          <div className="editor-pdf-footer">
            <span className="pdf-status-text">
              แสดงผ่าน Google Drive Viewer
            </span>
            <a
              href={data.rawUrl || targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editor-open-link-btn"
            >
              เปิดในหน้าต่างใหม่ ↗
            </a>
          </div>
        </div>
      ) : (
        <div className="editor-empty-placeholder">
          <span className="placeholder-icon">📄</span>
          <h3>ยังไม่ได้ระบุลิงก์ Google Drive PDF</h3>
          <p>กรุณากดปุ่ม <strong>⚙ ตั้งค่า</strong> เพื่อวางลิงก์แชร์จาก Google Drive ระบบจะแปลงเป็น URL แสดงผลให้อัตโนมัติ</p>
        </div>
      )}
    </section>
  )
}
