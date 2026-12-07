import type { MediaBlockData } from '../../../types/editor'

type MediaBlockViewProps = {
  data: MediaBlockData
  isEditMode?: boolean
}

export function MediaBlockView({ data }: MediaBlockViewProps) {
  const hasUrl = Boolean(data.embedUrl || data.rawUrl)
  const targetUrl = data.embedUrl || data.rawUrl

  const isSlides =
    data.mediaType === 'slides' || (targetUrl && targetUrl.includes('docs.google.com/presentation'))
  const badgeLabel = isSlides ? '📊 Google Slides สไลด์การสอน' : '🎬 วิดีโอบทเรียน (YouTube)'

  return (
    <section className="editor-media-block">
      <div className="editor-block-header-text">
        <div className={`editor-media-badge ${isSlides ? 'badge-slides' : 'badge-video'}`}>
          <span>{badgeLabel}</span>
        </div>
        <h2 className="editor-block-title">{data.title || 'สื่อมัลติมีเดียประกอบบทเรียน'}</h2>
        {data.description && <p className="editor-block-desc">{data.description}</p>}
      </div>

      {hasUrl ? (
        <div className={`editor-media-aspect ${data.aspectRatio === '4/3' ? 'aspect-4-3' : 'aspect-16-9'}`}>
          <iframe
            src={targetUrl}
            title={data.title || 'Media player'}
            className="editor-media-iframe"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      ) : (
        <div className="editor-empty-placeholder">
          <span className="placeholder-icon">{isSlides ? '📊' : '🎬'}</span>
          <h3>ยังไม่ได้ระบุลิงก์วิดีโอหรือสไลด์</h3>
          <p>กรุณากดปุ่ม <strong>⚙ ตั้งค่า</strong> เพื่อวางลิงก์ YouTube หรือ Google Slides ระบบจะสร้างหน้าต่างสำหรับเล่นสื่อให้อัตโนมัติ</p>
        </div>
      )}
    </section>
  )
}
