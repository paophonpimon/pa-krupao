import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'

export type HeroTitleColorMode = 'gold-gradient' | 'solid' | 'custom-gradient'
export type HeroTextAlign = 'center' | 'left' | 'right'

export interface PaHeroSlideConfig {
  id: string
  imageUrl: string
  thumbUrl: string
  photoPos: string
  // Giant title
  titleText: string
  titleFont: string
  titleSizePx: number
  titleWeight: number
  titleColorMode: HeroTitleColorMode
  titleColor: string
  titleColorEnd: string
  titleGlowColor: string
  titleGlowStrength: number
  titleTopOffset: number
  // Caption heading
  captionTitle: string
  captionTitleFont: string
  captionTitleSizePx: number
  captionTitleColor: string
  // Caption detail lines
  captionSubLines: string[]
  captionSubFont: string
  captionSubSizePx: number
  captionSubColor: string
  // Caption footer/meta line
  captionDesc: string
  captionDescSizePx: number
  captionDescColor: string
  // Spacing & effects
  captionGapPx: number
  captionLineGapPx: number
  captionShadowStrength: number
  captionBgOpacity: number
  textAlign: HeroTextAlign
}

export const THAI_FONT_OPTIONS: Array<{ value: string; label: string; sample: string }> = [
  { value: "'K2D', sans-serif", label: 'K2D (ค่าเริ่มต้น — ทันสมัย อ่านง่าย)', sample: 'E-Portfolio ว.PA' },
  { value: "'Prompt', sans-serif", label: 'Prompt (เรียบหรู สะอาดตา)', sample: 'E-Portfolio ว.PA' },
  { value: "'Kanit', sans-serif", label: 'Kanit (คมชัด มีพลัง)', sample: 'E-Portfolio ว.PA' },
  { value: "'Sarabun', sans-serif", label: 'Sarabun (ราชการ ทางการ)', sample: 'E-Portfolio ว.PA' },
  { value: "'Noto Sans Thai', sans-serif", label: 'Noto Sans Thai (มาตรฐานสากล)', sample: 'E-Portfolio ว.PA' },
  { value: "'Mitr', sans-serif", label: 'Mitr (โค้งมน เป็นกันเอง)', sample: 'E-Portfolio ว.PA' },
  { value: "'Chakra Petch', sans-serif", label: 'Chakra Petch (เหลี่ยมโมเดิร์น ดิจิทัล)', sample: 'E-Portfolio ว.PA' },
  { value: "'Charm', cursive", label: 'Charm (ลายมือไทยวิจิตร ภาษาไทย)', sample: 'E-Portfolio ว.PA' },
  { value: "'Sriracha', cursive", label: 'Sriracha (ลายมือน่ารัก มีสไตล์)', sample: 'E-Portfolio ว.PA' },
  { value: "'Itim', cursive", label: 'Itim (ลายมืออบอุ่น สบายตา)', sample: 'E-Portfolio ว.PA' },
]

