import { useState } from 'react'
import type { BlockType, DynamicPageDocument } from '../../types/editor'

type StudioTab = 'insert' | 'pages' | 'tools'

type StudioSidebarProps = {
  activePageId: string
  pages: DynamicPageDocument[]
  onSelectPage: (pageId: string) => void
  onCreatePage: (title: string, slug: string, showInNav: boolean) => void
  onTogglePageInNav: (pageId: string) => void
  onDeletePage: (pageId: string) => void
  onAddBlock: (type: BlockType) => void
  canUndo: boolean
  canRedo: boolean
  onUndo: () => void
  onRedo: () => void
  onExportJson: () => void
  onImportJson: (jsonText: string) => void
  onResetHomeToBento?: () => void
}

export const BUILTIN_STUDIO_PAGES = [
  { id: 'pa_home_layout', icon: '🏠', title: 'หน้าแรก PA KRUPAO', path: '/' },
  { id: 'pa_builtin_aspects', icon: '📋', title: 'ว.PA 3 ด้าน (15 ตัวชี้วัด)', path: '/aspects' },
  { id: 'pa_builtin_challenge', icon: '🎯', title: 'ประเด็นท้าทาย ว.PA', path: '/challenge' },
  { id: 'pa_builtin_innovations', icon: '🏆', title: 'นวัตกรรม & รางวัล', path: '/innovations' },
  { id: 'pa_builtin_documents', icon: '📄', title: 'คลังเอกสาร PA / SAR', path: '/documents' },
  { id: 'pa_builtin_about', icon: '👩‍🏫', title: 'ผู้จัดทำข้อตกลง', path: '/about' },
] as const

const INSERT_BLOCKS: Array<{
  type: BlockType
  icon: string
  title: string
  desc: string
  accent: string
}> = [
  { type: 'hero', icon: '✨', title: 'Hero Banner', desc: 'หัวหน้าเว็บพร้อมภาพและปุ่มกด', accent: 'purple' },
  { type: 'richText', icon: '📝', title: 'ข้อความ & รายงาน', desc: 'หัวข้อ ย่อหน้า คำชี้แจง ว.PA', accent: 'blue' },
  { type: 'imageGallery', icon: '🖼️', title: 'ภาพกิจกรรม / เกียรติบัตร', desc: 'สไลด์ภาพ + ซูมดูรูปใหญ่', accent: 'rose' },
  { type: 'columns', icon: '📐', title: 'เลย์เอาต์ 2–3 คอลัมน์', desc: 'วางรูปคู่ข้อความแบบ Google Sites', accent: 'gold' },
  { type: 'media', icon: '🎬', title: 'วิดีโอ / สไลด์ / Canva', desc: 'YouTube, Slides, Canva, Forms', accent: 'red' },
  { type: 'pdf', icon: '📄', title: 'เอกสาร Drive PDF', desc: 'แสดงไฟล์ PA / SAR อ่านบนหน้าเว็บ', accent: 'amber' },
  { type: 'accordion', icon: '📑', title: 'กล่องพับเก็บหลักฐาน', desc: 'รายการตัวชี้วัด / เอกสารพับได้', accent: 'teal' },
  { type: 'courseGrid', icon: '📋', title: 'กริดการ์ดผลงาน', desc: 'รวมลิงก์เอกสารหรือผลงานเป็นกริด', accent: 'indigo' },
]

