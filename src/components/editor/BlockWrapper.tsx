import type { ReactNode } from 'react'
import type { BlockType, EditorBlock, EditorViewMode } from '../../types/editor'

type BlockWrapperProps = {
  block: EditorBlock
  index: number
  totalBlocks: number
  viewMode: EditorViewMode
  onMoveUp: (index: number) => void
  onMoveDown: (index: number) => void
  onOpenSettings: (block: EditorBlock) => void
  onDuplicate: (blockId: string) => void
  onDelete: (blockId: string) => void
  onDragStart: (e: React.DragEvent, index: number) => void
  onDragOver: (e: React.DragEvent, index: number) => void
  onDragEnd: () => void
  isDragOver?: boolean
  children: ReactNode
}

export function BlockWrapper({
  block,
  index,
  totalBlocks,
  viewMode,
  onMoveUp,
  onMoveDown,
  onOpenSettings,
  onDuplicate,
  onDelete,
  onDragStart,
  onDragOver,
  onDragEnd,
  isDragOver,
  children,
}: BlockWrapperProps) {
  if (viewMode === 'student') {
    return <div className="editor-block-view-clean">{children}</div>
  }

  const isFirst = index === 0
  const isLast = index === totalBlocks - 1

  return (
    <div
      className={`editor-block-wrapper ${isDragOver ? 'is-drag-over' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnd={onDragEnd}
    >
      <div className="editor-block-toolbar">
        <div className="toolbar-left">
          <span className="drag-handle" title="คลิกลากเพื่อสลับตำแหน่ง">
            ⠿ ลากย้าย
          </span>
          <span className="block-order-badge">#{index + 1}</span>
          <span className={`block-type-badge type-${block.type}`}>
            {getBlockLabel(block.type)}
          </span>
          <span className="block-summary-title">
            {getBlockTitleSummary(block)}
          </span>
        </div>

        <div className="toolbar-right">
          <button
            type="button"
            className="btn-toolbar-action"
            onClick={() => onMoveUp(index)}
            disabled={isFirst}
            title={isFirst ? 'อยู่ตำแหน่งบนสุดแล้ว' : 'เลื่อนขึ้น'}
          >
            ▲ ขึ้น
          </button>
          <button
            type="button"
            className="btn-toolbar-action"
            onClick={() => onMoveDown(index)}
            disabled={isLast}
            title={isLast ? 'อยู่ตำแหน่งล่างสุดแล้ว' : 'เลื่อนลง'}
          >
            ▼ ลง
          </button>
          <button
            type="button"
            className="btn-toolbar-action btn-settings"
            onClick={() => onOpenSettings(block)}
            title="แก้ไขเนื้อหาในบล็อกนี้"
          >
            ⚙ ตั้งค่า
          </button>
          <button
            type="button"
            className="btn-toolbar-action"
            onClick={() => onDuplicate(block.id)}
            title="ทำซ้ำบล็อกนี้"
          >
            ⧉ ทำซ้ำ
          </button>
          <button
            type="button"
            className="btn-toolbar-action btn-delete"
            onClick={() => {
              if (window.confirm('คุณต้องการลบบล็อกนี้ใช่หรือไม่?')) {
                onDelete(block.id)
              }
            }}
            title="ลบบล็อกนี้"
          >
            🗑 ลบ
          </button>
        </div>
      </div>

      <div className="editor-block-content-area">{children}</div>
    </div>
  )
}

function getBlockLabel(type: BlockType): string {
  switch (type) {
    case 'hero':
      return 'Hero Banner'
    case 'pdf':
      return 'PDF Document'
    case 'media':
      return 'Media Video/Slides'
    case 'courseGrid':
      return 'Course Grid'
    default:
      return type
  }
}

function getBlockTitleSummary(block: EditorBlock): string {
  switch (block.type) {
    case 'hero':
      return (block.data as { title?: string }).title || 'Hero'
    case 'pdf':
      return (block.data as { title?: string }).title || 'เอกสาร PDF'
    case 'media':
      return (block.data as { title?: string }).title || 'สื่อมัลติมีเดีย'
    case 'courseGrid':
      return (block.data as { sectionTitle?: string }).sectionTitle || 'กริดห้องเรียน'
    default:
      return ''
  }
}
