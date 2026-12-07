export type DownloadItem = {
  id: string
  title: string
  category: string
  fileType: 'PDF' | 'DOCX' | 'PPTX'
  size: string
  date: string
}

export const downloads: DownloadItem[] = [
  {
    id: 'reading-worksheet',
    title: 'ใบงานการอ่านจับใจความ',
    category: 'ใบงาน',
    fileType: 'PDF',
    size: '1.2 MB',
    date: '15 กรกฎาคม 2569',
  },
  {
    id: 'word-class-handout',
    title: 'ใบความรู้เรื่องชนิดของคำ',
    category: 'ใบความรู้',
    fileType: 'PDF',
    size: '860 KB',
    date: '12 กรกฎาคม 2569',
  },
  {
    id: 'literature-activity',
    title: 'กิจกรรมวิเคราะห์วรรณคดี',
    category: 'กิจกรรม',
    fileType: 'DOCX',
    size: '540 KB',
    date: '8 กรกฎาคม 2569',
  },
  {
    id: 'local-language-slides',
    title: 'สไลด์คำท้องถิ่นน่ารู้',
    category: 'สื่อการสอน',
    fileType: 'PPTX',
    size: '3.8 MB',
    date: '2 กรกฎาคม 2569',
  },
  {
    id: 'analysis-rubric',
    title: 'เกณฑ์ประเมินการอ่านเชิงวิเคราะห์',
    category: 'แบบประเมิน',
    fileType: 'PDF',
    size: '620 KB',
    date: '27 มิถุนายน 2569',
  },
  {
    id: 'writing-template',
    title: 'แบบร่างโครงเรื่องสร้างสรรค์',
    category: 'แบบฝึกหัด',
    fileType: 'DOCX',
    size: '410 KB',
    date: '20 มิถุนายน 2569',
  },
]

export const downloadTypes = ['ทุกประเภท', 'PDF', 'DOCX', 'PPTX'] as const
