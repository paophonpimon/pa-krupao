export type Lesson = {
  id: string
  title: string
  subject: string
  level: string
  description: string
  symbol: string
  accent: 'pink' | 'blue' | 'orange' | 'green' | 'purple'
}

export const lessons: Lesson[] = [
  {
    id: 'thai1-reading',
    title: 'การอ่านจับใจความและการสรุปความ',
    subject: 'ภาษาไทย 1',
    level: 'มัธยมศึกษาปีที่ 1',
    description: 'ฝึกค้นหาประเด็นสำคัญ แยกข้อเท็จจริง–ข้อคิดเห็น และสรุปใจความจากเรื่องที่อ่านอย่างเป็นขั้นตอน',
    symbol: 'อ',
    accent: 'pink',
  },
  {
    id: 'thai1-sounds-words',
    title: 'เสียงและคำในภาษาไทย',
    subject: 'ภาษาไทย 1',
    level: 'มัธยมศึกษาปีที่ 1',
    description: 'ทบทวนระบบเสียงพยัญชนะ สระ วรรณยุกต์ และการสร้างคำในภาษาไทยผ่านตัวอย่างและกิจกรรมสั้น ๆ',
    symbol: 'ค',
    accent: 'pink',
  },
  {
    id: 'thai3-critical-reading',
    title: 'การอ่านวิเคราะห์และประเมินค่าสาร',
    subject: 'ภาษาไทย 3',
    level: 'มัธยมศึกษาปีที่ 5',
    description: 'วิเคราะห์กลวิธีการนำเสนอ น้ำเสียง เจตนาของผู้เขียน และประเมินความน่าเชื่อถือของสารในสื่อยุคดิจิทัล',
    symbol: 'ว',
    accent: 'purple',
  },
  {
    id: 'thai3-literature',
    title: 'พินิจคุณค่าวรรณคดีวิจักษ์ ม.5',
    subject: 'ภาษาไทย 3',
    level: 'มัธยมศึกษาปีที่ 5',
    description: 'ศึกษาคุณค่าด้านวรรณศิลป์ สังคม วัฒนธรรม และแนวคิดจากวรรณคดีไทยระดับมัธยมศึกษาตอนปลาย',
    symbol: 'ล',
    accent: 'purple',
  },
  {
    id: 'anticorruption-strong',
    title: 'STRONG : จิตพอเพียงต้านทุจริต',
    subject: 'การป้องกันการทุจริต 1',
    level: 'มัธยมศึกษาปีที่ 1',
    description: 'เรียนรู้การคิดแยกแยะประโยชน์ส่วนตนกับประโยชน์ส่วนรวม และสร้างวัฒนธรรมความสุจริตในโรงเรียน',
    symbol: 'ป',
    accent: 'orange',
  },
  {
    id: 'civic-good-citizen',
    title: 'พลเมืองดีและมารยาทไทยในสังคม',
    subject: 'หน้าที่พลเมือง 1',
    level: 'มัธยมศึกษาปีที่ 1',
    description: 'เข้าใจสิทธิ หน้าที่ ความมีวินัย และการอยู่ร่วมกันอย่างเคารพความแตกต่างในสังคมประชาธิปไตย',
    symbol: 'ห',
    accent: 'blue',
  },
]

export const lessonSubjects = ['ทุกรายวิชา', ...new Set(lessons.map((item) => item.subject))]
export const lessonLevels = ['ทุกระดับชั้น', ...new Set(lessons.map((item) => item.level))]
