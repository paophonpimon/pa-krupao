import { Link } from 'react-router-dom'
import type { User } from 'firebase/auth'
import type { BlockType, EditorViewMode } from '../../types/editor'

type EditorTopBarProps = {
  viewMode: EditorViewMode
  onChangeViewMode: (mode: EditorViewMode) => void
  onAddBlock: (type: BlockType) => void
  onResetDefaults: () => void
  onPublish: () => void
  isPublishing: boolean
  saveStatus: string
  totalBlocks: number
  user: User | null
  onLogout: () => void
}

export function EditorTopBar({
  viewMode,
  onChangeViewMode,
  onAddBlock,
  onResetDefaults,
  onPublish,
  isPublishing,
  saveStatus,
  totalBlocks,
  user,
  onLogout,
}: EditorTopBarProps) {
  return (
    <header className="editor-top-bar">
      <div className="editor-top-inner">
        <div className="editor-top-left">
          <Link to="/" className="editor-back-link" title="กลับหน้าแรกของเว็บไซต์">
            ‹ กลับหน้าหลัก
          </Link>
          <div className="editor-brand">
            <span className="brand-dot" />
            <strong>Visual Block Editor</strong>
            <span className="editor-target-pill">Teacher Peao Studio</span>
          </div>
        </div>

        {viewMode === 'edit' && (
          <div className="editor-add-block-group">
            <span className="add-label">+ เพิ่มบล็อก:</span>
            <button
              type="button"
              className="btn-add-block type-hero"
              onClick={() => onAddBlock('hero')}
              title="เพิ่ม Hero Banner หัวเรื่อง"
            >
              <span>✨</span> Hero
            </button>
            <button
              type="button"
              className="btn-add-block type-pdf"
              onClick={() => onAddBlock('pdf')}
              title="เพิ่มเอกสาร Google Drive PDF"
            >
              <span>📄</span> Drive PDF
            </button>
            <button
              type="button"
              className="btn-add-block type-media"
              onClick={() => onAddBlock('media')}
              title="เพิ่มวิดีโอ YouTube หรือ Google Slides"
            >
              <span>🎬</span> สื่อวิดีโอ/สไลด์
            </button>
            <button
              type="button"
              className="btn-add-block type-courseGrid"
              onClick={() => onAddBlock('courseGrid')}
              title="เพิ่มกริดการ์ดห้องเรียน"
            >
              <span>📚</span> กริดห้องเรียน
            </button>
          </div>
        )}

        <div className="editor-top-right">
          <div className="save-status-indicator" title="การบันทึกลง localStorage">
            <span className="status-dot" />
            <small>{saveStatus}</small>
          </div>

          <button
            type="button"
            className="btn-publish-changes"
            onClick={onPublish}
            disabled={isPublishing}
            title="บันทึกและเผยแพร่โครงสร้างหน้านี้ขึ้น Cloud Firestore ไปยังหน้าแรกจริง"
          >
            <span>{isPublishing ? '⏳ กำลังบันทึก...' : '🚀 เผยแพร่สู่หน้าเว็บ'}</span>
          </button>

          <div className="view-mode-toggle" role="tablist">
            <button
              type="button"
              className={`btn-mode ${viewMode === 'edit' ? 'active' : ''}`}
              onClick={() => onChangeViewMode('edit')}
              aria-label="โหมดแก้ไข"
            >
              ✏️ โหมดแก้ไข ({totalBlocks})
            </button>
            <button
              type="button"
              className={`btn-mode ${viewMode === 'student' ? 'active' : ''}`}
              onClick={() => onChangeViewMode('student')}
              aria-label="มุมมองนักเรียน"
            >
              👁️ มุมมองนักเรียน
            </button>
          </div>

          {viewMode === 'edit' && (
            <button
              type="button"
              className="btn-reset-editor"
              onClick={() => {
                if (
                  window.confirm(
                    'คุณต้องการรีเซ็ตบล็อกทั้งหมดกลับเป็นค่าเริ่มต้นใช่หรือไม่? (การเปลี่ยนแปลงปัจจุบันจะถูกแทนที่)',
                  )
                ) {
                  onResetDefaults()
                }
              }}
              title="รีเซ็ตบล็อกกลับเป็นค่าเริ่มต้น"
            >
              ↺ รีเซ็ต
            </button>
          )}

          {user && (
            <div className="editor-user-pill">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Avatar'}
                  className="editor-user-avatar"
                />
              ) : (
                <span className="editor-user-avatar placeholder">
                  {user.email?.[0]?.toUpperCase() || 'U'}
                </span>
              )}
              <span className="editor-user-name" title={user.email || ''}>
                {user.displayName || user.email?.split('@')[0]}
              </span>
              <button
                type="button"
                className="btn-editor-logout"
                onClick={onLogout}
                title="ออกจากระบบ"
              >
                ออก
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
