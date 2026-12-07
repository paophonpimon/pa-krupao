export type BlockType =
  | 'hero'
  | 'richText'
  | 'imageGallery'
  | 'columns'
  | 'media'
  | 'pdf'
  | 'accordion'
  | 'courseGrid'

export interface HeroBlockData {
  title: string
  subtitle: string
  description: string
  ctaText: string
  ctaLink: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  bgImageUrl?: string
  bgTheme?: 'purple' | 'indigo' | 'sunset' | 'dark'
}

export interface RichTextBlockData {
  eyebrow?: string
  heading: string
  body: string
  align: 'left' | 'center'
  style: 'clean' | 'callout' | 'gold'
  ctaText?: string
  ctaLink?: string
}

export interface GalleryImageItem {
  id: string
  imageUrl: string
  title: string
  caption?: string
}

export interface ImageGalleryBlockData {
  title: string
  subtitle?: string
  layout: 'carousel' | 'grid'
  columns?: 2 | 3
  images: GalleryImageItem[]
}

export interface ColumnCardItem {
  id: string
  imageUrl?: string
  icon?: string
  title: string
  description: string
  linkText?: string
  linkUrl?: string
}

export interface ColumnsBlockData {
  sectionTitle?: string
  columns: 2 | 3
  items: ColumnCardItem[]
}

export interface PdfBlockData {
  title: string
  description?: string
  rawUrl: string
  embedUrl: string
  height: number
}

export interface MediaBlockData {
  title: string
  description?: string
  mediaType: 'youtube' | 'slides' | 'canva' | 'forms' | 'auto'
  rawUrl: string
  embedUrl: string
  aspectRatio: '16/9' | '4/3'
}

export interface AccordionItem {
  id: string
  title: string
  content: string
  linkText?: string
  linkUrl?: string
}

export interface AccordionBlockData {
  sectionTitle: string
  sectionSubtitle?: string
  items: AccordionItem[]
}

export interface CourseCardItem {
  id: string
  title: string
  code: string
  room: string
  students: number
  symbol: string
  accent: 'pink' | 'blue' | 'orange' | 'green' | 'purple'
  link: string
}

export interface CourseGridBlockData {
  sectionTitle: string
  sectionSubtitle?: string
  columns: 2 | 3 | 4
  courses: CourseCardItem[]
}

export type BlockDataMap = {
  hero: HeroBlockData
  richText: RichTextBlockData
  imageGallery: ImageGalleryBlockData
  columns: ColumnsBlockData
  pdf: PdfBlockData
  media: MediaBlockData
  accordion: AccordionBlockData
  courseGrid: CourseGridBlockData
}

export type HeroBlock = { id: string; type: 'hero'; order: number; data: HeroBlockData }
export type RichTextBlock = { id: string; type: 'richText'; order: number; data: RichTextBlockData }
export type ImageGalleryBlock = {
  id: string
  type: 'imageGallery'
  order: number
  data: ImageGalleryBlockData
}
export type ColumnsBlock = { id: string; type: 'columns'; order: number; data: ColumnsBlockData }
export type PdfBlock = { id: string; type: 'pdf'; order: number; data: PdfBlockData }
export type MediaBlock = { id: string; type: 'media'; order: number; data: MediaBlockData }
export type AccordionBlock = {
  id: string
  type: 'accordion'
  order: number
  data: AccordionBlockData
}
export type CourseGridBlock = {
  id: string
  type: 'courseGrid'
  order: number
  data: CourseGridBlockData
}

export type EditorBlock =
  | HeroBlock
  | RichTextBlock
  | ImageGalleryBlock
  | ColumnsBlock
  | PdfBlock
  | MediaBlock
  | AccordionBlock
  | CourseGridBlock

export type EditorViewMode = 'edit' | 'student'

export interface DynamicPageDocument {
  id: string
  slug: string
  title: string
  description?: string
  showInNav: boolean
  order: number
  blocks: EditorBlock[]
  updatedAt?: unknown
  publishedBy?: string
}
