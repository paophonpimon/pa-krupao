import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { EditableHomeSection } from '../../components/bento/HomeBentoView'
import { BlockRenderer } from '../../components/editor/BlockRenderer'
import { BlockSettingsModal } from '../../components/editor/BlockSettingsModal'
import { BlockWrapper } from '../../components/editor/BlockWrapper'
import { HomeSectionModal } from '../../components/editor/HomeSectionModal'
import { BUILTIN_STUDIO_PAGES, StudioSidebar } from '../../components/editor/StudioSidebar'
import '../../components/editor/editor.css'
import { useAuth } from '../../context/AuthContext'
import AboutPage from '../AboutPage'
import AspectsPage from '../ClassroomsPage'
import DocumentsPage from '../DownloadsPage'
import HomePage from '../HomePage'
import ChallengePage from '../LessonsPage'
import InnovationsPage from '../MediaPage'
import {
  deleteDynamicPage,
  fetchAllDynamicPages,
  fetchHomeLayout,
  fetchPageBlocks,
  PA_CUSTOM_PAGE_PREFIX,
  PA_HOME_LAYOUT_ID,
  publishDynamicPage,
  publishHomeLayout,
  publishPageBlocks,
  resetHomeLayoutToDefault,
} from '../../services/pageService'
import {
  fetchHomeBentoConfig,
  getDefaultHomeBentoConfig,
  publishHomeBentoConfig,
  type HomeBentoConfig,
} from '../../services/siteConfigService'
import type {
  BlockDataMap,
  BlockType,
  DynamicPageDocument,
  EditorBlock,
  EditorViewMode,
} from '../../types/editor'

const LOCAL_STORAGE_KEY = 'pa_krupao_editor_extra_blocks_v1'
const LOCAL_HOME_CONFIG_KEY = 'pa_krupao_editor_home_bento_v1'

