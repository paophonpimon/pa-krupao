export type MediaCategory = 'video' | 'audio' | 'resource' | 'game'

export type MediaItem = {
  id: string
  title: string
  category: MediaCategory
  categoryLabel: string
  description: string
  subject: string
  symbol: string
}

export const mediaItems: MediaItem[] = [
  {
    id: 'video-reading',
    title: 'อ่านจับใจความใน 5 ขั้นตอน',
    category: 'video',
    categoryLabel: 'วิดีโอ',
    description: 'วิดีโอสรุปเทคนิคการอ่านและหาใจความสำคัญ',
    subject: 'ภาษาไทย',
    symbol: 'ว',
  },
  {
    id: 'video-literature',
    title: 'วรรณคดีมีอะไรซ่อนอยู่',
    category: 'video',
    categoryLabel: 'วิดีโอ',
    description: 'ชวนสังเกตภาษา ตัวละคร และแนวคิดในวรรณคดี',
    subject: 'วรรณคดี',
    symbol: 'ว',
  },
  {
    id: 'audio-pronunciation',
    title: 'ฝึกอ่านออกเสียงอย่างมั่นใจ',
    category: 'audio',
    categoryLabel: 'เสียง',
    description: 'ตัวอย่างการเว้นจังหวะและใช้น้ำเสียงให้เหมาะสม',
    subject: 'การอ่าน',
    symbol: 'ส',
  },
  {
    id: 'audio-local',
    title: 'คลังเสียงคำท้องถิ่น',
    category: 'audio',
    categoryLabel: 'เสียง',
    description: 'ฟังคำท้องถิ่นพร้อมตัวอย่างการใช้ในชีวิตประจำวัน',
    subject: 'ภาษาและวัฒนธรรม',
    symbol: 'ส',
  },
  {
    id: 'resource-writing',
    title: 'แผนผังช่วยวางโครงเรื่อง',
    category: 'resource',
    categoryLabel: 'สื่อประกอบ',
    description: 'สื่อภาพสำหรับจัดลำดับแนวคิดก่อนเริ่มเขียน',
    subject: 'การเขียน',
    symbol: 'ช',
  },
  {
    id: 'resource-sentence',
    title: 'การ์ดประโยคชวนคิด',
    category: 'resource',
    categoryLabel: 'สื่อประกอบ',
    description: 'ชุดข้อความสำหรับฝึกวิเคราะห์โครงสร้างประโยค',
    subject: 'หลักภาษา',
    symbol: 'ช',
  },
  {
    id: 'game-word-match',
    title: 'เกมจับคู่คำและความหมาย',
    category: 'game',
    categoryLabel: 'เกมและกิจกรรม',
    description: 'กิจกรรมทบทวนคำศัพท์แบบเล่นเป็นคู่หรือกลุ่ม',
    subject: 'ภาษาไทย',
    symbol: 'ก',
  },
  {
    id: 'game-news-check',
    title: 'นักสืบข่าวจริง',
    category: 'game',
    categoryLabel: 'เกมและกิจกรรม',
    description: 'เกมฝึกแยกข้อเท็จจริง ข้อคิดเห็น และหลักฐาน',
    subject: 'การอ่านเชิงวิเคราะห์',
    symbol: 'ก',
  },
]

export const mediaCategories = [
  { value: 'all', label: 'ทุกหมวด' },
  { value: 'video', label: 'วิดีโอ' },
  { value: 'audio', label: 'เสียง' },
  { value: 'resource', label: 'สื่อประกอบ' },
  { value: 'game', label: 'เกมและกิจกรรม' },
] as const
