import type { Classroom } from './classrooms'

export type KnowledgeItemType = 'slide' | 'video' | 'pdf' | 'link'

export interface UnitKnowledgeCard {
  id: string
  title: string
  subtitle?: string
  icon: string
  accent: 'purple' | 'gold' | 'pink' | 'blue' | 'green'
  type: KnowledgeItemType
  url?: string
}

export interface UnitResourceLink {
  id: string
  label: string
  meta?: string
  url?: string
}

export interface UnitTextbookCard {
  title: string
  subtitle: string
  badge: string
  accent: 'purple' | 'gold' | 'green' | 'blue'
  url?: string
}

export interface LearningUnit {
  id: string
  unitNumber: number
  title: string
  summary?: string
  knowledgeCards: UnitKnowledgeCard[]
  worksheets: UnitResourceLink[]
  videos: UnitResourceLink[]
  textbook: UnitTextbookCard
  quizzes: UnitResourceLink[]
}

export interface TeachingPlanDoc {
  id: string
  title: string
  subtitle: string
  fileType: 'PDF' | 'DOCX' | 'SLIDES'
  size: string
  url?: string
}

export interface CoursePageContent {
  units: LearningUnit[]
  teachingPlans: TeachingPlanDoc[]
}

const courseUnitsMap: Record<string, CoursePageContent> = {
  'thai-1-m21101': {
    units: [
      {
        id: 'u1',
        unitNumber: 1,
        title: 'การอ่านออกเสียงและการอ่านจับใจความ',
        summary: 'ฝึกจับประเด็นสำคัญ แยกข้อเท็จจริง–ข้อคิดเห็น และสรุปความจากบทอ่านร่วมสมัย',
        knowledgeCards: [
          {
            id: 'k1-1',
            title: 'หลักการอ่านจับใจความ 5 ขั้น',
            subtitle: 'สไลด์สรุปเนื้อหา',
            icon: '📖',
            accent: 'purple',
            type: 'slide',
          },
          {
            id: 'k1-2',
            title: 'การแยกข้อเท็จจริงและข้อคิดเห็น',
            subtitle: 'ใบความรู้พร้อมตัวอย่าง',
            icon: '🔍',
            accent: 'gold',
            type: 'pdf',
          },
          {
            id: 'k1-3',
            title: 'เทคนิคการอ่านออกเสียงร้อยแก้ว',
            subtitle: 'วิดีโออธิบาย 8 นาที',
            icon: '🎙️',
            accent: 'pink',
            type: 'video',
          },
        ],
        worksheets: [
          { id: 'w1-1', label: 'ใบงานที่ 1.1 จับใจความจากข่าว', meta: 'PDF' },
          { id: 'w1-2', label: 'ใบงานที่ 1.2 แยกข้อเท็จจริง–ข้อคิดเห็น', meta: 'PDF' },
          { id: 'w1-3', label: 'แบบฝึกทักษะการย่อความ', meta: 'PDF' },
        ],
        videos: [
          { id: 'v1-1', label: 'YouTube: เทคนิคอ่านจับใจความให้ไว', meta: '10 นาที' },
          { id: 'v1-2', label: 'คลังบทความฝึกอ่าน ม.1', meta: 'เว็บไซต์' },
        ],
        textbook: {
          title: 'หนังสือเรียนภาษาไทย ม.1',
          subtitle: 'หน่วยที่ 1 • วิวิธภาษา',
          badge: 'E-BOOK / PDF',
          accent: 'purple',
        },
        quizzes: [
          { id: 'q1-1', label: 'แบบทดสอบก่อนเรียน หน่วยที่ 1', meta: 'Google Forms' },
          { id: 'q1-2', label: 'แบบทดสอบหลังเรียน หน่วยที่ 1', meta: '10 ข้อ' },
        ],
      },
      {
        id: 'u2',
        unitNumber: 2,
        title: 'เสียงและคำในภาษาไทย',
        summary: 'เรียนรู้ระบบเสียงในภาษาไทย การประสมอักษร คำพยางค์เดียว–หลายพยางค์ และชนิดของคำ',
        knowledgeCards: [
          {
            id: 'k2-1',
            title: 'ระบบเสียงพยัญชนะ สระ และวรรณยุกต์',
            subtitle: 'อินโฟกราฟิกสรุปจำง่าย',
            icon: '🏷️',
            accent: 'blue',
            type: 'slide',
          },
          {
            id: 'k2-2',
            title: 'คำเป็น คำตาย และการผันวรรณยุกต์',
            subtitle: 'ใบความรู้ PDF',
            icon: '⚡',
            accent: 'green',
            type: 'pdf',
          },
          {
            id: 'k2-3',
            title: 'การสร้างคำและชนิดของคำเบื้องต้น',
            subtitle: 'วิดีโอทบทวน',
            icon: '🧩',
            accent: 'purple',
            type: 'video',
          },
        ],
        worksheets: [
          { id: 'w2-1', label: 'ใบงานที่ 2.1 จำแนกคำเป็น–คำตาย', meta: 'PDF' },
          { id: 'w2-2', label: 'ใบงานที่ 2.2 การผันวรรณยุกต์', meta: 'PDF' },
        ],
        videos: [
          { id: 'v2-1', label: 'YouTube: เสียงในภาษาไทยจำง่ายใน 10 นาที', meta: '10 นาที' },
          { id: 'v2-2', label: 'เกมแยกคำเป็น–คำตาย (Wordwall)', meta: 'กิจกรรม' },
        ],
        textbook: {
          title: 'หลักภาษาและการใช้ภาษา ม.1',
          subtitle: 'หน่วยที่ 2 • เสียงและคำ',
          badge: 'SLIDES / PDF',
          accent: 'gold',
        },
        quizzes: [
          { id: 'q2-1', label: 'แบบทดสอบย่อย หน่วยที่ 2', meta: 'Google Forms' },
          { id: 'q2-2', label: 'Quizizz ทบทวนก่อนสอบกลางภาค', meta: '15 ข้อ' },
        ],
      },
      {
        id: 'u3',
        unitNumber: 3,
        title: 'การเขียนสื่อสารและวรรณคดี ม.1',
        summary: 'วางโครงเรื่อง เล่าประสบการณ์อย่างสร้างสรรค์ และศึกษาวรรณคดีสำคัญระดับ ม.1',
        knowledgeCards: [
          {
            id: 'k3-1',
            title: 'การวางโครงเรื่องและเขียนเล่าเรื่อง',
            subtitle: 'สไลด์ประกอบการสอน',
            icon: '🗺️',
            accent: 'gold',
            type: 'slide',
          },
          {
            id: 'k3-2',
            title: 'นิราศภูเขาทอง & กาพย์พระไชยสุริยา',
            subtitle: 'สรุปเนื้อหาและข้อคิด',
            icon: '✨',
            accent: 'pink',
            type: 'pdf',
          },
        ],
        worksheets: [
          { id: 'w3-1', label: 'ใบงานที่ 3.1 แผนผังโครงเรื่องของฉัน', meta: 'PDF' },
          { id: 'w3-2', label: 'ใบงานวิเคราะห์คุณค่าวรรณคดี', meta: 'PDF' },
        ],
        videos: [
          { id: 'v3-1', label: 'YouTube: สรุปนิราศภูเขาทอง สุนทรภู่', meta: '9 นาที' },
        ],
        textbook: {
          title: 'วรรณคดีวิจักษ์ ม.1',
          subtitle: 'หน่วยที่ 3 • รวมบทวิเคราะห์',
          badge: 'PDF',
          accent: 'green',
        },
        quizzes: [
          { id: 'q3-1', label: 'แบบทดสอบหลังเรียน หน่วยที่ 3', meta: 'Google Forms' },
        ],
      },
    ],
    teachingPlans: [
      {
        id: 'tp-1',
        title: 'คำอธิบายรายวิชา & โครงสร้างรายวิชา',
        subtitle: 'ท21101 ภาษาไทย 1 (มัธยมศึกษาปีที่ 1)',
        fileType: 'PDF',
        size: '640 KB',
      },
      {
        id: 'tp-2',
        title: 'แผนการจัดการเรียนรู้ หน่วยที่ 1',
        subtitle: 'การอ่านจับใจความ (6 ชั่วโมง)',
        fileType: 'PDF',
        size: '1.4 MB',
      },
      {
        id: 'tp-3',
        title: 'แผนการจัดการเรียนรู้ หน่วยที่ 2',
        subtitle: 'เสียงและคำในภาษาไทย (8 ชั่วโมง)',
        fileType: 'PDF',
        size: '1.8 MB',
      },
      {
        id: 'tp-4',
        title: 'เกณฑ์การวัดและประเมินผล (Rubric)',
        subtitle: 'คะแนนเก็บ 70 : สอบ 30',
        fileType: 'PDF',
        size: '520 KB',
      },
    ],
  },
}

