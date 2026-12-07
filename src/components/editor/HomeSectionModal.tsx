import { useState } from 'react'
import type { BentoSlideItem } from '../../data/bentoHome'
import type { HomeBentoConfig } from '../../services/siteConfigService'
import { convertGoogleDriveImageUrl } from '../../utils/embedHelpers'
import type { EditableHomeSection } from '../bento/HomeBentoView'

type HomeSectionModalProps = {
  section: EditableHomeSection | null
  config: HomeBentoConfig
  onClose: () => void
  onSave: (nextConfig: HomeBentoConfig) => void
}

const SECTION_TITLES: Record<EditableHomeSection, string> = {
  hero: '✨ แก้ไข Hero & พื้นหลังหน้าแรก',
  pillars: '🎨 แก้ไขการ์ด 3 หมวดหลัก',
  slides: '🖼️ แก้ไขภาพสไลด์กิจกรรม & ผลงานเด่น',
  announcement: '📢 แก้ไขประกาศจากครูเภา',
  profile: '👩‍🏫 แก้ไขกล่องแนะนำครูเภา',
}

export function HomeSectionModal({ section, config, onClose, onSave }: HomeSectionModalProps) {
  const [draft, setDraft] = useState<HomeBentoConfig>(() => JSON.parse(JSON.stringify(config)))

  if (!section) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(draft)
    onClose()
  }

  const addSlide = () => {
    const newSlide: BentoSlideItem = {
      id: `slide-${Date.now()}`,
      imageUrl: '/assets/images/banner-classrooms.png',
      title: 'ภาพกิจกรรมใหม่',
      caption: 'คำบรรยายใต้ภาพ',
    }
    setDraft((prev) => ({ ...prev, slides: [...prev.slides, newSlide] }))
  }

  return (
    <div className="editor-modal-backdrop" onClick={onClose}>
      <div className="editor-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="editor-modal-header">
          <div className="modal-header-info">
            <span className="modal-block-badge">WYSIWYG หน้าแรกจริง</span>
            <h2>{SECTION_TITLES[section]}</h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="ปิด">
            ✕
          </button>
        </div>

        <div className="editor-modal-body">
          <form onSubmit={handleSubmit} className="editor-form">
            {section === 'hero' && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label>ชื่อหน้า (ส่วนสีม่วง)</label>
                    <input
                      type="text"
                      value={draft.hero.titlePrefix}
                      onChange={(e) =>
                        setDraft({ ...draft, hero: { ...draft.hero, titlePrefix: e.target.value } })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>ชื่อไฮไลต์ (ส่วนไล่เฉดสี)</label>
                    <input
                      type="text"
                      value={draft.hero.titleHighlight}
                      onChange={(e) =>
                        setDraft({ ...draft, hero: { ...draft.hero, titleHighlight: e.target.value } })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>ข้อความพิมพ์ทีละตัวด้านบน (ขึ้นบรรทัดใหม่ = 1 ข้อความ)</label>
                  <textarea
                    rows={4}
                    value={draft.typewriterPhrases.join('\n')}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        typewriterPhrases: e.target.value.split('\n').filter((l) => l.trim()),
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>คำโปรยใต้หัวข้อ</label>
                  <textarea
                    rows={3}
                    value={draft.hero.description}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, description: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>
                    ภาพพื้นหลังเต็มจอ (วางลิงก์รูป Google Drive หรือ URL ได้เลย)
                  </label>
                  <input
                    type="text"
                    value={draft.hero.bgImageUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: {
                          ...draft.hero,
                          bgImageUrl: convertGoogleDriveImageUrl(e.target.value),
                        },
                      })
                    }
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>ข้อความปุ่มหลัก</label>
                    <input
                      type="text"
                      value={draft.hero.primaryCta.label}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: {
                            ...draft.hero,
                            primaryCta: { ...draft.hero.primaryCta, label: e.target.value },
                          },
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>ข้อความปุ่มรอง</label>
                    <input
                      type="text"
                      value={draft.hero.secondaryCta.label}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: {
                            ...draft.hero,
                            secondaryCta: { ...draft.hero.secondaryCta, label: e.target.value },
                          },
                        })
                      }
                    />
                  </div>
                </div>
              </>
            )}

            {section === 'pillars' && (
              <div className="course-items-editor">
                {draft.pillars.map((pillar, idx) => (
                  <div className="course-item-row" key={pillar.id}>
                    <div className="course-item-top">
                      <span className="course-item-num">การ์ด #{idx + 1}</span>
                      <input
                        type="text"
                        className="input-course-title"
                        value={pillar.title}
                        onChange={(e) => {
                          const next = [...draft.pillars]
                          next[idx] = { ...pillar, title: e.target.value }
                          setDraft({ ...draft, pillars: next })
                        }}
                      />
                    </div>
                    <div className="course-item-fields">
                      <input
                        type="text"
                        style={{ flex: 2 }}
                        value={pillar.subtitle}
                        placeholder="คำอธิบายสั้นๆ"
                        onChange={(e) => {
                          const next = [...draft.pillars]
                          next[idx] = { ...pillar, subtitle: e.target.value }
                          setDraft({ ...draft, pillars: next })
                        }}
                      />
                      <input
                        type="text"
                        style={{ flex: 1 }}
                        value={pillar.to}
                        placeholder="ลิงก์ เช่น /lessons"
                        onChange={(e) => {
                          const next = [...draft.pillars]
                          next[idx] = { ...pillar, to: e.target.value }
                          setDraft({ ...draft, pillars: next })
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section === 'slides' && (
              <div className="form-group">
                <div className="course-list-header">
                  <label>
                    รายการภาพสไลด์ ({draft.slides.length} รูป)
                    <span className="label-tip">
                      * วางลิงก์แชร์รูปจาก Google Drive หรือ URL รูปภาพได้ทันที
                    </span>
                  </label>
                  <button type="button" className="btn-add-item" onClick={addSlide}>
                    ➕ เพิ่มภาพสไลด์
                  </button>
                </div>
                <div className="course-items-editor">
                  {draft.slides.map((slide, idx) => (
                    <div className="course-item-row" key={slide.id}>
                      <div className="course-item-top">
                        <span className="course-item-num">#{idx + 1}</span>
                        <input
                          type="text"
                          className="input-course-title"
                          value={slide.title}
                          placeholder="หัวข้อภาพ"
                          onChange={(e) => {
                            const next = [...draft.slides]
                            next[idx] = { ...slide, title: e.target.value }
                            setDraft({ ...draft, slides: next })
                          }}
                        />
                        <button
                          type="button"
                          className="btn-delete-item"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              slides: draft.slides.filter((_, i) => i !== idx),
                            })
                          }
                        >
                          🗑
                        </button>
                      </div>
                      <div className="course-item-fields">
                        <input
                          type="text"
                          style={{ flex: 2 }}
                          value={slide.imageUrl}
                          placeholder="วางลิงก์ Google Drive หรือ URL รูปภาพ"
                          onChange={(e) => {
                            const next = [...draft.slides]
                            next[idx] = {
                              ...slide,
                              imageUrl: convertGoogleDriveImageUrl(e.target.value),
                            }
                            setDraft({ ...draft, slides: next })
                          }}
                        />
                        <input
                          type="text"
                          style={{ flex: 1 }}
                          value={slide.caption}
                          placeholder="คำบรรยายใต้ภาพ"
                          onChange={(e) => {
                            const next = [...draft.slides]
                            next[idx] = { ...slide, caption: e.target.value }
                            setDraft({ ...draft, slides: next })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {section === 'announcement' && (
              <>
                <div className="form-group">
                  <label>ป้ายหัวข้อประกาศ</label>
                  <input
                    type="text"
                    value={draft.announcement.label}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        announcement: { ...draft.announcement, label: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>ข้อความประกาศ</label>
                  <textarea
                    rows={4}
                    value={draft.announcement.message}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        announcement: { ...draft.announcement, message: e.target.value },
                      })
                    }
                  />
                </div>
              </>
            )}

            {section === 'profile' && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label>ข้อความเล็กด้านบน</label>
                    <input
                      type="text"
                      value={draft.profile.eyebrow}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          profile: { ...draft.profile, eyebrow: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>ป้าย Badge</label>
                    <input
                      type="text"
                      value={draft.profile.badge}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          profile: { ...draft.profile, badge: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>หัวข้อกล่องแนะนำครู</label>
                  <input
                    type="text"
                    value={draft.profile.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, title: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>คำอธิบาย</label>
                  <textarea
                    rows={3}
                    value={draft.profile.description}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, description: e.target.value },
                      })
                    }
                  />
                </div>
              </>
            )}

            <div className="modal-form-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                ยกเลิก
              </button>
              <button type="submit" className="btn-save">
                บันทึกและดูผลทันที
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
