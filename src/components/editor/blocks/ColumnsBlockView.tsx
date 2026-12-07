import { Link } from 'react-router-dom'
import type { ColumnsBlockData } from '../../../types/editor'
import { convertGoogleDriveImageUrl } from '../../../utils/embedHelpers'

type Props = {
  data: ColumnsBlockData
  isEditMode?: boolean
}

export function ColumnsBlockView({ data, isEditMode }: Props) {
  const items = data.items || []

  return (
    <section className="studio-block-card studio-columns-block">
      {data.sectionTitle && (
        <header className="studio-block-head">
          <h2>{data.sectionTitle}</h2>
        </header>
      )}

      <div className={`studio-cols-grid cols-${data.columns || 2}`}>
        {items.map((item) => {
          const isExternal = item.linkUrl?.startsWith('http')
          return (
            <article key={item.id} className="studio-col-card">
              {item.imageUrl ? (
                <div className="studio-col-img">
                  <img
                    src={convertGoogleDriveImageUrl(item.imageUrl)}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
              ) : item.icon ? (
                <span className="studio-col-icon" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              {item.linkText && item.linkUrl && (
                isExternal ? (
                  <a
                    href={isEditMode ? undefined : item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-col-link"
                    onClick={(e) => isEditMode && e.preventDefault()}
                  >
                    {item.linkText} →
                  </a>
                ) : (
                  <Link
                    to={isEditMode ? '#' : item.linkUrl}
                    className="studio-col-link"
                    onClick={(e) => isEditMode && e.preventDefault()}
                  >
                    {item.linkText} →
                  </Link>
                )
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
