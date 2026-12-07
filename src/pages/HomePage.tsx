import { useEffect, useRef, useState } from 'react'
import { CinematicHero } from '../components/cinematic/CinematicHero'
import { CinematicShowcase } from '../components/cinematic/CinematicShowcase'
import { BlockRenderer } from '../components/editor/BlockRenderer'
import '../components/editor/editor.css'
import { PaCoreDocsCoverSection } from '../components/pa/PaCoreDocsCoverSection'
import { PaMakerProfileSection } from '../components/pa/PaMakerProfileSection'
import { subscribeToHomeLayout } from '../services/pageService'
import type { EditorBlock } from '../types/editor'

function HomePage({
  hideExtraBlocks = false,
  openHeroCustomizer = false,
  onCloseHeroCustomizer,
}: {
  hideExtraBlocks?: boolean
  openHeroCustomizer?: boolean
  onCloseHeroCustomizer?: () => void
}) {
  const showcaseRef = useRef<HTMLElement | null>(null)
  const [filterGroup, setFilterGroup] = useState('ทุกหมวดหมู่')
  const [extraBlocks, setExtraBlocks] = useState<EditorBlock[]>([])

  useEffect(() => {
    if (hideExtraBlocks) return
    const unsubBlocks = subscribeToHomeLayout((blocks) => setExtraBlocks(blocks || []))
    return () => unsubBlocks()
  }, [hideExtraBlocks])

  const scrollToShowcase = () => {
    showcaseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="cine-home-page">
      <CinematicHero
        onScrollToShowcase={scrollToShowcase}
        onFilterChange={(f) => setFilterGroup(f.group)}
        forceOpenCustomizer={openHeroCustomizer}
        onCloseExternalCustomizer={onCloseHeroCustomizer}
      />

      <PaMakerProfileSection />

      <PaCoreDocsCoverSection />

      <CinematicShowcase sectionRef={showcaseRef} filterGroup={filterGroup} />

      {!hideExtraBlocks && extraBlocks.length > 0 && (
        <div className="bento-main" style={{ paddingTop: 0 }}>
          <div className="bento-extra-blocks">
            {extraBlocks.map((block) => (
              <div key={block.id} className="home-block-wrapper">
                <BlockRenderer block={block} isEditMode={false} />
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}

export default HomePage