function createDefaultBlock(type: BlockType, order: number): EditorBlock {
  const newId = `block-${type}-${Date.now()}`
  switch (type) {
    case 'hero':
      return {
        id: newId,
        type: 'hero',
        order,
        data: {
          title: 'หัวข้อรายงาน ว.PA ใหม่',
          subtitle: 'PA KRUPAO • โรงเรียนคิชฌกูฏวิทยา',
          description: 'เพิ่มคำอธิบายผลการปฏิบัติงาน หลักฐานเชิงประจักษ์ หรือกิจกรรมสำคัญในส่วนนี้',
          ctaText: 'ดูมาตรฐาน 3 ด้าน',
          ctaLink: '/aspects',
          secondaryCtaText: 'คลังเอกสาร PA',
          secondaryCtaLink: '/documents',
          bgTheme: 'purple',
        },
      }
    case 'richText':
      return {
        id: newId,
        type: 'richText',
        order,
        data: {
          eyebrow: 'รายละเอียด ว.PA',
          heading: 'หัวข้อรายงานหรือคำชี้แจงเพิ่มเติม',
          body: 'พิมพ์เนื้อหา คำชี้แจง หรือสรุปผลการดำเนินงานของคุณที่นี่ สามารถขึ้นบรรทัดใหม่ได้หลายย่อหน้า',
          align: 'left',
          style: 'clean',
        },
      }
    case 'imageGallery':
      return {
        id: newId,
        type: 'imageGallery',
        order,
        data: {
          title: 'ประมวลภาพกิจกรรม & เกียรติบัตร',
          subtitle: 'คลิกที่รูปภาพเพื่อขยายดูขนาดใหญ่',
          layout: 'carousel',
          columns: 3,
          images: [
            {
              id: `img-${Date.now()}-1`,
              imageUrl: '/assets/images/thai-pa/scene-literature.jpg',
              title: 'ภาพกิจกรรมการจัดการเรียนรู้ภาษาไทย',
              caption: 'วางลิงก์รูปจาก Google Drive หรือ URL ได้ในปุ่มตั้งค่า',
            },
            {
              id: `img-${Date.now()}-2`,
              imageUrl: '/assets/images/kdc-hero-background2.png',
              title: 'ผลงานที่ภาคภูมิใจและนวัตกรรม',
              caption: 'สามารถเพิ่มรูปได้ไม่จำกัด',
            },
          ],
        },
      }
    case 'columns':
      return {
        id: newId,
        type: 'columns',
        order,
        data: {
          sectionTitle: 'สรุปองค์ประกอบ ว.PA',
          columns: 2,
          items: [
            {
              id: `col-${Date.now()}-1`,
              icon: '📋',
              title: 'มาตรฐาน ว.PA 3 ด้าน',
              description: 'หลักฐานครบทั้ง 15 ตัวชี้วัดพร้อมตารางผลสัมฤทธิ์',
              linkText: 'เปิดดูมาตรฐาน 3 ด้าน',
              linkUrl: '/aspects',
            },
            {
              id: `col-${Date.now()}-2`,
              icon: '📄',
              title: 'คลังเอกสาร PA / SAR',
              description: 'เปิดอ่านและดาวน์โหลดเอกสาร PDF ได้ทันที',
              linkText: 'ไปที่คลังเอกสาร',
              linkUrl: '/documents',
            },
          ],
        },
      }
    case 'pdf':
      return {
        id: newId,
        type: 'pdf',
        order,
        data: {
          title: 'เอกสารประกอบ ว.PA / SAR (PDF)',
          description: 'วางลิงก์แชร์ Google Drive PDF ระบบแปลงเป็นหน้าต่างอ่านให้ทันที',
          rawUrl: '',
          embedUrl: '',
          height: 560,
        },
      }
    case 'media':
      return {
        id: newId,
        type: 'media',
        order,
        data: {
          title: 'คลิปการสอน / สไลด์นำเสนอ / Canva',
          description: 'รองรับลิงก์ YouTube, Google Slides, Canva และ Google Forms',
          mediaType: 'auto',
          rawUrl: '',
          embedUrl: '',
          aspectRatio: '16/9',
        },
      }
    case 'accordion':
      return {
        id: newId,
        type: 'accordion',
        order,
        data: {
          sectionTitle: 'รายการหลักฐานประกอบเพิ่มเติม',
          sectionSubtitle: 'คลิกแต่ละหัวข้อเพื่อเปิดอ่านรายละเอียด',
          items: [
            {
              id: `acc-${Date.now()}-1`,
              title: 'ส่วนที่ 1 มาตรฐานตำแหน่ง 3 ด้าน',
              content: 'ด้านที่ 1 การจัดการเรียนรู้ (1.1–1.8), ด้านที่ 2 ส่งเสริมสนับสนุน (2.1–2.4), ด้านที่ 3 พัฒนาตนเองฯ (3.1–3.3)',
              linkText: 'เปิดดู 15 ตัวชี้วัด',
              linkUrl: '/aspects',
            },
            {
              id: `acc-${Date.now()}-2`,
              title: 'ส่วนที่ 2 ประเด็นท้าทาย ว.PA',
              content: 'การแก้ปัญหาการอ่านจับใจความสำคัญของนักเรียนชั้น ม.1 ด้วยเทคนิคหมวก 6 ใบ',
              linkText: 'ดูประเด็นท้าทาย',
              linkUrl: '/challenge',
            },
          ],
        },
      }
    case 'courseGrid':
      return {
        id: newId,
        type: 'courseGrid',
        order,
        data: {
          sectionTitle: 'ลิงก์ด่วน ว.PA 3 ด้าน',
          sectionSubtitle: 'คลิกเลือกด้านที่ต้องการตรวจสอบหลักฐาน',
          columns: 2,
          courses: [
            {
              id: `aspect-${Date.now()}-1`,
              title: 'ด้านที่ 1 การจัดการเรียนรู้',
              code: '1.1–1.8',
              room: '8 ตัวชี้วัด',
              students: 19,
              symbol: '1',
              accent: 'pink',
              link: '/aspects/aspect-1',
            },
            {
              id: `aspect-${Date.now()}-2`,
              title: 'ด้านที่ 2 ส่งเสริมและสนับสนุน',
              code: '2.1–2.4',
              room: '4 ตัวชี้วัด • 273 คน',
              students: 273,
              symbol: '2',
              accent: 'purple',
              link: '/aspects/aspect-2',
            },
          ],
        },
      }
  }
}