/**
 * Return structured learning units for any classroom (uses rich specific content if defined,
 * or generates clean structured units from the classroom's existing metadata).
 */
export function getCoursePageContent(classroom: Classroom): CoursePageContent {
  if (courseUnitsMap[classroom.id]) {
    return courseUnitsMap[classroom.id]
  }

  const accents: Array<'purple' | 'gold' | 'pink' | 'blue' | 'green'> = [
    'purple',
    'gold',
    'pink',
    'blue',
    'green',
  ]

  const units: LearningUnit[] = classroom.lessonTitles.map((lessonTitle, idx) => ({
    id: `${classroom.id}-u${idx + 1}`,
    unitNumber: idx + 1,
    title: lessonTitle,
    summary: `เนื้อหา สื่อการเรียนรู้ ใบงาน และแบบทดสอบประจำหน่วยที่ ${idx + 1} รายวิชา ${classroom.title}`,
    knowledgeCards: [
      {
        id: `k-${idx}-1`,
        title: `ใบความรู้: ${lessonTitle}`,
        subtitle: 'สไลด์สรุปเนื้อหา',
        icon: '📖',
        accent: accents[idx % accents.length],
        type: 'slide',
      },
      {
        id: `k-${idx}-2`,
        title: classroom.mediaTitles[idx % classroom.mediaTitles.length] || 'สื่อประกอบการเรียนรู้',
        subtitle: 'วิดีโอ / สื่อมัลติมีเดีย',
        icon: '🎬',
        accent: accents[(idx + 1) % accents.length],
        type: 'video',
      },
      {
        id: `k-${idx}-3`,
        title: 'สรุปประเด็นสำคัญประจำหน่วย',
        subtitle: 'เอกสารอ่านทบทวน PDF',
        icon: '✨',
        accent: accents[(idx + 2) % accents.length],
        type: 'pdf',
      },
    ],
    worksheets: [
      {
        id: `w-${idx}-1`,
        label: classroom.downloadTitles[idx % classroom.downloadTitles.length] || `ใบงานหน่วยที่ ${idx + 1}`,
        meta: 'PDF',
      },
      {
        id: `w-${idx}-2`,
        label: `แบบฝึกหัดทบทวน หน่วยที่ ${idx + 1}`,
        meta: 'PDF',
      },
    ],
    videos: [
      {
        id: `v-${idx}-1`,
        label: `วิดีโอทบทวน: ${lessonTitle}`,
        meta: 'YouTube',
      },
      {
        id: `v-${idx}-2`,
        label: 'กิจกรรมเสริมทักษะออนไลน์',
        meta: 'สื่อประกอบ',
      },
    ],
    textbook: {
      title: classroom.title,
      subtitle: `หน่วยที่ ${idx + 1} • ${classroom.code}`,
      badge: 'E-BOOK / PDF',
      accent: idx % 2 === 0 ? 'purple' : 'gold',
    },
    quizzes: [
      { id: `q-${idx}-1`, label: `แบบทดสอบก่อนเรียน หน่วยที่ ${idx + 1}`, meta: 'Google Forms' },
      { id: `q-${idx}-2`, label: `แบบทดสอบหลังเรียน หน่วยที่ ${idx + 1}`, meta: '10 ข้อ' },
    ],
  }))

  return {
    units,
    teachingPlans: [
      {
        id: `${classroom.id}-tp1`,
        title: 'คำอธิบายรายวิชาและโครงสร้างเวลาเรียน',
        subtitle: `${classroom.code} ${classroom.title}`,
        fileType: 'PDF',
        size: '680 KB',
      },
      {
        id: `${classroom.id}-tp2`,
        title: 'แผนการจัดการเรียนรู้ หน่วยที่ 1–2',
        subtitle: classroom.level,
        fileType: 'PDF',
        size: '1.5 MB',
      },
      {
        id: `${classroom.id}-tp3`,
        title: 'รวมใบงานและสื่อการสอนประจำภาคเรียน',
        subtitle: classroom.room,
        fileType: 'PDF',
        size: '2.1 MB',
      },
      {
        id: `${classroom.id}-tp4`,
        title: 'เกณฑ์การวัดและประเมินผล',
        subtitle: 'Rubric & คะแนนเก็บ',
        fileType: 'PDF',
        size: '490 KB',
      },
    ],
  }
}
