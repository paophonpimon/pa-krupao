import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BlockRenderer } from '../components/editor/BlockRenderer'
import '../components/editor/editor.css'
import { subscribeToDynamicPages } from '../services/pageService'
import type { DynamicPageDocument } from '../types/editor'

function DynamicPageView() {
  const { slug } = useParams()
  const [pages, setPages] = useState<DynamicPageDocument[] | null>(null)

  useEffect(() => {
    const unsubscribe = subscribeToDynamicPages((list) => setPages(list))
    return () => unsubscribe()
  }, [])

  if (pages === null) {
    return (
      <main className="sub-bento-page">
        <div className="bento-card sub-empty-card">
          <strong>กำลังโหลดหน้าเว็บ...</strong>
        </div>
      </main>
    )
  }

  const page = pages.find((p) => p.slug === slug)

  if (!page) {
    return (
      <main className="sub-bento-page">
        <div className="bento-card bento-course-notfound">
          <span className="bento-new-pill">404</span>
          <h1>ไม่พบหน้าเว็บนี้</h1>
          <p>หน้านี้อาจยังไม่ได้เผยแพร่ หรือถูกเปลี่ยนชื่อเส้นทางแล้ว</p>
          <Link className="bento-btn-purple" to="/">
            ‹ กลับหน้าแรก
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="sub-bento-page dynamic-custom-page">
      {page.blocks.length === 0 ? (
        <div className="bento-card sub-empty-card">
          <strong>{page.title}</strong>
          <p>หน้านี้ยังไม่มีบล็อกเนื้อหา สามารถเพิ่มเนื้อหาได้ใน PA Studio</p>
        </div>
      ) : (
        page.blocks.map((block) => (
          <div key={block.id} className="home-block-wrapper">
            <BlockRenderer block={block} isEditMode={false} />
          </div>
        ))
      )}
    </main>
  )
}

export default DynamicPageView