export function StudioSidebar({
  activePageId,
  pages,
  onSelectPage,
  onCreatePage,
  onTogglePageInNav,
  onDeletePage,
  onAddBlock,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onExportJson,
  onImportJson,
  onResetHomeToBento,
}: StudioSidebarProps) {
  const [tab, setTab] = useState<StudioTab>('insert')
  const [newTitle, setNewTitle] = useState('')
  const [newSlug, setNewSlug] = useState('')
  const [showInNav, setShowInNav] = useState(true)

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanTitle = newTitle.trim()
    if (!cleanTitle) return
    const fallbackSlug = `pa-page-${Date.now().toString().slice(-4)}`
    const cleanSlug = (newSlug.trim() || fallbackSlug)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .replace(/-+/g, '-')
    onCreatePage(cleanTitle, cleanSlug || fallbackSlug, showInNav)
    setNewTitle('')
    setNewSlug('')
  }

  return (
    <aside className="studio-sidebar" aria-label="แถบเครื่องมือ PA Studio">
      <div className="studio-sidebar-tabs" role="tablist">
        <button
          type="button"
          className={tab === 'insert' ? 'active' : ''}
          onClick={() => setTab('insert')}
        >
          ➕ แทรก
        </button>
        <button
          type="button"
          className={tab === 'pages' ? 'active' : ''}
          onClick={() => setTab('pages')}
        >
          📑 หน้าเว็บ ({BUILTIN_STUDIO_PAGES.length + pages.length})
        </button>
        <button
          type="button"
          className={tab === 'tools' ? 'active' : ''}
          onClick={() => setTab('tools')}
        >
          ⚙️ เครื่องมือ
        </button>
      </div>

      {tab === 'insert' && (
        <div className="studio-sidebar-body">
          <div className="studio-sidebar-hint">คลิกเพื่อเพิ่มบล็อกลงในหน้าปัจจุบัน</div>
          <div className="studio-insert-grid">
            {INSERT_BLOCKS.map((item) => (
              <button
                key={item.type}
                type="button"
                className={`studio-insert-btn accent-${item.accent}`}
                onClick={() => onAddBlock(item.type)}
              >
                <span className="insert-icon">{item.icon}</span>
                <strong>{item.title}</strong>
                <small>{item.desc}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'pages' && (
        <div className="studio-sidebar-body">
          <div className="studio-sidebar-hint">เลือกหน้าเพื่อแก้ไข หรือสร้างหน้าเพิ่มเติม</div>

          <div className="studio-page-list">
            {BUILTIN_STUDIO_PAGES.map((bp) => (
              <button
                key={bp.id}
                type="button"
                className={`studio-page-row${activePageId === bp.id ? ' active' : ''}`}
                onClick={() => onSelectPage(bp.id)}
              >
                <span>{bp.icon}</span>
                <div>
                  <strong>{bp.title}</strong>
                  <small>เส้นทาง: {bp.path}</small>
                </div>
              </button>
            ))}

            {pages.map((page) => (
              <div
                key={page.id}
                className={`studio-page-row${activePageId === page.id ? ' active' : ''}`}
              >
                <button
                  type="button"
                  className="studio-page-select"
                  onClick={() => onSelectPage(page.id)}
                >
                  <span>📄</span>
                  <div>
                    <strong>{page.title}</strong>
                    <small>/p/{page.slug}</small>
                  </div>
                </button>
                <div className="studio-page-actions">
                  <button
                    type="button"
                    title={page.showInNav ? 'แสดงบนเมนูหลัก' : 'ซ่อนจากเมนูหลัก'}
                    onClick={() => onTogglePageInNav(page.id)}
                  >
                    {page.showInNav ? '👁️' : '🙈'}
                  </button>
                  <button
                    type="button"
                    title="ลบหน้านี้"
                    onClick={() => {
                      if (window.confirm(`ต้องการลบหน้า "${page.title}" ใช่หรือไม่?`)) {
                        onDeletePage(page.id)
                      }
                    }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form className="studio-new-page-form" onSubmit={handleCreate}>
            <h4>+ สร้างหน้าใหม่ (เช่น รอบปีงบ 2570, คลังภาพ)</h4>
            <input
              type="text"
              required
              placeholder="ชื่อหน้า เช่น รอบประเมิน 2/2569"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="ลิงก์ภาษาอังกฤษ เช่น pa-2569-2"
              value={newSlug}
              onChange={(e) => setNewSlug(e.target.value)}
            />
            <label className="studio-checkbox">
              <input
                type="checkbox"
                checked={showInNav}
                onChange={(e) => setShowInNav(e.target.checked)}
              />
              <span>แสดงบนเมนูด้านบนอัตโนมัติ</span>
            </label>
            <button type="submit" className="studio-create-page-btn">
              สร้างหน้าใหม่
            </button>
          </form>
        </div>
      )}

      {tab === 'tools' && (
        <div className="studio-sidebar-body">
          <div className="studio-tool-group">
            <h4>ย้อนกลับ / ทำซ้ำ (History)</h4>
            <div className="studio-tool-row">
              <button type="button" disabled={!canUndo} onClick={onUndo}>
                ↩ Undo
              </button>
              <button type="button" disabled={!canRedo} onClick={onRedo}>
                ↪ Redo
              </button>
            </div>
          </div>

          <div className="studio-tool-group">
            <h4>สำรองข้อมูลทั้งหน้า (JSON Backup)</h4>
            <p className="studio-tool-desc">
              ดาวน์โหลดโครงสร้างบล็อกเก็บไว้ในเครื่อง เผื่อนำกลับมาใช้หรือย้ายหน้าได้ตลอด
            </p>
            <button type="button" className="studio-tool-full-btn" onClick={onExportJson}>
              💾 Export ไฟล์สำรอง (.json)
            </button>
            <label className="studio-tool-full-btn secondary">
              📂 Import ไฟล์สำรอง (.json)
              <input
                type="file"
                accept=".json,application/json"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (!file) return
                  const reader = new FileReader()
                  reader.onload = () => {
                    if (typeof reader.result === 'string') {
                      onImportJson(reader.result)
                    }
                  }
                  reader.readAsText(file)
                  e.target.value = ''
                }}
              />
            </label>
          </div>

          {activePageId === 'pa_home_layout' && onResetHomeToBento && (
            <div className="studio-tool-group">
              <h4>รีเซ็ตบล็อกเพิ่มเติมของหน้าแรก</h4>
              <p className="studio-tool-desc">
                ลบบล็อกเสริมของหน้าแรกบน Firestore เพื่อให้แสดงหน้าแรก PA KRUPAO มาตรฐาน
              </p>
              <button
                type="button"
                className="studio-tool-full-btn danger"
                onClick={onResetHomeToBento}
              >
                ↺ รีเซ็ตหน้าแรก PA มาตรฐาน
              </button>
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
