import type { EditorBlock } from '../../types/editor'
import { AccordionBlockView } from './blocks/AccordionBlockView'
import { ColumnsBlockView } from './blocks/ColumnsBlockView'
import { CourseGridBlockView } from './blocks/CourseGridBlockView'
import { HeroBlockView } from './blocks/HeroBlockView'
import { ImageGalleryBlockView } from './blocks/ImageGalleryBlockView'
import { MediaBlockView } from './blocks/MediaBlockView'
import { PdfBlockView } from './blocks/PdfBlockView'
import { RichTextBlockView } from './blocks/RichTextBlockView'

type BlockRendererProps = {
  block: EditorBlock
  isEditMode?: boolean
}

export function BlockRenderer({ block, isEditMode }: BlockRendererProps) {
  switch (block.type) {
    case 'hero':
      return <HeroBlockView data={block.data} isEditMode={isEditMode} />
    case 'richText':
      return <RichTextBlockView data={block.data} isEditMode={isEditMode} />
    case 'imageGallery':
      return <ImageGalleryBlockView data={block.data} isEditMode={isEditMode} />
    case 'columns':
      return <ColumnsBlockView data={block.data} isEditMode={isEditMode} />
    case 'pdf':
      return <PdfBlockView data={block.data} isEditMode={isEditMode} />
    case 'media':
      return <MediaBlockView data={block.data} isEditMode={isEditMode} />
    case 'accordion':
      return <AccordionBlockView data={block.data} isEditMode={isEditMode} />
    case 'courseGrid':
      return <CourseGridBlockView data={block.data} isEditMode={isEditMode} />
    default:
      return (
        <div className="editor-unknown-block">
          <p>บล็อกประเภทที่ไม่รู้จัก</p>
        </div>
      )
  }
}
