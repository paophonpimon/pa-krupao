export type PaAttachmentType = 'pdf' | 'image' | 'video' | 'link'

export type PaLinkBucketId =
  | 'pa_links_core'
  | 'pa_links_aspect1'
  | 'pa_links_aspect2'
  | 'pa_links_aspect3'

export interface PaAttachment {
  id: string
  title: string
  type: PaAttachmentType
  url: string
  caption?: string
  bucket: PaLinkBucketId
}

export interface PaIndicator {
  code: string
  title: string
  description: string
  highlights: string[]
  attachments: PaAttachment[]
}

export interface PaAspectSummary {
  id: 'aspect-1' | 'aspect-2' | 'aspect-3'
  aspectNumber: 1 | 2 | 3
  bucket: PaLinkBucketId
  code: string
  shortTitle: string
  title: string
  badge: string
  symbol: string
  accent: 'pink' | 'purple' | 'orange' | 'blue'
  coverImage: string
  description: string
  tags: string[]
  indicators: PaIndicator[]
}

export interface PaGradeRow {
  order: string
  code: string
  subject: string
  gradeLevel: string
  g4: number
  g35: number
  g3: number
  g25: number
  g2: number
  g15: number
  g1: number
  g0: number
  ro: number
  ms: number
  total: number
}

export interface PaEvalRow {
  order: string
  item: string
  totalStudents: number
  excellent: number
  good: number
  pass: number
  fail: number
  passPercent: string
}

export interface PaWorkloadItem {
  label: string
  hoursPerWeek: string
  note?: string
}

export interface PaSubjectHour {
  code: string
  name: string
  level: string
  hoursPerWeek: string
}

export interface PaLeaveStat {
  label: string
  times: string
  days: string
}

export interface PaInnovationItem {
  id: string
  attachmentId: string
  bucket: PaLinkBucketId
  category: 'innovation' | 'research' | 'award' | 'student'
  categoryLabel: string
  badge: string
  title: string
  subtitle: string
  description: string
  type: PaAttachmentType
  accent: 'purple' | 'pink' | 'orange' | 'green'
}

export interface PaDocumentCatalogItem {
  id: string
  title: string
  caption: string
  type: PaAttachmentType
  bucket: PaLinkBucketId
  defaultUrl?: string
  group: 'core' | 'aspect1' | 'aspect2' | 'aspect3' | 'challenge'
  groupLabel: string
  indicatorCode?: string
}

export const PA_ROUND_META = {
  id: '2569-1',
  title: 'ปีงบประมาณ 2569 ครั้งที่ 1',
  shortTitle: 'ปีงบ 2569 ครั้งที่ 1',
  fiscalYear: '2569',
  roundNumber: '1',
  academicTerm: 'ภาคเรียนที่ 1 ปีการศึกษา 2568',
  evidenceTerm: 'ภาคเรียนที่ 2 ปีการศึกษา 2568',
  dateRange: '1 ตุลาคม 2568 – 31 มีนาคม 2569',
  heroHeading: 'PA KRUPAO',
  heroSubtitle: 'ข้อตกลงในการพัฒนางาน (Performance Agreement : PA)',
  positionLine: 'ตำแหน่ง ครู วิทยฐานะ - • และการประเมินผลการปฏิบัติงาน',
  tagline:
    'ครูผู้สอนกลุ่มสาระการเรียนรู้ภาษาไทย โรงเรียนคิชฌกูฏวิทยา มุ่งมั่นพัฒนาผู้เรียนและสร้างสรรค์นวัตกรรม ว.PA ดิจิทัล',
}

export const PA_PROFILE = {
  fullName: 'นางสาวพรพิมล พูลสวัสดิ์',
  nickname: 'ครูเภา',
  email: 'paopornpimon@gmail.com',
  position: 'ครู',
  academicStanding: '-',
  expectedLevel: 'ปรับประยุกต์',
  education: 'ครุศาสตรบัณฑิต สาขาวิชาภาษาไทย มหาวิทยาลัยราชภัฏรำไพพรรณี',
  learningArea: 'ภาษาไทย',
  school: 'โรงเรียนคิชฌกูฏวิทยา',
  district: 'อำเภอเขาคิชฌกูฏ จังหวัดจันทบุรี',
  affiliation: 'สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาจันทบุรี ตราด',
  bio: 'มุ่งมั่นจัดการเรียนรู้กลุ่มสาระการเรียนรู้ภาษาไทย โรงเรียนคิชฌกูฏวิทยา โดยยึดผู้เรียนเป็นสำคัญ ส่งเสริมทักษะการอ่านคิดวิเคราะห์ สุนทรียภาพทางวรรณคดี และสร้างสรรค์นวัตกรรมห้องสมุดพูดได้ (Smart Library Classroom) เพื่อยกระดับคุณภาพผู้เรียนอย่างต่อเนื่อง',
  leaveStats: [
    { label: '1) ลาป่วย', times: '-', days: '-' },
    { label: '2) ลากิจ', times: '-', days: '-' },
    { label: '3) ลาอื่นๆ (โปรดระบุ)', times: '-', days: '-' },
  ] as PaLeaveStat[],
  workloadTermLabel: 'ภาคเรียนที่ 1 ปีการศึกษา 2568',
  teachingSubjects: [
    { code: 'ท21102', name: 'รายวิชาภาษาไทย 1', level: 'ม.1', hoursPerWeek: '7.5 ชม./สัปดาห์' },
    { code: 'ท32102', name: 'รายวิชาภาษาไทย 3', level: 'ม.5', hoursPerWeek: '5 ชม./สัปดาห์' },
    {
      code: 'ท20209',
      name: 'รายวิชาเรียงร้อยถ้อยคำท้องถิ่น',
      level: 'ม.2',
      hoursPerWeek: '1.67 ชม./สัปดาห์',
    },
    { code: 'ส20232', name: 'รายวิชามัคคุเทศก์น้อย', level: 'ม.2', hoursPerWeek: '0.83 ชม./สัปดาห์' },
    {
      code: 'ก21901',
      name: 'กิจกรรมพัฒนาผู้เรียนแนะแนว/หน้าที่พลเมือง',
      level: 'ม.1–ม.3',
      hoursPerWeek: '1.67 ชม./สัปดาห์',
    },
    { code: 'ลส', name: 'กิจกรรมลูกเสือเนตรนารี', level: 'ม.ต้น', hoursPerWeek: '0.83 ชม./สัปดาห์' },
    { code: 'ชน', name: 'กิจกรรมชุมนุมห้องสมุด', level: 'ม.1–ม.6', hoursPerWeek: '0.83 ชม./สัปดาห์' },
  ] as PaSubjectHour[],
  workloadSummary: [
    {
      label: '1.1 ชั่วโมงสอนตามตารางสอน',
      hoursPerWeek: '20 ชั่วโมง/สัปดาห์',
      note: 'ชั่วโมงสอนตามตารางสอน 18 ชั่วโมง/สัปดาห์ (รวมกิจกรรมพัฒนาผู้เรียน 20 ชั่วโมง/สัปดาห์)',
    },
    {
      label: '1.2 งานส่งเสริมและสนับสนุนการจัดการเรียนรู้',
      hoursPerWeek: '- ชั่วโมง/สัปดาห์',
      note: 'จัดเตรียมการสอน วัดผลประเมินผล และดูแลช่วยเหลือผู้เรียน',
    },
    {
      label: '1.3 งานพัฒนาคุณภาพการจัดการศึกษาของสถานศึกษา',
      hoursPerWeek: '10 ชั่วโมง/สัปดาห์',
      note: 'งานครูประจำชั้นฯ 2.5 ชม./สัปดาห์ • เวรประจำวัน/กิจกรรมหน้าเสาธง 2.5 ชม./สัปดาห์ (รวมชั่วโมงปฏิบัติงานพิเศษ 5 ชม./สัปดาห์)',
    },
    {
      label: '1.4 งานตอบสนองนโยบายและจุดเน้น',
      hoursPerWeek: '- ชั่วโมง/สัปดาห์',
      note: 'ดำเนินงานตามนโยบายและจุดเน้นของสถานศึกษาและต้นสังกัด',
    },
  ] as PaWorkloadItem[],
  totalHoursText: 'รวมชั่วโมงภาระงานทั้งสิ้น 20 ชั่วโมง 20 นาที/สัปดาห์',
}

