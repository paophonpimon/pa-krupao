import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import {
  defaultBentoAnnouncement,
  defaultBentoHero,
  defaultBentoPillars,
  defaultBentoProfile,
  defaultBentoSlides,
  type BentoAnnouncementData,
  type BentoHeroData,
  type BentoPillarItem,
  type BentoProfileData,
  type BentoSlideItem,
} from '../data/bentoHome'
import { db } from '../lib/firebase'

export interface HomeBentoConfig {
  hero: BentoHeroData
  typewriterPhrases: string[]
  pillars: BentoPillarItem[]
  slides: BentoSlideItem[]
  announcement: BentoAnnouncementData
  profile: BentoProfileData
}

export const DEFAULT_TYPEWRITER_PHRASES = [
  'ข้อตกลงในการพัฒนางาน (ว.PA) ✨',
  'มาตรฐานตำแหน่ง 3 ด้าน 15 ตัวชี้วัด 📋',
  'ประเด็นท้าทาย เทคนิคหมวก 6 ใบ 🎩',
  'นวัตกรรมห้องสมุดพูดได้ Best Practices 🏆',
]

export function getDefaultHomeBentoConfig(): HomeBentoConfig {
  return {
    hero: {
      ...defaultBentoHero,
      primaryCta: { ...defaultBentoHero.primaryCta },
      secondaryCta: { ...defaultBentoHero.secondaryCta },
    },
    typewriterPhrases: [...DEFAULT_TYPEWRITER_PHRASES],
    pillars: defaultBentoPillars.map((p) => ({ ...p })),
    slides: defaultBentoSlides.map((s) => ({ ...s })),
    announcement: { ...defaultBentoAnnouncement },
    profile: { ...defaultBentoProfile },
  }
}

// Isolated PA KRUPAO site_config document (never overwrite KDC's site_config/home_bento!)
const HOME_BENTO_DOC_REF = doc(db, 'site_config', 'pa_home_bento')

function mergeConfig(raw: Record<string, unknown> | undefined): HomeBentoConfig {
  const base = getDefaultHomeBentoConfig()
  if (!raw) return base

  const bentoMap = (raw.bento as Record<string, unknown> | undefined) || {}
  return {
    hero: raw.hero ? { ...base.hero, ...(raw.hero as Partial<BentoHeroData>) } : base.hero,
    typewriterPhrases:
      Array.isArray(bentoMap.typewriterPhrases) && bentoMap.typewriterPhrases.length > 0
        ? (bentoMap.typewriterPhrases as string[])
        : base.typewriterPhrases,
    pillars:
      Array.isArray(raw.pillars) && raw.pillars.length > 0
        ? (raw.pillars as BentoPillarItem[])
        : base.pillars,
    slides:
      Array.isArray(raw.slides) && raw.slides.length > 0
        ? (raw.slides as BentoSlideItem[])
        : base.slides,
    announcement: raw.announcement
      ? { ...base.announcement, ...(raw.announcement as Partial<BentoAnnouncementData>) }
      : base.announcement,
    profile: raw.profile
      ? { ...base.profile, ...(raw.profile as Partial<BentoProfileData>) }
      : base.profile,
  }
}

export async function publishHomeBentoConfig(
  config: HomeBentoConfig,
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  await setDoc(HOME_BENTO_DOC_REF, {
    hero: config.hero,
    profile: config.profile,
    pillars: config.pillars,
    slides: config.slides,
    announcement: config.announcement,
    bento: {
      typewriterPhrases: config.typewriterPhrases,
    },
    updatedAt: serverTimestamp(),
    publishedBy,
  })
}

export async function fetchHomeBentoConfig(): Promise<HomeBentoConfig> {
  try {
    const snap = await getDoc(HOME_BENTO_DOC_REF)
    if (snap.exists()) {
      return mergeConfig(snap.data() as Record<string, unknown>)
    }
  } catch (error) {
    console.warn('[PA KRUPAO Firebase] Could not fetch pa_home_bento config:', error)
  }
  return getDefaultHomeBentoConfig()
}

export function subscribeToHomeBentoConfig(
  onUpdate: (config: HomeBentoConfig) => void,
): () => void {
  try {
    return onSnapshot(
      HOME_BENTO_DOC_REF,
      (snap) => {
        if (snap.exists()) {
          onUpdate(mergeConfig(snap.data() as Record<string, unknown>))
        } else {
          onUpdate(getDefaultHomeBentoConfig())
        }
      },
      (error) => {
        console.warn('[PA KRUPAO Firebase] pa_home_bento snapshot error:', error)
        onUpdate(getDefaultHomeBentoConfig())
      },
    )
  } catch {
    onUpdate(getDefaultHomeBentoConfig())
    return () => {}
  }
}