export default function VisualEditorPage() {
  const { user, logout } = useAuth()
  const [activePageId, setActivePageId] = useState<string>(PA_HOME_LAYOUT_ID)
  const [pages, setPages] = useState<DynamicPageDocument[]>([])
  const [homeConfig, setHomeConfig] = useState<HomeBentoConfig>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_HOME_CONFIG_KEY)
      if (saved) return JSON.parse(saved) as HomeBentoConfig
    } catch {
      // ignore
    }
    return getDefaultHomeBentoConfig()
  })
  const [editingHomeSection, setEditingHomeSection] = useState<EditableHomeSection | null>(null)
  const [heroCustomizerOpen, setHeroCustomizerOpen] = useState(false)
  const [blocks, setBlocks] = useState<EditorBlock[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore
    }
    return []
  })

  const [historyPast, setHistoryPast] = useState<EditorBlock[][]>([])
  const [historyFuture, setHistoryFuture] = useState<EditorBlock[][]>([])
  const [viewMode, setViewMode] = useState<EditorViewMode>('edit')
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop')
  const [activeSettingsBlock, setActiveSettingsBlock] = useState<EditorBlock | null>(null)
  const [isPublishing, setIsPublishing] = useState(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  useEffect(() => {
    async function loadStudioData() {
      const [remotePages, remoteHomeBlocks, remoteHomeConfig] = await Promise.all([
        fetchAllDynamicPages(),
        fetchHomeLayout(),
        fetchHomeBentoConfig(),
      ])
      setPages(remotePages)
      if (!localStorage.getItem(LOCAL_HOME_CONFIG_KEY)) {
        setHomeConfig(remoteHomeConfig)
      }
      if (!localStorage.getItem(LOCAL_STORAGE_KEY) && remoteHomeBlocks) {
        setBlocks(remoteHomeBlocks)
      }
    }
    loadStudioData()
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_HOME_CONFIG_KEY, JSON.stringify(homeConfig))
    } catch {
      // ignore
    }
  }, [homeConfig])

  useEffect(() => {
    if (activePageId !== PA_HOME_LAYOUT_ID) return
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(blocks))
    } catch {
      // ignore
    }
  }, [activePageId, blocks])

  useEffect(() => {
    if (!notification) return
    const timer = setTimeout(() => setNotification(null), 5000)
    return () => clearTimeout(timer)
  }, [notification])

  const activeCustomPage = pages.find((p) => p.id === activePageId) || null
  const activeBuiltinPage = BUILTIN_STUDIO_PAGES.find((p) => p.id === activePageId) || null

  const commitBlocks = (updater: (prev: EditorBlock[]) => EditorBlock[]) => {
    setBlocks((prev) => {
      const next = updater(prev)
      setHistoryPast((past) => [...past.slice(-24), prev])
      setHistoryFuture([])
      if (activePageId !== PA_HOME_LAYOUT_ID) {
        setPages((all) =>
          all.map((p) => (p.id === activePageId ? { ...p, blocks: next } : p)),
        )
      }
      return next
    })
  }

  const handleUndo = () => {
    if (historyPast.length === 0) return
    const previous = historyPast[historyPast.length - 1]
    setHistoryPast((past) => past.slice(0, -1))
    setHistoryFuture((future) => [blocks, ...future])
    setBlocks(previous)
  }

  const handleRedo = () => {
    if (historyFuture.length === 0) return
    const next = historyFuture[0]
    setHistoryFuture((future) => future.slice(1))
    setHistoryPast((past) => [...past, blocks])
    setBlocks(next)
  }

  const handleSelectPage = async (pageId: string) => {
    setActivePageId(pageId)
    setHistoryPast([])
    setHistoryFuture([])
    if (pageId === PA_HOME_LAYOUT_ID) {
      try {
        const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
        if (saved) {
          const parsed = JSON.parse(saved)
          if (Array.isArray(parsed)) {
            setBlocks(parsed)
            return
          }
        }
      } catch {
        // ignore
      }
      setBlocks([])
    } else if (pageId.startsWith('pa_builtin_')) {
      const remoteBlocks = await fetchPageBlocks(pageId)
      setBlocks(remoteBlocks)
    } else {
      const target = pages.find((p) => p.id === pageId)
      setBlocks(target?.blocks || [])
    }
  }

  const handleCreatePage = (title: string, slug: string, showInNav: boolean) => {
    const newPage: DynamicPageDocument = {
      id: `${PA_CUSTOM_PAGE_PREFIX}${slug}-${Date.now().toString().slice(-4)}`,
      slug,
      title,
      showInNav,
      order: pages.length + 1,
      blocks: [
        createDefaultBlock('hero', 0),
        createDefaultBlock('richText', 1),
      ],
    }
    if (newPage.blocks[0].type === 'hero') {
      newPage.blocks[0].data.title = title
    }
    setPages((prev) => [...prev, newPage])
    setActivePageId(newPage.id)
    setBlocks(newPage.blocks)
    setNotification({
      type: 'success',
      message: `สร้างหน้า "${title}" (/p/${slug}) แล้ว! กด "เผยแพร่" เพื่อเปิดใช้งานจริง`,
    })
  }

  const handleTogglePageInNav = (pageId: string) => {
    setPages((prev) =>
      prev.map((p) => (p.id === pageId ? { ...p, showInNav: !p.showInNav } : p)),
    )
  }

  const handleDeletePage = async (pageId: string) => {
    try {
      await deleteDynamicPage(pageId)
    } catch {
      // page might not be published yet
    }
    setPages((prev) => prev.filter((p) => p.id !== pageId))
    if (activePageId === pageId) {
      handleSelectPage(PA_HOME_LAYOUT_ID)
    }
    setNotification({ type: 'success', message: 'ลบหน้าเว็บเรียบร้อยแล้ว' })
  }

  const handleAddBlock = (type: BlockType) => {
    const newBlock = createDefaultBlock(type, blocks.length)
    commitBlocks((prev) => [...prev, newBlock])
    setActiveSettingsBlock(newBlock)
  }

  const handleMoveUp = (index: number) => {
    if (index <= 0) return
    commitBlocks((prev) => {
      const next = [...prev]
      ;[next[index - 1], next[index]] = [next[index], next[index - 1]]
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  const handleMoveDown = (index: number) => {
    if (index >= blocks.length - 1) return
    commitBlocks((prev) => {
      const next = [...prev]
      ;[next[index + 1], next[index]] = [next[index], next[index + 1]]
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  const handleDuplicate = (blockId: string) => {
    commitBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === blockId)
      if (idx === -1) return prev
      const target = prev[idx]
      const copy: EditorBlock = {
        ...target,
        id: `block-${target.type}-${Date.now()}`,
        data: JSON.parse(JSON.stringify(target.data)),
      }
      const next = [...prev]
      next.splice(idx + 1, 0, copy)
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  const handleDelete = (blockId: string) => {
    commitBlocks((prev) => prev.filter((b) => b.id !== blockId).map((b, i) => ({ ...b, order: i })))
  }

  const handleSaveSettings = (blockId: string, updatedData: BlockDataMap[BlockType]) => {
    commitBlocks((prev) =>
      prev.map((b) => (b.id === blockId ? ({ ...b, data: updatedData } as EditorBlock) : b)),
    )
  }

  const handlePublish = async () => {
    try {
      setIsPublishing(true)
      const publisher = user?.email || user?.displayName || 'paopornpimon@gmail.com'
      if (activePageId === PA_HOME_LAYOUT_ID) {
        await publishHomeBentoConfig(homeConfig, publisher)
        if (blocks.length > 0) {
          await publishHomeLayout(blocks, publisher)
        } else {
          await resetHomeLayoutToDefault().catch(() => {})
        }
        setNotification({
          type: 'success',
          message: '🚀 เผยแพร่หน้าแรก PA KRUPAO (/) ขึ้น Cloud Firestore สำเร็จแล้ว!',
        })
      } else if (activeBuiltinPage) {
        await publishPageBlocks(activeBuiltinPage.id, activeBuiltinPage.title, blocks, publisher)
        setNotification({
          type: 'success',
          message: `🚀 เผยแพร่บล็อกในหน้า "${activeBuiltinPage.title}" (${activeBuiltinPage.path}) สำเร็จแล้ว!`,
        })
      } else if (activeCustomPage) {
        await publishDynamicPage({ ...activeCustomPage, blocks }, publisher)
        setNotification({
          type: 'success',
          message: `🚀 เผยแพร่หน้า "${activeCustomPage.title}" (/p/${activeCustomPage.slug}) สำเร็จแล้ว!`,
        })
      }
    } catch (error: unknown) {
      const err = error as { message?: string }
      setNotification({
        type: 'error',
        message: `ไม่สามารถเผยแพร่ได้: ${err.message || 'กรุณาตรวจสอบว่าล็อกอินด้วยอีเมลครูเภา'}`,
      })
    } finally {
      setIsPublishing(false)
    }
  }

  const handleResetHomeToBento = async () => {
    if (!window.confirm('ต้องการรีเซ็ตบล็อกเสริมของหน้าแรกกลับเป็นค่าเริ่มต้นใช่หรือไม่?')) return
    try {
      const defaults = getDefaultHomeBentoConfig()
      setHomeConfig(defaults)
      setBlocks([])
      localStorage.removeItem(LOCAL_HOME_CONFIG_KEY)
      localStorage.removeItem(LOCAL_STORAGE_KEY)
      await publishHomeBentoConfig(defaults, user?.email || 'paopornpimon@gmail.com')
      await resetHomeLayoutToDefault().catch(() => {})
      setNotification({
        type: 'success',
        message: 'รีเซ็ตหน้าแรกกลับเป็นค่าเริ่มต้น PA KRUPAO เรียบร้อยแล้ว!',
      })
    } catch (error: unknown) {
      const err = error as { message?: string }
      setNotification({ type: 'error', message: err.message || 'เกิดข้อผิดพลาด' })
    }
  }

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        pageId: activePageId,
        title: activeCustomPage?.title || activeBuiltinPage?.title || 'หน้าแรก PA KRUPAO',
        exportedAt: new Date().toISOString(),
        blocks,
      },
      null,
      2,
    )
    const blob = new Blob([payload], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pa-krupao-${activeCustomPage?.slug || activePageId}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportJson = (text: string) => {
    try {
      const parsed = JSON.parse(text)
      const importedBlocks = Array.isArray(parsed) ? parsed : parsed.blocks
      if (!Array.isArray(importedBlocks)) throw new Error('รูปแบบไฟล์ไม่ถูกต้อง')
      commitBlocks(() => importedBlocks)
      setNotification({ type: 'success', message: `นำเข้า ${importedBlocks.length} บล็อกเรียบร้อยแล้ว!` })
    } catch {
      setNotification({ type: 'error', message: 'ไฟล์ JSON ไม่ถูกต้อง ไม่สามารถนำเข้าได้' })
    }
  }

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverIndex !== index) setDragOverIndex(index)
  }

  const handleDragEnd = () => {
    if (draggedIndex !== null && dragOverIndex !== null && draggedIndex !== dragOverIndex) {
      commitBlocks((prev) => {
        const next = [...prev]
        const [moved] = next.splice(draggedIndex, 1)
        next.splice(dragOverIndex, 0, moved)
        return next.map((b, i) => ({ ...b, order: i }))
      })
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <div className={`visual-editor-page studio-v2 mode-${viewMode}`}>
      <header className="studio-v2-topbar">
        <div className="studio-v2-left">
          <Link to="/" className="editor-back-link">
            ‹ กลับหน้าเว็บ
          </Link>
          <div className="studio-v2-title">
            <strong>PA Studio</strong>
            <span>
              กำลังแก้ไข:{' '}
              {activeCustomPage
                ? `${activeCustomPage.title} (/p/${activeCustomPage.slug})`
                : activeBuiltinPage
                  ? `${activeBuiltinPage.title} (${activeBuiltinPage.path})`
                  : 'หน้าแรก (/)'}
            </span>
          </div>
        </div>

        <div className="studio-v2-center">
          <div className="studio-pill-switch">
            <button
              type="button"
              className={deviceMode === 'desktop' ? 'active' : ''}
              onClick={() => setDeviceMode('desktop')}
              title="มุมมองคอมพิวเตอร์"
            >
              🖥️ จอคอม
            </button>
            <button
              type="button"
              className={deviceMode === 'mobile' ? 'active' : ''}
              onClick={() => setDeviceMode('mobile')}
              title="มุมมองมือถือ"
            >
              📱 มือถือ
            </button>
          </div>

          <div className="studio-pill-switch">
            <button
              type="button"
              className={viewMode === 'edit' ? 'active' : ''}
              onClick={() => setViewMode('edit')}
            >
              ✏️ แก้ไข ({blocks.length})
            </button>
            <button
              type="button"
              className={viewMode === 'student' ? 'active' : ''}
              onClick={() => setViewMode('student')}
            >
              👁️ ดูตัวอย่าง
            </button>
          </div>
        </div>

        <div className="studio-v2-right">
          {activePageId === PA_HOME_LAYOUT_ID && (
            <button
              type="button"
              className="studio-open-live-btn"
              onClick={() => setHeroCustomizerOpen((v) => !v)}
            >
              🎨 แต่งข้อความ Hero
            </button>
          )}
          {activeCustomPage && (
            <Link
              to={`/p/${activeCustomPage.slug}`}
              target="_blank"
              className="studio-open-live-btn"
            >
              เปิดหน้าจริง ↗
            </Link>
          )}
          <button
            type="button"
            className="btn-publish-changes"
            onClick={handlePublish}
            disabled={isPublishing}
          >
            {isPublishing ? '⏳ กำลังเผยแพร่...' : '🚀 เผยแพร่'}
          </button>
          {user && (
            <button type="button" className="btn-editor-logout" onClick={() => logout()}>
              ออก
            </button>
          )}
        </div>
      </header>

      {notification && (
        <div className={`editor-notification-toast toast-${notification.type}`}>
          <span>{notification.message}</span>
          <button type="button" onClick={() => setNotification(null)}>✕</button>
        </div>
      )}

      <div className="studio-v2-workspace">
        <main
          className={`studio-v2-canvas-area device-${deviceMode} ${viewMode === 'student' ? 'canvas-student' : 'canvas-edit'}${activePageId === PA_HOME_LAYOUT_ID ? ' is-wysiwyg-home' : ''}`}
        >
          <div className="studio-v2-canvas-frame">
            {activePageId === PA_HOME_LAYOUT_ID ? (
              <div className="studio-builtin-preview-wrap">
                <div className="studio-builtin-live-preview studio-live-home-preview" aria-label="ตัวอย่างหน้าแรกจริง">
                  <HomePage
                    hideExtraBlocks
                    openHeroCustomizer={heroCustomizerOpen}
                    onCloseHeroCustomizer={() => setHeroCustomizerOpen(false)}
                  />
                </div>
                <div className="studio-builtin-extra-zone">
                  <div className="studio-builtin-zone-label">
                    ➕ บล็อกเนื้อหาเพิ่มเติมของหน้าแรก ({blocks.length} บล็อก) — กดแท็บ แทรก ด้านขวาเพื่อเพิ่มไฟล์ PDF, Google Drive, วิดีโอ หรือข้อความลงหน้าแรกได้เลย
                  </div>
                  {blocks.map((block, index) => (
                    <BlockWrapper
                      key={block.id}
                      block={block}
                      index={index}
                      totalBlocks={blocks.length}
                      viewMode={viewMode}
                      onMoveUp={handleMoveUp}
                      onMoveDown={handleMoveDown}
                      onOpenSettings={(b) => setActiveSettingsBlock(b)}
                      onDuplicate={handleDuplicate}
                      onDelete={handleDelete}
                      onDragStart={handleDragStart}
                      onDragOver={handleDragOver}
                      onDragEnd={handleDragEnd}
                      isDragOver={dragOverIndex === index && draggedIndex !== index}
                    >
                      <BlockRenderer block={block} isEditMode={viewMode === 'edit'} />
                    </BlockWrapper>
                  ))}
                </div>
              </div>
            ) : activeBuiltinPage ? (
              <div className="studio-builtin-preview-wrap">
                <div className="studio-builtin-live-preview" aria-label={`ตัวอย่างหน้า ${activeBuiltinPage.title}`}>
                  {activePageId === 'pa_builtin_aspects' && <AspectsPage hideExtraBlocks />}
                  {activePageId === 'pa_builtin_challenge' && <ChallengePage hideExtraBlocks />}
                  {activePageId === 'pa_builtin_innovations' && <InnovationsPage hideExtraBlocks />}
                  {activePageId === 'pa_builtin_documents' && <DocumentsPage hideExtraBlocks />}
                  {activePageId === 'pa_builtin_about' && <AboutPage hideExtraBlocks />}
                </div>
                <div className="studio-builtin-extra-zone">
                  <div className="studio-builtin-zone-label">
                    ➕ บล็อกเนื้อหาเพิ่มเติมของหน้า &ldquo;{activeBuiltinPage.title}&rdquo; ({blocks.length} บล็อก) — กดแท็บ แทรก ด้านขวาเพื่อเพิ่มวิดีโอ, PDF, ภาพสไลด์ หรือข้อความลงหน้านี้ได้เลย
                  </div>
                  {blocks.map((block, index) => (
                    <BlockWrapper
                      key={block.id}
                      block={block}
                      index={index}
                      totalBlocks={blocks.length}
                      viewMode={viewMode}
                      onMoveUp={handleMoveUp}
                      onMoveDown={handleMoveDown}
                      onOpenSettings={(b) => setActiveSettingsBlock(b)}
                      onDuplicate={handleDuplicate}
                      onDelete={handleDelete}
                      onDragStart={handleDragStart}
                      onDragOver={handleDragOver}
                      onDragEnd={handleDragEnd}
                      isDragOver={dragOverIndex === index && draggedIndex !== index}
                    >
                      <BlockRenderer block={block} isEditMode={viewMode === 'edit'} />
                    </BlockWrapper>
                  ))}
                </div>
              </div>
            ) : blocks.length === 0 ? (
              <div className="editor-empty-placeholder" style={{ margin: '48px auto', maxWidth: '540px' }}>
                <span className="placeholder-icon">🎨</span>
                <h3>หน้านี้ยังว่างเปล่า</h3>
                <p>เลือกบล็อกที่ต้องการจากแถบ <strong>➕ แทรก</strong> ด้านขวาเพื่อเริ่มจัดหน้าได้เลย</p>
              </div>
            ) : (
              blocks.map((block, index) => (
                <BlockWrapper
                  key={block.id}
                  block={block}
                  index={index}
                  totalBlocks={blocks.length}
                  viewMode={viewMode}
                  onMoveUp={handleMoveUp}
                  onMoveDown={handleMoveDown}
                  onOpenSettings={(b) => setActiveSettingsBlock(b)}
                  onDuplicate={handleDuplicate}
                  onDelete={handleDelete}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragEnd={handleDragEnd}
                  isDragOver={dragOverIndex === index && draggedIndex !== index}
                >
                  <BlockRenderer block={block} isEditMode={viewMode === 'edit'} />
                </BlockWrapper>
              ))
            )}
          </div>
        </main>

        {viewMode === 'edit' && (
          <StudioSidebar
            activePageId={activePageId}
            pages={pages}
            onSelectPage={handleSelectPage}
            onCreatePage={handleCreatePage}
            onTogglePageInNav={handleTogglePageInNav}
            onDeletePage={handleDeletePage}
            onAddBlock={handleAddBlock}
            canUndo={historyPast.length > 0}
            canRedo={historyFuture.length > 0}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
            onResetHomeToBento={handleResetHomeToBento}
          />
        )}
      </div>

      <BlockSettingsModal
        block={activeSettingsBlock}
        isOpen={Boolean(activeSettingsBlock)}
        onClose={() => setActiveSettingsBlock(null)}
        onSave={handleSaveSettings}
      />

      <HomeSectionModal
        key={editingHomeSection || 'closed'}
        section={editingHomeSection}
        config={homeConfig}
        onClose={() => setEditingHomeSection(null)}
        onSave={(nextConfig) => setHomeConfig(nextConfig)}
      />
    </div>
  )
}
