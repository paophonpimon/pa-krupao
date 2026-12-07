export type ClassroomAccent = 'pink' | 'blue' | 'orange' | 'green' | 'purple'

export type Classroom = {
  id: string
  title: string
  code: string
  room: string
  level: string
  category: string
  students: number
  symbol: string
  accent: ClassroomAccent
  description: string
  featured?: boolean
  lessonTitles: string[]
  mediaTitles: string[]
  downloadTitles: string[]
}

export const classrooms: Classroom[] = [
  {
    id: 'thai-1-m21101',
    title: 'ภาษาไทย 1',
    code: 'ท21101',
    room: 'มัธยมศึกษาปีที่ 1',
    level: 'มัธยมศึกษาปีที่ 1',
    category: 'ภาษาไทย',
    students: 76,
    symbol: 'ท',
    accent: 'pink',
    description:
      'เรียนรู้หลักภาษาไทย การอ่านจับใจความ การเขียนสื่อสาร และวรรณคดีพื้นฐานอย่างสร้างสรรค์ ผ่านสื่อการสอนและกิจกรรมในชั้นเรียน',
    featured: true,
    lessonTitles: [
      'การอ่านออกเสียงและการอ่านจับใจความ',
      'เสียงและคำในภาษาไทย',
      'การเขียนสื่อสารและเล่าเรื่อง',
      'วรรณคดีและวรรณกรรม ม.1',
    ],
    mediaTitles: ['วิดีโอทบทวนหลักภาษา ม.1', 'เกมจับคู่คำศัพท์และชนิดของคำ'],
    downloadTitles: ['ใบงานการอ่านจับใจความ ม.1', 'ใบความรู้เสียงและคำในภาษาไทย'],
  },
  {
    id: 'thai-3-m32101',
    title: 'ภาษาไทย 3',
    code: 'ท32101',
    room: 'มัธยมศึกษาปีที่ 5',
    level: 'มัธยมศึกษาปีที่ 5',
    category: 'ภาษาไทย',
    students: 40,
    symbol: 'ท',
    accent: 'purple',
    description:
      'พัฒนาทักษะการอ่านเชิงวิเคราะห์ การเขียนเชิงวิชาการ การใช้ภาษาสื่อสารระดับสูง และการพินิจคุณค่าวรรณคดีไทยระดับมัธยมปลาย',
    featured: true,
    lessonTitles: [
      'การอ่านวิเคราะห์และประเมินค่าสาร',
      'การใช้ภาษาเพื่อการสื่อสารและโต้แย้งอย่างมีเหตุผล',
      'การเขียนเชิงวิชาการและบทความ',
      'วรรณคดีวิจักษ์ ม.5',
    ],
    mediaTitles: ['วิดีโอวิเคราะห์วรรณคดี ม.5', 'สไลด์การเขียนเชิงวิชาการ'],
    downloadTitles: ['แบบฝึกการอ่านวิเคราะห์ ม.5', 'ใบงานพินิจคุณค่าวรรณคดี'],
  },
  {
    id: 'anti-corruption-1-s20237',
    title: 'การป้องกันการทุจริต 1',
    code: 'ส20237',
    room: 'มัธยมศึกษาปีที่ 1',
    level: 'มัธยมศึกษาปีที่ 1',
    category: 'รายวิชาเพิ่มเติม',
    students: 76,
    symbol: 'ป',
    accent: 'orange',
    description:
      'ปลูกฝังจิตสำนึกความซื่อสัตย์สุจริต การคิดแยกแยะประโยชน์ส่วนตนกับประโยชน์ส่วนรวม และแนวทางการป้องกันการทุจริตในชีวิตประจำวัน',
    featured: true,
    lessonTitles: [
      'การคิดแยกแยะระหว่างผลประโยชน์ส่วนตนและส่วนรวม',
      'ความละอายและความไม่ทนต่อการทุจริต',
      'STRONG : จิตพอเพียงต้านทุจริต',
      'พลเมืองกับความรับผิดชอบต่อสังคม',
    ],
    mediaTitles: ['วิดีโอกรณีศึกษาต้านทุจริต', 'กิจกรรมวิเคราะห์สถานการณ์จำลอง'],
    downloadTitles: ['ใบงานการคิดแยกแยะผลประโยชน์', 'แบบบันทึกกิจกรรม STRONG'],
  },
  {
    id: 'civic-duties-1-s20231',
    title: 'หน้าที่พลเมือง 1',
    code: 'ส20231',
    room: 'มัธยมศึกษาปีที่ 1',
    level: 'มัธยมศึกษาปีที่ 1',
    category: 'สังคมศึกษาฯ',
    students: 38,
    symbol: 'ห',
    accent: 'blue',
    description:
      'เรียนรู้บทบาทหน้าที่ของพลเมืองดี การอยู่ร่วมกันในสังคมพหุวัฒนธรรม มารยาทไทย ความมีวินัย และการมีส่วนร่วมอย่างสร้างสรรค์',
    featured: true,
    lessonTitles: [
      'ความเป็นไทยและมารยาทในสังคม',
      'รักชาติ ยึดมั่นในศาสนา และเทิดทูนสถาบัน',
      'ความเป็นพลเมืองดีในระบอบประชาธิปไตย',
      'ความปรองดองสมานฉันท์และวินัยในตนเอง',
    ],
    mediaTitles: ['วิดีโอพลเมืองดีในยุคดิจิทัล', 'เกมสถานการณ์มารยาทไทย'],
    downloadTitles: ['ใบงานบทบาทหน้าที่พลเมืองดี', 'แบบประเมินคุณลักษณะอันพึงประสงค์'],
  },
]

export const featuredClassrooms = classrooms.filter((classroom) => classroom.featured)

export const classroomLevels = ['ทั้งหมด', ...new Set(classrooms.map((item) => item.level))]
export const classroomCategories = ['ทุกหมวดวิชา', ...new Set(classrooms.map((item) => item.category))]
