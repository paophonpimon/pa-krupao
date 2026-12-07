export interface BentoHeroData {
  schoolBadge: string
  titlePrefix: string
  titleHighlight: string
  subtitle: string
  description: string
  bgImageUrl: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
}

export interface BentoProfileData {
  eyebrow: string
  badge: string
  title: string
  description: string
  linkLabel: string
  linkTo: string
}

export interface BentoPillarItem {
  id: string
  icon: string
  accent: 'purple' | 'gold' | 'lavender'
  title: string
  subtitle: string
  to: string
  goldBorder?: boolean
}

export interface BentoSlideItem {
  id: string
  imageUrl: string
  title: string
  caption: string
}

export interface BentoAnnouncementData {
  label: string
  message: string
}

export const defaultBentoHero: BentoHeroData = {
  schoolBadge: '🏫 โรงเรียนคิชฌกูฏวิทยา • ว.PA',
  titlePrefix: 'PA ',
  titleHighlight: 'KRUPAO',
  subtitle: 'ข้อตกลงในการพัฒนางาน (Performance Agreement : PA)',
  description:
    'แฟ้มผลงานการพัฒนางานตามข้อตกลง (ว.PA) ของนางสาวพรพิมล พูลสวัสดิ์ (ครูเภา) กลุ่มสาระการเรียนรู้ภาษาไทย โรงเรียนคิชฌกูฏวิทยา',
  bgImageUrl: '/assets/images/kdc-hero-background.png',
  primaryCta: { label: 'ดูมาตรฐาน ว.PA 3 ด้าน ›', to: '/aspects' },
  secondaryCta: { label: 'ประเด็นท้าทาย ว.PA', to: '/challenge' },
}

export const defaultBentoProfile: BentoProfileData = {
  eyebrow: '✨ ผู้จัดทำข้อตกลง ว.PA',
  badge: 'ปีงบ 2569 ครั้งที่ 1',
  title: 'นางสาวพรพิมล พูลสวัสดิ์ (ครูเภา)',
  description:
    'ครูผู้สอนกลุ่มสาระการเรียนรู้ภาษาไทย โรงเรียนคิชฌกูฏวิทยา อำเภอเขาคิชฌกูฏ จังหวัดจันทบุรี สังกัด สพม.จันทบุรี ตราด',
  linkLabel: 'ดูประวัติ & ภาระงาน ก.ค.ศ.',
  linkTo: '/about',
}

export const defaultBentoPillars: BentoPillarItem[] = [
  {
    id: 'pillar-lessons',
    icon: '📋',
    accent: 'lavender',
    title: 'มาตรฐาน ว.PA 3 ด้าน',
    subtitle: 'ครบ 15 ตัวชี้วัดพร้อมหลักฐานเชิงประจักษ์',
    to: '/aspects',
  },
  {
    id: 'pillar-docs',
    icon: '📄',
    accent: 'gold',
    title: 'คลังเอกสาร PA / SAR',
    subtitle: 'ข้อตกลง บันทึกข้อความ SAR และคำสั่ง',
    to: '/documents',
    goldBorder: true,
  },
  {
    id: 'pillar-media',
    icon: '🏆',
    accent: 'purple',
    title: 'นวัตกรรม & ผลงานเด่น',
    subtitle: 'ห้องสมุดพูดได้ • วิจัย ม.5 • รางวัลครูสอนดี',
    to: '/innovations',
  },
]

export const defaultBentoSlides: BentoSlideItem[] = [
  {
    id: 'slide-1',
    imageUrl: '/assets/images/thai-pa/scene-literature.jpg',
    title: 'มาตรฐานตำแหน่ง ว.PA 3 ด้าน 15 ตัวชี้วัด',
    caption: 'รวบรวมเอกสาร ร่องรอยหลักฐาน และข้อมูลสารสนเทศผู้เรียนอย่างเป็นระบบ',
  },
  {
    id: 'slide-2',
    imageUrl: '/assets/images/kdc-hero-background2.png',
    title: 'ประเด็นท้าทาย & นวัตกรรมห้องสมุดพูดได้',
    caption: 'เทคนิคหมวก 6 ใบ ม.1 • วิจัยในชั้นเรียน ม.5 • Best Practices ระดับดีเยี่ยม',
  },
]

export const defaultBentoAnnouncement: BentoAnnouncementData = {
  label: '📌 รอบการประเมินปัจจุบัน',
  message:
    'ปีงบประมาณ 2569 ครั้งที่ 1 (1 ตุลาคม 2568 – 31 มีนาคม 2569) • คณะกรรมการสามารถคลิกเปิดอ่านเอกสาร PA, บันทึกข้อความ, SAR และหลักฐานทั้ง 15 ตัวชี้วัดได้ทันที',
}
