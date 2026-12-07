export type NavigationItem = {
  label: string
  to: string
}

export type QuickMenuItem = {
  title: string
  description: string
  symbol: string
  accent: string
  to: string
}

export const navigationItems: NavigationItem[] = [
  { label: 'หน้าแรก', to: '/' },
  { label: 'ด้านที่ 1 การจัดการชั้นเรียน', to: '/aspects/aspect-1' },
  { label: 'ด้านที่ 2 การส่งเสริมและสนับสนุนการจัดการเรียนรู้', to: '/aspects/aspect-2' },
  { label: 'ด้านที่ 3 การพัฒนาตนเองและวิชาชีพ', to: '/aspects/aspect-3' },
]

export const footerNavigationItems: NavigationItem[] = [
  ...navigationItems,
  { label: 'ประเด็นท้าทาย', to: '/challenge' },
  { label: 'คลังเอกสาร PA', to: '/documents' },
  { label: 'ผู้จัดทำ', to: '/about' },
]

export const quickMenuItems: QuickMenuItem[] = [
  {
    title: 'ด้านที่ 1 การจัดการเรียนรู้',
    description: '8 ตัวชี้วัด (1.1–1.8)',
    symbol: '1',
    accent: 'violet',
    to: '/aspects/aspect-1',
  },
  {
    title: 'ด้านที่ 2 ส่งเสริมสนับสนุน',
    description: '4 ตัวชี้วัด & สารสนเทศผู้เรียน',
    symbol: '2',
    accent: 'indigo',
    to: '/aspects/aspect-2',
  },
  {
    title: 'ด้านที่ 3 พัฒนาตนเองฯ',
    description: '3 ตัวชี้วัด • PLC & รางวัล',
    symbol: '3',
    accent: 'purple',
    to: '/aspects/aspect-3',
  },
  {
    title: 'ประเด็นท้าทาย ว.PA',
    description: 'เทคนิคหมวก 6 ใบ ม.1',
    symbol: 'ท',
    accent: 'plum',
    to: '/challenge',
  },
  {
    title: 'คลังเอกสาร PA / SAR',
    description: 'ข้อตกลง บันทึกข้อความ คำสั่ง',
    symbol: 'ค',
    accent: 'blue',
    to: '/documents',
  },
  {
    title: 'ผู้จัดทำข้อตกลง',
    description: 'ประวัติ & ภาระงาน ก.ค.ศ.',
    symbol: 'ภ',
    accent: 'lavender',
    to: '/about',
  },
]
