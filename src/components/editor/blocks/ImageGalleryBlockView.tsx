import { useState } from 'react'
import type { ImageGalleryBlockData } from '../../../types/editor'
import { convertGoogleDriveImageUrl } from '../../../utils/embedHelpers'

type Props = {
  data: ImageGalleryBlockData
  isEditMode?: boolean
}

export function ImageGalleryBlockView({ data }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxUrl, setLightboxUrl] = useState<{ url: string; title: string } | null>(null)
  const images = data.images || []

  if (images.length === 0) {
    return (
      <section className="studio-block-card studio-empty-block">
        <span>🖼️</span>
        <strong>บล็อกรูปภาพ / ภาพสไลด์ยังไม่มีรูป</strong>
        <p>กดปุ่มตั้งค่า (⚙️) เพื่อวางลิงก์รูปภาพจาก Google Drive หรือ URL</p>
      </section>
    )
  }

  const safeIdx = Math.min(activeIndex, images.length - 1)
  const current = images[safeIdx]

  return (
    <section className="studio-block-card studio-gallery-block">
      {(data.title || data.subtitle) && (
        <header className="studio-block-head">
          {data.title && <h2>🖼️ {data.title}</h2>}
          {data.subtitle && <p>{data.subtitle}</p>}
        </header>
      )}

      {data.layout === 'carousel' ? (
        <div className="studio-carousel-wrap">
          <div className="bento-slider-stage">
            <img
              src={convertGoogleDriveImageUrl(current.imageUrl)}
              alt={current.title || 'ภาพสไลด์'}
              className="bento-slider-img"
              style={{ cursor: 'zoom-in' }}
              onClick={() =>
                setLightboxUrl({
                  url: convertGoogleDriveImageUrl(current.imageUrl),
                  title: current.title,
                })
              }
            />
            <div className="bento-slider-caption">
              <div>
                {current.title && <strong>{current.title}</strong>}
                {current.caption && <span>{current.caption}</span>}
              </div>
              {images.length > 1 && (
                <div className="bento-slider-controls">
                  <button
                    type="button"
                    className="bento-slider-btn"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
                    aria-label="ภาพก่อนหน้า"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="bento-slider-btn"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                    aria-label="ภาพถัดไป"
                  >
                    ›
                  </button>
                </div>
              )}
            </div>
          </div>

          {images.length > 1 && (
            <div className="bento-slider-dots">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  className={`bento-slider-dot${idx === safeIdx ? ' active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`ภาพที่ ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className={`studio-photo-grid cols-${data.columns || 3}`}>
          {images.map((img) => {
            const resolved = convertGoogleDriveImageUrl(img.imageUrl)
            return (
              <figure
                key={img.id}
                className="studio-photo-tile"
                onClick={() => setLightboxUrl({ url: resolved, title: img.title })}
              >
                <img src={resolved} alt={img.title || 'รูปภาพ'} loading="lazy" />
                {(img.title || img.caption) && (
                  <figcaption>
                    {img.title && <strong>{img.title}</strong>}
                    {img.caption && <small>{img.caption}</small>}
                  </figcaption>
                )}
              </figure>
            )
          })}
        </div>
      )}

      {lightboxUrl && (
        <div
          className="studio-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxUrl(null)}
        >
          <div className="studio-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="studio-lightbox-close"
              onClick={() => setLightboxUrl(null)}
              aria-label="ปิด"
            >
              ✕
            </button>
            <img src={lightboxUrl.url} alt={lightboxUrl.title} />
            {lightboxUrl.title && <p>{lightboxUrl.title}</p>}
          </div>
        </div>
      )}
    </section>
  )
}
