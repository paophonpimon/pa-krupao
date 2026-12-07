import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { AccordionBlockData } from '../../../types/editor'

type Props = {
  data: AccordionBlockData
  isEditMode?: boolean
}

export function AccordionBlockView({ data, isEditMode }: Props) {
  const [openId, setOpenId] = useState<string | null>(data.items?.[0]?.id || null)
  const items = data.items || []

  return (
    <section className="studio-block-card studio-accordion-block">
      <header className="studio-block-head">
        <h2>📑 {data.sectionTitle}</h2>
        {data.sectionSubtitle && <p>{data.sectionSubtitle}</p>}
      </header>

      <div className="studio-accordion-list">
        {items.map((item, idx) => {
          const isOpen = openId === item.id
          const isExternal = item.linkUrl?.startsWith('http')
          return (
            <div key={item.id} className={`studio-acc-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="studio-acc-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="studio-acc-num">0{idx + 1}</span>
                <strong>{item.title}</strong>
                <span className="studio-acc-chevron" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="studio-acc-body">
                  <p>{item.content}</p>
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
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