export const PA_CORE_DOCUMENTS: PaAttachment[] = [
  {
    id: 'doc-pa',
    title: 'ข้อตกลงในการปฏิบัติงาน (PA)',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1wN80WbRepdi2QeCirXE7Lmvo0GncmwiU/view',
    caption: 'ข้อตกลงในการปฏิบัติงาน (Performance Agreement : PA) ประจำปีการศึกษา 2568',
    bucket: 'pa_links_core',
  },
  {
    id: 'doc-memo',
    title: 'บันทึกข้อความ (SAR)',
    type: 'pdf',
    url: '',
    caption: 'บันทึกข้อความ เรื่อง การรายงานผลการปฏิบัติงานและการประเมินตนเอง (Self - Assessment Report)',
    bucket: 'pa_links_core',
  },
  {
    id: 'doc-sar',
    title: 'รายงานผลการปฏิบัติงาน (SAR)',
    type: 'pdf',
    url: '',
    caption: 'รายงานผลการปฏิบัติงานและการประเมินตนเอง (Self Assessment Report: SAR) ประจำปีการศึกษา 2568',
    bucket: 'pa_links_core',
  },
]

export const PA_ASPECT_1_INDICATORS: PaIndicator[] = [
  {
    code: '1.1',
    title: 'สร้างและหรือพัฒนาหลักสูตร 2/2568',
    description:
      'ศึกษาวิเคราะห์หลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พุทธศักราช 2551 และพัฒนาหลักสูตรสถานศึกษาฐานสมรรถนะ โรงเรียนคิชฌกูฏวิทยา พุทธศักราช 2568 กลุ่มสาระการเรียนรู้ภาษาไทย',
    highlights: ['หลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน', 'หลักสูตรสถานศึกษา โรงเรียนคิชฌกูฏวิทยา 2568'],
    attachments: [
      {
        id: 'a1-1-1',
        title: 'หลักสูตรแกนกลาง',
        type: 'pdf',
        url: '',
        caption: 'หลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พุทธศักราช 2551 (253 หน้า)',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-1-2',
        title: 'หลักสูตรสถานศึกษา',
        type: 'pdf',
        url: '',
        caption: 'หลักสูตรฐานสมรรถนะ โรงเรียนคิชฌกูฏวิทยา พุทธศักราช 2568',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
  {
    code: '1.2',
    title: 'ออกแบบการจัดการเรียนรู้ 2/2568',
    description:
      'จัดทำข้อมูลวิเคราะห์ผู้เรียนรายบุคคล ภาคเรียนที่ 2 ปีการศึกษา 2568 และออกแบบแผนการจัดการเรียนรู้รายวิชาภาษาไทย พร้อมบันทึกข้อความเสนอขออนุญาตใช้แผนการจัดการเรียนรู้',
    highlights: ['วิเคราะห์ผู้เรียนรายบุคคล 2/2568', 'บันทึกข้อความแผนการจัดการเรียนรู้'],
    attachments: [
      {
        id: 'a1-2-1',
        title: 'วิเคราะห์ผู้เรียนรายบุคคล',
        type: 'pdf',
        url: '',
        caption: 'รายงานผลการวิเคราะห์ผู้เรียนรายบุคคล ภาคเรียนที่ 2 ปีการศึกษา 2568',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-2-2',
        title: 'บันทึกข้อความแผนการจัดการเรียนรู้',
        type: 'pdf',
        url: '',
        caption: 'บันทึกข้อความขออนุญาตใช้แผนการจัดการเรียนรู้ลงนามรับรอง',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
  {
    code: '1.3',
    title: 'จัดกิจกรรมการเรียนรู้',
    description:
      'ปฏิบัติหน้าที่การสอนตามคำสั่งโรงเรียนคิชฌกูฏวิทยา จัดกิจกรรมการเรียนรู้เชิงรุกในชั้นเรียน บันทึกผลท้ายแผนการจัดกิจกรรมการเรียนรู้ และประมวลภาพกิจกรรมการจัดการเรียนรู้',
    highlights: [
      'คำสั่งปฏิบัติหน้าที่การสอน 2/2568',
      'บันทึกท้ายแผนการจัดกิจกรรมการเรียนรู้',
      'ภาพการจัดกิจกรรมการเรียนรู้',
    ],
    attachments: [
      {
        id: 'a1-3-1',
        title: 'คำสั่งปฏิบัติหน้าที่การสอน',
        type: 'pdf',
        url: '',
        caption: 'คำสั่งแต่งตั้งข้าราชการครูและบุคลากรทางการศึกษาปฏิบัติหน้าที่การสอน ภาคเรียนที่ 2/2568 (12 หน้า)',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-3-2',
        title: 'บันทึกท้ายแผนการจัดกิจกรรมการเรียนรู้',
        type: 'pdf',
        url: '',
        caption: 'บันทึกหลังการสอน ปัญหาอุปสรรค และข้อเสนอแนะ (33 หน้า)',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-3-3',
        title: 'ภาพการจัดกิจกรรมการเรียนรู้',
        type: 'image',
        url: '',
        caption: 'ภาพบรรยากาศการจัดกิจกรรมการเรียนรู้ในชั้นเรียน',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
  {
    code: '1.4',
    title: 'สร้างและหรือพัฒนาสื่อนวัตกรรมเทคโนโลยีและแหล่งเรียนรู้',
    description:
      'ผลิตและใช้สื่อ นวัตกรรม เทคโนโลยี และแหล่งเรียนรู้ ภาคเรียนที่ 2 ปีการศึกษา 2568 พร้อมแบบบันทึกการใช้สื่อ-นวัตกรรมครู และบันทึกข้อความรายงานผลการใช้สื่อ',
    highlights: ['แบบบันทึกการใช้สื่อ-นวัตกรรมครู', 'บันทึกข้อความรายงานผลการใช้สื่อ'],
    attachments: [
      {
        id: 'a1-4-1',
        title: 'แบบบันทึกการใช้สื่อ-นวัตกรรมครู',
        type: 'pdf',
        url: '',
        caption: 'หลักฐานการใช้สื่อ นวัตกรรม แหล่งเรียนรู้ ภาคเรียนที่ 2 ปีการศึกษา 2568',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-4-2',
        title: 'บันทึกข้อความรายงานผลการใช้สื่อ',
        type: 'pdf',
        url: '',
        caption: 'บันทึกข้อความรายงานผลการผลิตและใช้สื่อ นวัตกรรม และแหล่งเรียนรู้',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
  {
    code: '1.5',
    title: 'วัดและประเมินผลการเรียนรู้',
    description:
      'จัดทำเอกสารเกี่ยวกับการวัดและประเมินผล แบบทดสอบ ชีทสรุปหลักภาษาไทย/รวมใบงาน และรวบรวมผลงานนักเรียนในรายวิชาภาษาไทย 2 (ท21102), ป้องกันการทุจริต 1 (ส32237), ภาษาไทย 4 (ท32102) และมัคคุเทศก์น้อย (ท20203)',
    highlights: [
      'เอกสารเกี่ยวกับการวัดและประเมินผล',
      'แบบทดสอบ',
      'ชีทสรุปหลักภาษาไทย / รวมใบงาน',
      'ผลงานนักเรียน ท21102 • ส32237 • ท32102 • ท20203',
    ],
    attachments: [
      {
        id: 'a1-5-1',
        title: 'เอกสารเกี่ยวกับการวัดและประเมินผล (แนววัดและประเมินผล.pdf)',
        type: 'pdf',
        url: '',
        caption: 'เกณฑ์และแนวทางการวัดและประเมินผลรายวิชา',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-5-2',
        title: 'แบบทดสอบ',
        type: 'pdf',
        url: '',
        caption: 'แบบทดสอบวัดผลสัมฤทธิ์ทางการเรียนรายวิชาภาษาไทย',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-5-3',
        title: 'เอกสารการสอน (รวมใบงาน.pdf / ชีทสรุปหลักภาษาไทย)',
        type: 'pdf',
        url: '',
        caption: 'ชีทสรุปหลักภาษาไทยและรวมใบงานประกอบการสอน',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-5-4',
        title: 'ผลงานนักเรียน (ท21102, ส32237, ท32102, ท20203)',
        type: 'image',
        url: '',
        caption: 'ชิ้นงานแผนผังความคิด ใบงานสร้างสรรค์ และสื่อส่งเสริมทักษะของนักเรียน',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
  {
    code: '1.6',
    title: 'ศึกษาวิเคราะห์และหรือวิจัยเพื่อแก้ไขปัญหาหรือพัฒนาการเรียนรู้',
    description:
      'ดำเนินการวิจัยในชั้นเรียนเรื่อง "การพัฒนาทักษะการอ่านจับใจความของนักเรียนชั้นมัธยมศึกษาปีที่ 5 โดยใช้แผนผังความคิด (Mind Mapping) ภาคเรียนที่ 2 ปีการศึกษา 2568" พร้อมบันทึกข้อความรายงานการวิจัยในชั้นเรียน',
    highlights: [
      'วิจัยในชั้นเรียน (ม.5 ด้วย Mind Mapping)',
      'บันทึกข้อความรายงานการวิจัยในชั้นเรียน',
    ],
    attachments: [
      {
        id: 'a1-6-1',
        title: 'รายงานการวิจัยในชั้นเรียน',
        type: 'pdf',
        url: '',
        caption:
          'การพัฒนาทักษะการอ่านจับใจความของนักเรียนชั้น ม.5 โดยใช้แผนผังความคิด (Mind Mapping) ภาคเรียนที่ 2/2568',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-6-2',
        title: 'บันทึกข้อความรายงานการวิจัยในชั้นเรียน',
        type: 'pdf',
        url: '',
        caption: 'บันทึกข้อความรายงานผลการวิจัยในชั้นเรียน ภาคเรียนที่ 2 ปีการศึกษา 2568 (2 หน้า)',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
  {
    code: '1.7',
    title: 'จัดบรรยากาศที่ส่งเสริมและพัฒนาผู้เรียน',
    description:
      'จัดสภาพแวดล้อมและบรรยากาศในชั้นเรียนที่เอื้อต่อการทำงานกลุ่ม การแลกเปลี่ยนเรียนรู้ และส่งเสริมให้ผู้เรียนมีส่วนร่วมอย่างมีความสุข',
    highlights: ['ภาพการจัดกิจกรรมการเรียนรู้', 'บรรยากาศห้องเรียนเชิงบวก'],
    attachments: [
      {
        id: 'a1-7-1',
        title: 'ภาพการจัดกิจกรรมการเรียนรู้',
        type: 'image',
        url: '',
        caption: 'บรรยากาศการจัดกิจกรรมกลุ่มและการเรียนรู้ร่วมกันในชั้นเรียน',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
  {
    code: '1.8',
    title: 'อบรมและพัฒนาคุณลักษณะที่ดีของผู้เรียน',
    description:
      'จัดทำแบบบันทึกกิจกรรมการโฮมรูมประจำวัน ชั้นมัธยมศึกษาปีที่ 1/3 เพื่อดูแลอบรมระเบียบวินัย คุณธรรม และพัฒนาคุณลักษณะอันพึงประสงค์ของผู้เรียนอย่างใกล้ชิด',
    highlights: ['บันทึกกิจกรรมโฮมรูม ม.1/3', 'ภาพกิจกรรมพัฒนาคุณลักษณะผู้เรียน'],
    attachments: [
      {
        id: 'a1-8-1',
        title: 'บันทึกกิจกรรมโฮมรูม (ชั้นมัธยมศึกษาปีที่ 1/3)',
        type: 'pdf',
        url: '',
        caption: 'แบบบันทึกการโฮมรูมประจำวัน ชั้นมัธยมศึกษาปีที่ 1/3',
        bucket: 'pa_links_aspect1',
      },
      {
        id: 'a1-8-2',
        title: 'ภาพกิจกรรม',
        type: 'image',
        url: '',
        caption: 'ภาพกิจกรรมการพบปะโฮมรูมและอบรมนักเรียนในชั้นเรียน',
        bucket: 'pa_links_aspect1',
      },
    ],
  },
]

export const PA_ASPECT_2_INDICATORS: PaIndicator[] = [
  {
    code: '2.1',
    title: 'จัดทำข้อมูลสารสนเทศของผู้เรียน',
    description:
      'จัดทำข้อมูลผลการจัดการเรียนรู้และพัฒนาผู้เรียน ภาคเรียนที่ 2 ปีการศึกษา 2568 ได้แก่ ตารางแสดงผลสัมฤทธิ์ทางการเรียนรายวิชา, ผลการประเมินคุณลักษณะอันพึงประสงค์ และผลการประเมินการอ่าน คิดวิเคราะห์ และเขียน ของโรงเรียนคิชฌกูฏวิทยา',
    highlights: [
      'ผลสัมฤทธิ์ทางการเรียน (X̄ = 2.88)',
      'คุณลักษณะอันพึงประสงค์ (100.00%)',
      'อ่าน คิดวิเคราะห์ และเขียน (100.00%)',
    ],
    attachments: [],
  },
  {
    code: '2.2',
    title: 'ดำเนินการตามระบบดูแลช่วยเหลือผู้เรียน',
    description:
      'รายงานผลการประเมินพฤติกรรมนักเรียน (SDQ) และรายงานผลการประเมินความฉลาดทางอารมณ์ (EQ) ของนักเรียนชั้นมัธยมศึกษาปีที่ 1/3 ปีการศึกษา 2568 ตามระบบดูแลช่วยเหลือนักเรียน',
    highlights: ['บันทึกข้อความรายงานประเมิน SDQ (ม.1/3)', 'บันทึกข้อความรายงานประเมิน EQ (ม.1/3)'],
    attachments: [
      {
        id: 'a2-2-1',
        title: 'บันทึกข้อความรายงานประเมิน SDQ',
        type: 'pdf',
        url: '',
        caption: 'รายงานผลการประเมินพฤติกรรมนักเรียน (SDQ) ชั้นมัธยมศึกษาปีที่ 1/3 ปีการศึกษา 2568',
        bucket: 'pa_links_aspect2',
      },
      {
        id: 'a2-2-2',
        title: 'บันทึกข้อความรายงานประเมิน EQ',
        type: 'pdf',
        url: '',
        caption: 'รายงานผลการประเมินความฉลาดทางอารมณ์ (EQ) ชั้นมัธยมศึกษาปีที่ 1/3 ปีการศึกษา 2568',
        bucket: 'pa_links_aspect2',
      },
    ],
  },
  {
    code: '2.3',
    title: 'ปฏิบัติงานวิชาการและงานอื่นๆ ของสถานศึกษา',
    description:
      'รับผิดชอบรายงานผลการดำเนินกิจกรรมโครงการพัฒนาห้องสมุด (กิจกรรมสัปดาห์ห้องสมุด 2/2568), โครงการส่งเสริมความเป็นเลิศทางวิชาการ กลุ่มสาระการเรียนรู้ภาษาไทย และเข้าร่วมกิจกรรมสำคัญของโรงเรียนคิชฌกูฏวิทยา',
    highlights: [
      'รายงานโครงการสัปดาห์ห้องสมุด 2/2568',
      'รายงานโครงการส่งเสริมความเป็นเลิศทางวิชาการภาษาไทย',
      'ภาพการเข้าร่วมกิจกรรมของสถานศึกษา',
    ],
    attachments: [
      {
        id: 'a2-3-1',
        title: 'รายงานการดำเนินกิจกรรมโครงการ (สัปดาห์ห้องสมุด 2/2568)',
        type: 'pdf',
        url: '',
        caption: 'งานห้องสมุด ฝ่ายวิชาการ โครงการพัฒนาห้องสมุด ภาคเรียนที่ 2 ปีการศึกษา 2568 (12 หน้า)',
        bucket: 'pa_links_aspect2',
      },
      {
        id: 'a2-3-2',
        title: 'รายงานการดำเนินกิจกรรมโครงการ (ส่งเสริมความเป็นเลิศทางวิชาการภาษาไทย)',
        type: 'pdf',
        url: '',
        caption: 'กลุ่มสาระการเรียนรู้ภาษาไทย ฝ่ายวิชาการ ปีงบประมาณ 2569 (11 หน้า)',
        bucket: 'pa_links_aspect2',
      },
      {
        id: 'a2-3-3',
        title: 'ภาพการเข้าร่วมกิจกรรมของสถานศึกษา',
        type: 'image',
        url: '',
        caption: 'ภาพคณะครูและกิจกรรมต่าง ๆ ของโรงเรียนคิชฌกูฏวิทยา',
        bucket: 'pa_links_aspect2',
      },
    ],
  },
  {
    code: '2.4',
    title: 'ประสานความร่วมมือกับผู้ปกครอง ภาคีเครือข่ายและหรือสถานประกอบการ',
    description:
      'จัดประชุมผู้ปกครองนักเรียนชั้นมัธยมศึกษาปีที่ 1/3 ภาคเรียนที่ 2 ปีการศึกษา 2568 พร้อมบันทึกข้อความรายงานผลการประชุมผู้ปกครองเพื่อร่วมกันดูแลและพัฒนาผู้เรียน',
    highlights: [
      'รายงานการประชุมผู้ปกครอง 2/68',
      'ภาพประชุมผู้ปกครองนักเรียนชั้นมัธยมศึกษาปีที่ 1/3',
    ],
    attachments: [
      {
        id: 'a2-4-1',
        title: 'รายงานการประชุมผู้ปกครอง 2/68',
        type: 'pdf',
        url: '',
        caption: 'บันทึกข้อความรายงานผลการจัดการประชุมผู้ปกครองนักเรียนชั้น ม.1/3 ภาคเรียนที่ 2/2568',
        bucket: 'pa_links_aspect2',
      },
      {
        id: 'a2-4-2',
        title: 'ประชุมผู้ปกครองนักเรียนชั้นมัธยมศึกษาปีที่ 1/3',
        type: 'image',
        url: '',
        caption: 'ภาพกิจกรรมการประชุมผู้ปกครองชั้นมัธยมศึกษาปีที่ 1/3',
        bucket: 'pa_links_aspect2',
      },
    ],
  },
]

export const PA_STUDENT_INFO_TABLES = {
  academicTermLabel: 'ภาคเรียนที่ 2 ปีการศึกษา 2568',
  averageGpa: '2.88',
  gradeRows: [
    {
      order: '1',
      code: 'ท21102',
      subject: 'ภาษาไทย 1',
      gradeLevel: 'ม.1/2–ม.1/4',
      g4: 18,
      g35: 24,
      g3: 15,
      g25: 10,
      g2: 14,
      g15: 3,
      g1: 5,
      g0: 3,
      ro: 0,
      ms: 0,
      total: 92,
    },
    {
      order: '2',
      code: 'ท32102',
      subject: 'ภาษาไทย 3',
      gradeLevel: 'ม.5/1–ม.5/3',
      g4: 27,
      g35: 7,
      g3: 16,
      g25: 15,
      g2: 16,
      g15: 14,
      g1: 8,
      g0: 10,
      ro: 0,
      ms: 3,
      total: 116,
    },
    {
      order: '3',
      code: 'ท20209',
      subject: 'เรียงร้อยถ้อยคำท้องถิ่น',
      gradeLevel: 'ม.2',
      g4: 12,
      g35: 4,
      g3: 2,
      g25: 6,
      g2: 4,
      g15: 0,
      g1: 0,
      g0: 4,
      ro: 0,
      ms: 0,
      total: 32,
    },
    {
      order: '4',
      code: 'ส20232',
      subject: 'มัคคุเทศก์น้อย',
      gradeLevel: 'ม.2',
      g4: 10,
      g35: 1,
      g3: 6,
      g25: 7,
      g2: 0,
      g15: 4,
      g1: 2,
      g0: 2,
      ro: 0,
      ms: 1,
      total: 33,
    },
  ] as PaGradeRow[],
  desirableAttributesTermLabel: 'ภาคเรียนที่ 2 ปีการศึกษา 2568',
  desirableAttributes: [
    {
      order: '1',
      item: 'คุณลักษณะอันพึงประสงค์',
      totalStudents: 273,
      excellent: 247,
      good: 26,
      pass: 0,
      fail: 0,
      passPercent: '100.00',
    },
  ] as PaEvalRow[],
  readingThinkingWritingTermLabel: 'ภาคเรียนที่ 2 ปีการศึกษา 2568',
  readingThinkingWriting: [
    {
      order: '1',
      item: 'การอ่าน คิดวิเคราะห์ เขียน',
      totalStudents: 273,
      excellent: 248,
      good: 25,
      pass: 0,
      fail: 0,
      passPercent: '100.00',
    },
  ] as PaEvalRow[],
}

export const PA_ASPECT_3_INDICATORS: PaIndicator[] = [
  {
    code: '3.1',
    title: 'พัฒนาตนเองอย่างเป็นระบบและต่อเนื่อง',
    description:
      'จัดทำแผนการพัฒนาตนเองรายบุคคล (ID Plan) ประจำปีการศึกษา 2568, รายงานการอบรมพัฒนาตนเอง (พช.02) ภาคเรียนที่ 2 ปีการศึกษา 2568 และรับการนิเทศการสอน รายวิชาภาษาไทย 2 ชั้นมัธยมศึกษาปีที่ 1/4',
    highlights: [
      'แผนการพัฒนาตนเอง ID Plan',
      'รายงานการอบรม (พช.02)',
      'นิเทศการสอน ภาษาไทย 2 ม.1/4',
    ],
    attachments: [
      {
        id: 'a3-1-1',
        title: 'แผนการพัฒนาตนเอง ID Plan',
        type: 'pdf',
        url: '',
        caption: 'แผนการพัฒนาตนเองรายบุคคล (Individual Development Plan: ID Plan) ประจำปีการศึกษา 2568',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-1-2',
        title: 'รายงานการอบรม (พช.02)',
        type: 'pdf',
        url: '',
        caption: 'การอบรมพัฒนาตนเอง (พช.02) ภาคเรียนที่ 2 ปีการศึกษา 2568',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-1-3',
        title: 'นิเทศการสอน รายวิชาภาษาไทย 2 ชั้นมัธยมศึกษาปีที่ 1/4',
        type: 'image',
        url: '',
        caption: 'ภาพบรรยากาศการนิเทศการสอนในชั้นเรียนภาษาไทย 2 ม.1/4',
        bucket: 'pa_links_aspect3',
      },
    ],
  },
  {
    code: '3.2',
    title: 'มีส่วนร่วมและเป็นผู้นำในการแลกเปลี่ยนเรียนรู้ทางวิชาชีพเพื่อพัฒนาการจัดการเรียนรู้',
    description:
      'ร่วมขับเคลื่อนชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC) ภาคเรียนที่ 2 ปีการศึกษา 2568 และพัฒนานวัตกรรม "ห้องสมุดพูดได้ (Smart Library Classroom)" จนได้รับรางวัลชนะเลิศ คุณภาพระดับดีเยี่ยม (Best Practices)',
    highlights: [
      'รางวัลชนะเลิศ ดีเยี่ยม Best Practices',
      'นวัตกรรม "ห้องสมุดพูดได้"',
      'บันทึกกิจกรรม PLC 2/2568',
    ],
    attachments: [
      {
        id: 'a3-2-1',
        title: 'ผลงานที่ภาคภูมิใจ — รางวัลชนะเลิศ คุณภาพระดับดีเยี่ยม (Best Practices)',
        type: 'image',
        url: '',
        caption:
          'ผลงานวิธีปฏิบัติที่เป็นเลิศ (Best Practices) / ผลงานนวัตกรรมของครูผู้สอน กิจกรรมห้องสมุด มัธยมศึกษา ภาคตะวันออก 5–6 มิ.ย. 2568',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-2-2',
        title: 'นวัตกรรม "ห้องสมุดพูดได้" (Smart Library Classroom)',
        type: 'link',
        url: '',
        caption: 'เปิดลิงก์นวัตกรรมห้องสมุดพูดได้ (Smart Library Classroom)',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-2-3',
        title: 'บันทึกกิจกรรม PLC',
        type: 'pdf',
        url: '',
        caption: 'รายงานผลการดำเนินการการขับเคลื่อนชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC) ภาคเรียนที่ 2/2568',
        bucket: 'pa_links_aspect3',
      },
    ],
  },
  {
    code: '3.3',
    title: 'นำความรู้ความสามารถทักษะที่ได้จากการพัฒนาตนเองและวิชาชีพมาใช้ในการพัฒนาการจัดการเรียนรู้',
    description:
      'นำทักษะและความรู้จากการพัฒนาตนเองมาประยุกต์สร้างนวัตกรรม "ห้องสมุดพูดได้", รางวัล "ครูสอนดี" ระดับชั้น ม.1, รางวัลดีเด่น "One Child One Knowledge", ฝึกซ้อมนักเรียนแข่งขันพูดสุนทรพจน์ได้รับรางวัลชนะเลิศและทุนการศึกษาหลายรายการ และได้รับคุณวุฒิวูดแบดจ์ (W.B.) สองท่อน',
    highlights: [
      'วุฒิบัตร CEFR ระดับ A1 (สพฐ.)',
      'รางวัล "ครูสอนดี" ม.1 • Best Practices',
      'ฝึกซ้อมนักเรียนชนะเลิศพูดสุนทรพจน์ & ทุนการศึกษา',
      'คุณวุฒิวูดแบดจ์ (W.B.) สองท่อน',
    ],
    attachments: [
      {
        id: 'a3-3-1',
        title: 'วุฒิบัตรการอบรมพัฒนาทักษะภาษาอังกฤษ (CEFR ระดับ A1)',
        type: 'image',
        url: '',
        caption: 'สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน ออกให้ ณ วันที่ 7 กันยายน 2568',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-3-2',
        title: 'รางวัล "ครูสอนดี" ระดับชั้นมัธยมศึกษาปีที่ 1 ประจำปีการศึกษา 2568',
        type: 'image',
        url: '',
        caption: 'ผลงานที่ภาคภูมิใจและภาพรับรางวัลครูสอนดี โรงเรียนคิชฌกูฏวิทยา',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-3-3',
        title: 'นำเสนอและเผยแพร่นวัตกรรม โครงการแลกเปลี่ยนเรียนรู้นวัตกรรมฯ (สพป. เขต 2)',
        type: 'image',
        url: '',
        caption: 'การนำเสนอผลงานนวัตกรรมห้องสมุดพูดได้ (Smart Library Classroom)',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-3-4',
        title: 'ผลงานที่ภาคภูมิใจ — รางวัลระดับคุณภาพ ดีเด่น (One Child One Knowledge)',
        type: 'image',
        url: '',
        caption: 'การฝึกซ้อมนักเรียนในรายการ "One Child One Knowledge : One Child OK" กลุ่มสาระฯ ภาษาไทย',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-3-5',
        title: 'ฝึกซ้อมนักเรียนแข่งขันพูดสุนทรพจน์ สัปดาห์วิทยาศาสตร์แห่งชาติ 2568 (รางวัลชนะเลิศ ม.ต้น)',
        type: 'image',
        url: '',
        caption: 'เด็กหญิงณัฐกฤตา เจริญมรรค ได้รับรางวัลชนะเลิศ (ระดับชั้น ม.ต้น) ณ ม.ราชภัฏรำไพพรรณี',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-3-6',
        title: 'กิจกรรมมอบทุนการศึกษาผู้มีความสามารถกล่าวสุนทรพจน์ (ด.ญ.ณัฐกฤตา & น.ส.คนัสนันท์)',
        type: 'image',
        url: '',
        caption: 'สัปดาห์ส่งเสริมพระพุทธศาสนา วันอาสาฬหบูชา-วันเข้าพรรษา รางวัลทุนการศึกษาคนละ 2,000 บาท (รวม 4,000 บาท)',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-3-7',
        title: 'กิจกรรมประกวดสุนทรพจน์ระดับเขตและระดับชาติ (ร.6 ครบ 100 ปี / 28 ก.ค. / วันสุนทรภู่ ครั้งที่ 4)',
        type: 'image',
        url: '',
        caption: 'กิจกรรมวจีปัญญา ร.6 ครบ 100 ปี, เฉลิมพระเกียรติ 28 ก.ค. มหามงคล และวันสุนทรภู่ระดับชาติ (ม.ราชภัฏรำไพพรรณี)',
        bucket: 'pa_links_aspect3',
      },
      {
        id: 'a3-3-8',
        title: 'การแต่งตั้งผู้มีคุณวุฒิวูดแบดจ์ (W.B.) และมีสิทธิประดับเครื่องหมายวูดแบดจ์สองท่อน',
        type: 'pdf',
        url: '',
        caption: 'คำสั่งสำนักงานลูกเสือแห่งชาติ ที่ 1/2569 ลงวันที่ 2 สิงหาคม 2568',
        bucket: 'pa_links_aspect3',
      },
    ],
  },
]

export const PA_ASPECTS: PaAspectSummary[] = [
  {
    id: 'aspect-1',
    aspectNumber: 1,
    bucket: 'pa_links_aspect1',
    code: 'ด้านที่ 1',
    shortTitle: 'การจัดการเรียนรู้',
    title: 'ด้านที่ 1 การจัดการเรียนรู้',
    badge: '8 ตัวชี้วัด (1.1–1.8)',
    symbol: '1',
    accent: 'pink',
    coverImage: '/assets/images/kdc-hero-background.png',
    description:
      'สร้างและพัฒนาหลักสูตร ออกแบบหน่วยการเรียนรู้และแผนการสอนภาษาไทยเชิงรุก ผลิตสื่อนวัตกรรม วัดผลประเมินผล วิจัยในชั้นเรียน จัดบรรยากาศ และอบรมคุณลักษณะผู้เรียน',
    tags: ['หลักสูตร 2568', 'แผนการสอน', 'สื่อนวัตกรรม', 'วิจัย ม.5 Mind Map'],
    indicators: PA_ASPECT_1_INDICATORS,
  },
  {
    id: 'aspect-2',
    aspectNumber: 2,
    bucket: 'pa_links_aspect2',
    code: 'ด้านที่ 2',
    shortTitle: 'ส่งเสริมและสนับสนุน',
    title: 'ด้านที่ 2 การส่งเสริมและสนับสนุนการจัดการเรียนรู้',
    badge: '4 ตัวชี้วัด (2.1–2.4)',
    symbol: '2',
    accent: 'purple',
    coverImage: '/assets/images/thai-pa/scene-literature.jpg',
    description:
      'จัดทำข้อมูลสารสนเทศของผู้เรียนและผลสัมฤทธิ์ทางการเรียน (X̄ = 2.88), ระบบดูแลช่วยเหลือผู้เรียน (SDQ/EQ), งานวิชาการห้องสมุด และประสานความร่วมมือผู้ปกครอง',
    tags: ['ผลสัมฤทธิ์ X̄ = 2.88', 'SDQ / EQ ม.1/3', 'สัปดาห์ห้องสมุด', 'ประชุมผู้ปกครอง'],
    indicators: PA_ASPECT_2_INDICATORS,
  },
  {
    id: 'aspect-3',
    aspectNumber: 3,
    bucket: 'pa_links_aspect3',
    code: 'ด้านที่ 3',
    shortTitle: 'พัฒนาตนเองและวิชาชีพ',
    title: 'ด้านที่ 3 การพัฒนาตนเองและวิชาชีพ',
    badge: '3 ตัวชี้วัด (3.1–3.3)',
    symbol: '3',
    accent: 'orange',
    coverImage: '/assets/images/kdc-hero-background2.png',
    description:
      'พัฒนาตนเองอย่างเป็นระบบ (ID Plan / พช.02), ขับเคลื่อนชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC), พัฒนานวัตกรรมห้องสมุดพูดได้ Best Practices และส่งนักเรียนคว้ารางวัลระดับชาติ',
    tags: ['ID Plan & พช.02', 'Best Practices', 'ครูสอนดี ม.1', 'วูดแบดจ์ W.B.'],
    indicators: PA_ASPECT_3_INDICATORS,
  },
]

export const PA_CHALLENGE = {
  title: 'การแก้ปัญหาการอ่านจับใจความสำคัญ ของนักเรียนชั้นมัธยมศึกษาปีที่ 1 ด้วยเทคนิคหมวก 6 ใบ',
  shortTitle: 'เทคนิคหมวก 6 ใบ (Six Thinking Hats)',
  subtitle: 'ส่วนที่ 2 ข้อตกลงในการพัฒนาที่เป็นประเด็นท้าทาย ในการพัฒนาผลลัพธ์การเรียนรู้ของผู้เรียน',
  targetGroup: 'นักเรียนชั้นมัธยมศึกษาปีที่ 1 โรงเรียนคิชฌกูฏวิทยา',
  expectedLevel: 'ปรับประยุกต์',
  description:
    'ประเด็นท้าทายในการพัฒนาผลลัพธ์การเรียนรู้ของผู้เรียน ของผู้จัดทำข้อตกลง ซึ่งปัจจุบัน ดำรงตำแหน่ง ครู วิทยฐานะ - ต้องแสดงให้เห็นถึงระดับการปฏิบัติที่คาดหวังของครู ไม่มีวิทยฐานะ คือ ปรับประยุกต์ การจัดการเรียนรู้และพัฒนาคุณภาพการเรียนรู้ของผู้เรียน ให้เกิดการเปลี่ยนแปลงไปในทางที่ดีขึ้นหรือมีการพัฒนามากขึ้น',
  methods: [
    'วิเคราะห์สภาพปัญหาการอ่านจับใจความสำคัญของนักเรียนชั้นมัธยมศึกษาปีที่ 1 โรงเรียนคิชฌกูฏวิทยา',
    'ออกแบบและปรับประยุกต์การจัดการเรียนรู้โดยใช้เทคนิคหมวก 6 ใบ (Six Thinking Hats) ร่วมกับสื่อการเรียนรู้',
    'จัดกิจกรรมการเรียนรู้เชิงรุกและวัดผลพัฒนาการทักษะการอ่านจับใจความสำคัญก่อนเรียนและหลังเรียน',
    'สรุปผลและเผยแพร่เอกสาร/หลักฐานประเด็นท้าทายผ่านคลังเอกสารออนไลน์',
  ],
  expectedOutcomes: [
    'นักเรียนชั้นมัธยมศึกษาปีที่ 1 มีทักษะการอ่านจับใจความสำคัญและการคิดวิเคราะห์พัฒนาขึ้นอย่างเป็นรูปธรรม',
    'ผู้เรียนสามารถมองประเด็นและวิเคราะห์เนื้อเรื่องได้อย่างรอบด้านด้วยเทคนิคหมวก 6 ใบ',
    'ผลลัพธ์การเรียนรู้ของผู้เรียนเกิดการเปลี่ยนแปลงไปในทางที่ดีขึ้นตามระดับการปฏิบัติที่คาดหวัง "ปรับประยุกต์"',
  ],
  attachments: [
    {
      id: 'ch-1',
      title: 'เอกสารประเด็นท้าทาย ว.PA (เทคนิคหมวก 6 ใบ)',
      type: 'pdf' as PaAttachmentType,
      url: '',
      caption: 'เอกสารแบบข้อตกลงประเด็นท้าทายและผลการดำเนินการ (Google Drive)',
      bucket: 'pa_links_core' as PaLinkBucketId,
    },
  ],
}

export const PA_INNOVATIONS: PaInnovationItem[] = [
  {
    id: 'innov-smart-library',
    attachmentId: 'a3-2-1',
    bucket: 'pa_links_aspect3',
    category: 'innovation',
    categoryLabel: 'นวัตกรรม & Best Practices',
    badge: 'รางวัลชนะเลิศ ระดับดีเยี่ยม',
    title: 'นวัตกรรม "ห้องสมุดพูดได้" (Smart Library Classroom)',
    subtitle: 'Best Practices กิจกรรมห้องสมุด มัธยมศึกษา ภาคตะวันออก',
    description:
      'ผลงานวิธีปฏิบัติที่เป็นเลิศ (Best Practices) ของครูผู้สอน กิจกรรมห้องสมุด มัธยมศึกษา ภาคตะวันออก 5–6 มิ.ย. 2568 พร้อมนำเสนอแลกเปลี่ยนเรียนรู้ในระดับเขตพื้นที่',
    type: 'image',
    accent: 'purple',
  },
  {
    id: 'innov-smart-library-link',
    attachmentId: 'a3-2-2',
    bucket: 'pa_links_aspect3',
    category: 'innovation',
    categoryLabel: 'นวัตกรรม & Best Practices',
    badge: 'สื่อดิจิทัล',
    title: 'สื่อดิจิทัลนวัตกรรม "ห้องสมุดพูดได้" (QR / เว็บ)',
    subtitle: 'Smart Library Classroom • ตัวชี้วัด 3.2',
    description:
      'ลิงก์เข้าใช้งานสื่อและแหล่งเรียนรู้ดิจิทัลห้องสมุดพูดได้ เพื่อส่งเสริมนิสัยรักการอ่านและการเรียนรู้ตลอดชีวิต',
    type: 'link',
    accent: 'purple',
  },
  {
    id: 'innov-plc',
    attachmentId: 'a3-2-3',
    bucket: 'pa_links_aspect3',
    category: 'innovation',
    categoryLabel: 'นวัตกรรม & Best Practices',
    badge: 'PLC 2/2568',
    title: 'รายงานการขับเคลื่อนชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC)',
    subtitle: 'กลุ่มสาระการเรียนรู้ภาษาไทย • ตัวชี้วัด 3.2',
    description:
      'บันทึกการแลกเปลี่ยนเรียนรู้ทางวิชาชีพของคณะครูเพื่อร่วมออกแบบกิจกรรมการสอนและแก้ปัญหาการเรียนรู้ของผู้เรียน',
    type: 'pdf',
    accent: 'purple',
  },
  {
    id: 'innov-research-m5',
    attachmentId: 'a1-6-1',
    bucket: 'pa_links_aspect1',
    category: 'research',
    categoryLabel: 'วิจัยในชั้นเรียน',
    badge: 'วิจัย ม.5 • 2/2568',
    title: 'วิจัยในชั้นเรียน: การอ่านจับใจความ ม.5 ด้วย Mind Mapping',
    subtitle: 'การพัฒนาทักษะการอ่านจับใจความโดยใช้แผนผังความคิด • ตัวชี้วัด 1.6',
    description:
      'รายงานการวิจัยในชั้นเรียน เรื่อง การพัฒนาทักษะการอ่านจับใจความของนักเรียนชั้นมัธยมศึกษาปีที่ 5 โดยใช้แผนผังความคิด (Mind Mapping) ภาคเรียนที่ 2 ปีการศึกษา 2568',
    type: 'pdf',
    accent: 'pink',
  },
  {
    id: 'innov-research-memo',
    attachmentId: 'a1-6-2',
    bucket: 'pa_links_aspect1',
    category: 'research',
    categoryLabel: 'วิจัยในชั้นเรียน',
    badge: 'บันทึกข้อความ',
    title: 'บันทึกข้อความรายงานผลการวิจัยในชั้นเรียน 2/2568',
    subtitle: 'หลักฐานลงนามรับรองการวิจัย • ตัวชี้วัด 1.6',
    description:
      'บันทึกข้อความเสนอรายงานผลการวิจัยในชั้นเรียนต่อผู้บริหารสถานศึกษา ภาคเรียนที่ 2 ปีการศึกษา 2568 (2 หน้า)',
    type: 'pdf',
    accent: 'pink',
  },
  {
    id: 'innov-challenge-hats',
    attachmentId: 'ch-1',
    bucket: 'pa_links_core',
    category: 'research',
    categoryLabel: 'วิจัยในชั้นเรียน',
    badge: 'ประเด็นท้าทาย ว.PA',
    title: 'ประเด็นท้าทาย ม.1: การอ่านจับใจความด้วยเทคนิคหมวก 6 ใบ',
    subtitle: 'Six Thinking Hats • ระดับปฏิบัติที่คาดหวัง "ปรับประยุกต์"',
    description:
      'การแก้ปัญหาการอ่านจับใจความสำคัญของนักเรียนชั้นมัธยมศึกษาปีที่ 1 โรงเรียนคิชฌกูฏวิทยา ด้วยเทคนิคหมวก 6 ใบ',
    type: 'pdf',
    accent: 'pink',
  },
  {
    id: 'innov-good-teacher',
    attachmentId: 'a3-3-2',
    bucket: 'pa_links_aspect3',
    category: 'award',
    categoryLabel: 'รางวัล & เกียรติบัตร',
    badge: 'รางวัลครูสอนดี',
    title: 'รางวัล "ครูสอนดี" ระดับชั้นมัธยมศึกษาปีที่ 1 ประจำปีการศึกษา 2568',
    subtitle: 'โรงเรียนคิชฌกูฏวิทยา • ตัวชี้วัด 3.3',
    description:
      'รางวัลยกย่องเชิดชูเกียรติครูผู้ทุ่มเทการจัดการเรียนรู้และดูแลผู้เรียนชั้นมัธยมศึกษาปีที่ 1 อย่างมีประสิทธิภาพ',
    type: 'image',
    accent: 'orange',
  },
  {
    id: 'innov-cefr',
    attachmentId: 'a3-3-1',
    bucket: 'pa_links_aspect3',
    category: 'award',
    categoryLabel: 'รางวัล & เกียรติบัตร',
    badge: 'สพฐ. • CEFR A1',
    title: 'วุฒิบัตรการอบรมพัฒนาทักษะภาษาอังกฤษ (CEFR ระดับ A1)',
    subtitle: 'สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน • 7 กันยายน 2568',
    description:
      'ผ่านการอบรมและประเมินทักษะภาษาอังกฤษเพื่อการสื่อสารตามกรอบมาตรฐาน CEFR ระดับ A1 จาก สพฐ.',
    type: 'image',
    accent: 'orange',
  },
  {
    id: 'innov-woodbadge',
    attachmentId: 'a3-3-8',
    bucket: 'pa_links_aspect3',
    category: 'award',
    categoryLabel: 'รางวัล & เกียรติบัตร',
    badge: 'วูดแบดจ์ W.B.',
    title: 'คุณวุฒิวูดแบดจ์ (W.B.) และเครื่องหมายวูดแบดจ์สองท่อน',
    subtitle: 'คำสั่งสำนักงานลูกเสือแห่งชาติ ที่ 1/2569',
    description:
      'ได้รับการแต่งตั้งเป็นผู้มีคุณวุฒิวูดแบดจ์ (W.B.) และมีสิทธิประดับเครื่องหมายวูดแบดจ์สองท่อน ลงวันที่ 2 สิงหาคม 2568',
    type: 'pdf',
    accent: 'orange',
  },
  {
    id: 'innov-student-speech',
    attachmentId: 'a3-3-5',
    bucket: 'pa_links_aspect3',
    category: 'student',
    categoryLabel: 'ผลงานนักเรียน',
    badge: 'ชนะเลิศ ม.ต้น',
    title: 'ฝึกซ้อมนักเรียนชนะเลิศพูดสุนทรพจน์ สัปดาห์วิทยาศาสตร์ 2568',
    subtitle: 'ด.ญ.ณัฐกฤตา เจริญมรรค • ณ ม.ราชภัฏรำไพพรรณี',
    description:
      'ฝึกซ้อมนักเรียนเข้าแข่งขันการกล่าวสุนทรพจน์ งานสัปดาห์วิทยาศาสตร์แห่งชาติ 2568 ได้รับรางวัลชนะเลิศ ระดับชั้นมัธยมศึกษาตอนต้น',
    type: 'image',
    accent: 'green',
  },
  {
    id: 'innov-student-scholarship',
    attachmentId: 'a3-3-6',
    bucket: 'pa_links_aspect3',
    category: 'student',
    categoryLabel: 'ผลงานนักเรียน',
    badge: 'ทุนการศึกษา 4,000 บ.',
    title: 'นักเรียนรับทุนการศึกษาผู้มีความสามารถกล่าวสุนทรพจน์',
    subtitle: 'ด.ญ.ณัฐกฤตา & น.ส.คนัสนันท์ • สัปดาห์ส่งเสริมพระพุทธศาสนา',
    description:
      'นักเรียนได้รับคัดเลือกและรับทุนการศึกษาเนื่องในวันอาสาฬหบูชา-วันเข้าพรรษา คนละ 2,000 บาท รวม 4,000 บาท',
    type: 'image',
    accent: 'green',
  },
  {
    id: 'innov-student-onechild',
    attachmentId: 'a3-3-4',
    bucket: 'pa_links_aspect3',
    category: 'student',
    categoryLabel: 'ผลงานนักเรียน',
    badge: 'คุณภาพ ดีเด่น',
    title: 'รางวัลระดับคุณภาพ ดีเด่น "One Child One Knowledge"',
    subtitle: 'รายการ One Child OK • กลุ่มสาระการเรียนรู้ภาษาไทย',
    description:
      'การฝึกซ้อมและพัฒนานักเรียนเข้าร่วมรายการ One Child One Knowledge : One Child OK จนได้รับรางวัลระดับคุณภาพ ดีเด่น',
    type: 'image',
    accent: 'green',
  },
]

export const PA_INNOVATION_CATEGORIES = [
  { value: 'all', label: 'ทุกหมวด' },
  { value: 'innovation', label: 'นวัตกรรม & PLC' },
  { value: 'research', label: 'วิจัย & ประเด็นท้าทาย' },
  { value: 'award', label: 'รางวัล & เกียรติบัตร' },
  { value: 'student', label: 'ผลงานนักเรียน' },
] as const

export const PA_ALL_DOCUMENTS: PaDocumentCatalogItem[] = [
  ...PA_CORE_DOCUMENTS.map((doc) => ({
    id: doc.id,
    title: doc.title,
    caption: doc.caption || '',
    type: doc.type,
    bucket: doc.bucket,
    defaultUrl: doc.url,
    group: 'core' as const,
    groupLabel: 'เอกสารหลัก PA/SAR',
    indicatorCode: 'PA/SAR',
  })),
  ...PA_CHALLENGE.attachments.map((doc) => ({
    id: doc.id,
    title: doc.title,
    caption: doc.caption || '',
    type: doc.type,
    bucket: doc.bucket,
    group: 'challenge' as const,
    groupLabel: 'ประเด็นท้าทาย',
    indicatorCode: 'ส่วนที่ 2',
  })),
  ...PA_ASPECT_1_INDICATORS.flatMap((ind) =>
    ind.attachments.map((att) => ({
      id: att.id,
      title: att.title,
      caption: att.caption || ind.title,
      type: att.type,
      bucket: att.bucket,
      group: 'aspect1' as const,
      groupLabel: 'ด้านที่ 1 การจัดการเรียนรู้',
      indicatorCode: `ตัวชี้วัด ${ind.code}`,
    })),
  ),
  ...PA_ASPECT_2_INDICATORS.flatMap((ind) =>
    ind.attachments.map((att) => ({
      id: att.id,
      title: att.title,
      caption: att.caption || ind.title,
      type: att.type,
      bucket: att.bucket,
      group: 'aspect2' as const,
      groupLabel: 'ด้านที่ 2 ส่งเสริมสนับสนุน',
      indicatorCode: `ตัวชี้วัด ${ind.code}`,
    })),
  ),
  ...PA_ASPECT_3_INDICATORS.flatMap((ind) =>
    ind.attachments.map((att) => ({
      id: att.id,
      title: att.title,
      caption: att.caption || ind.title,
      type: att.type,
      bucket: att.bucket,
      group: 'aspect3' as const,
      groupLabel: 'ด้านที่ 3 พัฒนาตนเองฯ',
      indicatorCode: `ตัวชี้วัด ${ind.code}`,
    })),
  ),
]

export const PA_DOCUMENT_GROUPS = [
  { value: 'all', label: 'ทุกหมวดเอกสาร' },
  { value: 'core', label: 'เอกสารหลัก PA / SAR' },
  { value: 'aspect1', label: 'ด้านที่ 1 (1.1–1.8)' },
  { value: 'aspect2', label: 'ด้านที่ 2 (2.1–2.4)' },
  { value: 'aspect3', label: 'ด้านที่ 3 (3.1–3.3)' },
  { value: 'challenge', label: 'ประเด็นท้าทาย' },
] as const

export const PA_TOTAL_INDICATORS =
  PA_ASPECT_1_INDICATORS.length + PA_ASPECT_2_INDICATORS.length + PA_ASPECT_3_INDICATORS.length

export const PA_TOTAL_STUDENTS = PA_STUDENT_INFO_TABLES.gradeRows.reduce(
  (sum, r) => sum + r.total,
  0,
)
