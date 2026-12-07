import { Link } from 'react-router-dom'
import type { RichTextBlockData } from '../../../types/editor'

type Props = {
  data: RichTextBlockData
  isEditMode?: boolean
}

export function RichTextBlockView({ data, isEditMode }: Props) {
  const paragraphs = (data.body || '').split('\n').filter((line) => line.trim().length > 0)
  const isExternal = data.ctaLink?.startsWith('http')

  return (
    <section className={`studio-block-card studio-richtext style-${data.style || 'clean'} align-${data.align || 'left'}`}>
      {data.eyebrow && <span className="studio-rt-eyebrow">{data.eyebrow}</span>}
      {data.heading && <h2 className="studio-rt-heading">{data.heading}</h2>}
      <div className="studio-rt-body">
        {paragraphs.length > 0 ? (
          paragraphs.map((line, i) => <p key={i}>{line}</p>)
        ) : (
          <p className="studio-muted-hint">เพิ่มข้อความหรือรายละเอียดเนื้อหาในบล็อกนี้...</p>
        )}
      </div>
      {data.ctaText && data.ctaLink && (
        <div className="studio-rt-actions">
          {isExternal ? (
            <a
              href={isEditMode ? undefined : data.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-btn-purple"
              onClick={(e) => isEditMode && e.preventDefault()}
            >
              {data.ctaText}
            </a>
          ) : (
            <Link
              to={isEditMode ? '#' : data.ctaLink}
              className="bento-btn-purple"
              onClick={(e) => isEditMode && e.preventDefault()}
            >
              {data.ctaText}
            </Link>
          )}
        </div>
      )}
    </section>
  )
}