export const DEFAULT_PA_HERO_SLIDES: PaHeroSlideConfig[] = [
  {
    id: 'slide-pa-home',
    imageUrl: '/assets/images/kdc-hero-background.png',
    thumbUrl: '/assets/images/kdc-hero-background.png',
    photoPos: 'center 58%',
    titleText: 'E-Portfolio',
    titleFont: "'K2D', sans-serif",
    titleSizePx: 132,
    titleWeight: 800,
    titleColorMode: 'gold-gradient',
    titleColor: '#ffffff',
    titleColorEnd: '#e5a632',
    titleGlowColor: '#ffd666',
    titleGlowStrength: 34,
    titleTopOffset: 0,
    captionTitle: 'การพัฒนางานตามข้อตกลง',
    captionTitleFont: "'K2D', sans-serif",
    captionTitleSizePx: 34,
    captionTitleColor: '#ffffff',
    captionSubLines: [
      '(Performance Agreement : PA)',
      'ตำแหน่ง ครู  วิทยฐานะ -  และการประเมินผลการปฏิบัติงาน',
      'ประจำปีงบประมาณ 2569 ครั้งที่ 1 (1 ตุลาคม 2568 – 31 มีนาคม 2569)',
    ],
    captionSubFont: "'K2D', sans-serif",
    captionSubSizePx: 20,
    captionSubColor: '#ffffff',
    captionDesc: 'นางสาวพรพิมล พูลสวัสดิ์ (ครูเภา) • โรงเรียนคิชฌกูฏวิทยา',
    captionDescSizePx: 17,
    captionDescColor: '#fff2c6',
    captionGapPx: 28,
    captionLineGapPx: 5,
    captionShadowStrength: 85,
    captionBgOpacity: 0,
    textAlign: 'center',
  },
  {
    id: 'slide-pa-aspects',
    imageUrl: '/assets/images/thai-pa/scene-literature.jpg',
    thumbUrl: '/assets/images/thai-pa/scene-literature.jpg',
    photoPos: 'center 46%',
    titleText: 'ว.PA 3 ด้าน',
    titleFont: "'K2D', sans-serif",
    titleSizePx: 124,
    titleWeight: 800,
    titleColorMode: 'gold-gradient',
    titleColor: '#ffffff',
    titleColorEnd: '#e5a632',
    titleGlowColor: '#ffd666',
    titleGlowStrength: 32,
    titleTopOffset: 0,
    captionTitle: 'ข้อตกลงตามมาตรฐานตำแหน่ง 3 ด้าน 15 ตัวชี้วัด',
    captionTitleFont: "'K2D', sans-serif",
    captionTitleSizePx: 32,
    captionTitleColor: '#ffffff',
    captionSubLines: [
      'ด้านที่ 1 การจัดการเรียนรู้ • ด้านที่ 2 การส่งเสริมและสนับสนุน',
      'ด้านที่ 3 การพัฒนาตนเองและวิชาชีพ พร้อมข้อมูลสารสนเทศผู้เรียน',
    ],
    captionSubFont: "'K2D', sans-serif",
    captionSubSizePx: 19,
    captionSubColor: '#ffffff',
    captionDesc: 'กลุ่มสาระการเรียนรู้ภาษาไทย • โรงเรียนคิชฌกูฏวิทยา',
    captionDescSizePx: 17,
    captionDescColor: '#fff2c6',
    captionGapPx: 28,
    captionLineGapPx: 5,
    captionShadowStrength: 85,
    captionBgOpacity: 0,
    textAlign: 'center',
  },
  {
    id: 'slide-pa-innovation',
    imageUrl: '/assets/images/kdc-hero-background2.png',
    thumbUrl: '/assets/images/kdc-hero-background2.png',
    photoPos: 'center 48%',
    titleText: 'ประเด็นท้าทาย',
    titleFont: "'K2D', sans-serif",
    titleSizePx: 120,
    titleWeight: 800,
    titleColorMode: 'gold-gradient',
    titleColor: '#ffffff',
    titleColorEnd: '#e5a632',
    titleGlowColor: '#ffd666',
    titleGlowStrength: 32,
    titleTopOffset: 0,
    captionTitle: 'การประเมินผลการปฏิบัติงาน & นวัตกรรมเด่น',
    captionTitleFont: "'K2D', sans-serif",
    captionTitleSizePx: 32,
    captionTitleColor: '#ffffff',
    captionSubLines: [
      'ประเด็นท้าทาย ม.1 เทคนิคหมวก 6 ใบ • วิจัยในชั้นเรียน ม.5 Mind Mapping',
      'นวัตกรรมห้องสมุดพูดได้ (Best Practices) • รางวัลครูสอนดี',
    ],
    captionSubFont: "'K2D', sans-serif",
    captionSubSizePx: 19,
    captionSubColor: '#ffffff',
    captionDesc: 'ประจำปีงบประมาณ 2569 ครั้งที่ 1',
    captionDescSizePx: 17,
    captionDescColor: '#fff2c6',
    captionGapPx: 28,
    captionLineGapPx: 5,
    captionShadowStrength: 85,
    captionBgOpacity: 0,
    textAlign: 'center',
  },
]

const HERO_SLIDES_DOC_REF = doc(db, 'site_config', 'pa_hero_slides')

function mergeSlides(rawSlides: unknown): PaHeroSlideConfig[] {
  if (!Array.isArray(rawSlides) || rawSlides.length === 0) {
    return DEFAULT_PA_HERO_SLIDES.map((s) => ({ ...s, captionSubLines: [...s.captionSubLines] }))
  }

  return DEFAULT_PA_HERO_SLIDES.map((base, idx) => {
    const incoming = rawSlides[idx] as Partial<PaHeroSlideConfig> | undefined
    if (!incoming || typeof incoming !== 'object') {
      return { ...base, captionSubLines: [...base.captionSubLines] }
    }
    return {
      ...base,
      ...incoming,
      captionSubLines: Array.isArray(incoming.captionSubLines)
        ? incoming.captionSubLines.map((l) => String(l))
        : [...base.captionSubLines],
    }
  })
}

export function subscribeToPaHeroSlides(
  onUpdate: (slides: PaHeroSlideConfig[]) => void,
): () => void {
  try {
    return onSnapshot(
      HERO_SLIDES_DOC_REF,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as { slides?: unknown }
          onUpdate(mergeSlides(data.slides))
          return
        }
        onUpdate(mergeSlides(null))
      },
      () => onUpdate(mergeSlides(null)),
    )
  } catch {
    onUpdate(mergeSlides(null))
    return () => {}
  }
}

export async function savePaHeroSlides(
  slides: PaHeroSlideConfig[],
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  await setDoc(HERO_SLIDES_DOC_REF, {
    slides,
    updatedAt: serverTimestamp(),
    publishedBy: publishedBy || 'paopornpimon@gmail.com',
  })
}

export async function resetPaHeroSlides(
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<PaHeroSlideConfig[]> {
  const defaults = mergeSlides(null)
  await savePaHeroSlides(defaults, publishedBy)
  return defaults
}
