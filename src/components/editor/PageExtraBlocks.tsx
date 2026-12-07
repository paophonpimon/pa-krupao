import { useEffect, useState } from 'react'
import { subscribeToPageBlocks } from '../../services/pageService'
import type { EditorBlock } from '../../types/editor'
import { BlockRenderer } from './BlockRenderer'
import './editor.css'

type PageExtraBlocksProps = {
  pageId: string
}

export function PageExtraBlocks({ pageId }: PageExtraBlocksProps) {
  const [blocks, setBlocks] = useState<EditorBlock[]>([])

  useEffect(() => {
    const unsub = subscribeToPageBlocks(pageId, setBlocks)
    return () => unsub()
  }, [pageId])

  if (blocks.length === 0) return null

  return (
    <div className="bento-extra-blocks">
      {blocks.map((block) => (
        <div key={block.id} className="home-block-wrapper">
          <BlockRenderer block={block} isEditMode={false} />
        </div>
      ))}
    </div>
  )
}
