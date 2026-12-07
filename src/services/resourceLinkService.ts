import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import type { CoursePageContent } from '../data/courseUnits'
import type { PaLinkBucketId } from '../data/paData'
import { db } from '../lib/firebase'
import {
  convertCanvaUrl,
  convertGoogleDriveUrl,
  convertGoogleFormsUrl,
  convertGoogleSlidesUrl,
  convertYouTubeUrl,
} from '../utils/embedHelpers'

export interface ResourceLinkEntry {
  id: string
  url: string
  updatedLabel?: string
}

export type ResourceLinkMap = Record<string, string>

export type ResourceLinkConfigId =
  | PaLinkBucketId
  | 'pa_resource_links_downloads'
  | 'pa_resource_links_media'

/**
 * Extracts Google Drive file ID from common sharing URL formats.
 */
export function extractGoogleDriveFileId(url: string): string | null {
  if (!url) return null
  const trimmed = url.trim()
  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileMatch?.[1]) return fileMatch[1]
  const idMatch = trimmed.match(/drive\.google\.com\/.*[?&]id=([a-zA-Z0-9_-]+)/)
  if (idMatch?.[1]) return idMatch[1]
  return null
}

/**
 * Returns an embeddable preview URL for Google Drive PDFs/files, Docs, Slides, Forms, YouTube, Canva, or direct PDFs.
 */
export function toSmartPreviewUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''
  const lower = trimmed.toLowerCase()

  if (lower.includes('drive.google.com')) {
    return convertGoogleDriveUrl(trimmed)
  }
  if (lower.includes('docs.google.com/document/d/')) {
    const match = trimmed.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/)
    if (match?.[1]) return `https://docs.google.com/document/d/${match[1]}/preview`
  }
  if (lower.includes('docs.google.com/spreadsheets/d/')) {
    const match = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/)
    if (match?.[1]) return `https://docs.google.com/spreadsheets/d/${match[1]}/preview`
  }
  if (lower.includes('docs.google.com/presentation')) {
    return convertGoogleSlidesUrl(trimmed)
  }
  if (lower.includes('docs.google.com/forms')) {
    return convertGoogleFormsUrl(trimmed)
  }
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return convertYouTubeUrl(trimmed)
  }
  if (lower.includes('canva.com/design/')) {
    return convertCanvaUrl(trimmed)
  }
  return trimmed
}

/**
 * Returns a direct download URL if the link is a Google Drive file, otherwise returns the original URL.
 */
export function toSmartDownloadUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''
  const driveId = extractGoogleDriveFileId(trimmed)
  if (driveId) {
    return `https://drive.google.com/uc?export=download&id=${driveId}`
  }
  return trimmed
}

/**
 * Subscribe to a PA-isolated resource link map stored in `site_config/{configId}` (uses `slides` list for Firestore rules compliance).
 */
export function subscribeToResourceLinks(
  configId: ResourceLinkConfigId,
  onUpdate: (links: ResourceLinkMap) => void,
): () => void {
  try {
    return onSnapshot(
      doc(db, 'site_config', configId),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as { slides?: ResourceLinkEntry[] }
          if (Array.isArray(data.slides)) {
            const map: ResourceLinkMap = {}
            for (const entry of data.slides) {
              if (entry?.id && typeof entry.url === 'string' && entry.url.trim()) {
                map[entry.id] = entry.url.trim()
              }
            }
            onUpdate(map)
            return
          }
        }
        onUpdate({})
      },
      () => onUpdate({}),
    )
  } catch {
    onUpdate({})
    return () => {}
  }
}

/**
 * Subscribe to multiple PA link buckets at once and return a merged map + per-bucket map.
 */
export function subscribeToMultipleResourceBuckets(
  buckets: PaLinkBucketId[],
  onUpdate: (byBucket: Record<PaLinkBucketId, ResourceLinkMap>) => void,
): () => void {
  const state: Record<PaLinkBucketId, ResourceLinkMap> = {
    pa_links_core: {},
    pa_links_aspect1: {},
    pa_links_aspect2: {},
    pa_links_aspect3: {},
  }

  const unsubs = buckets.map((bucket) =>
    subscribeToResourceLinks(bucket, (links) => {
      state[bucket] = links
      onUpdate({ ...state })
    }),
  )

  return () => {
    unsubs.forEach((fn) => fn())
  }
}

/**
 * Save a single item's URL into `site_config/{configId}` while preserving other items.
 */
export async function saveResourceLink(
  configId: ResourceLinkConfigId,
  currentLinks: ResourceLinkMap,
  itemId: string,
  nextUrl: string,
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<ResourceLinkMap> {
  const updated: ResourceLinkMap = { ...currentLinks }
  const cleaned = nextUrl.trim()
  if (cleaned) {
    updated[itemId] = cleaned
  } else {
    delete updated[itemId]
  }

  const slides: ResourceLinkEntry[] = Object.entries(updated).map(([id, url]) => ({
    id,
    url,
  }))

  await setDoc(doc(db, 'site_config', configId), {
    slides,
    updatedAt: serverTimestamp(),
    publishedBy: publishedBy || 'paopornpimon@gmail.com',
  })

  return updated
}

/**
 * Subscribe to live course/PA content stored in `courses/pa_{courseId}`.
 */
export function subscribeToCourseContent(
  courseId: string,
  fallback: CoursePageContent,
  onUpdate: (content: CoursePageContent) => void,
): () => void {
  try {
    const safeId = courseId.startsWith('pa_') ? courseId : `pa_${courseId}`
    return onSnapshot(
      doc(db, 'courses', safeId),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as Partial<CoursePageContent>
          if (Array.isArray(data.units) && Array.isArray(data.teachingPlans)) {
            onUpdate({
              units: data.units,
              teachingPlans: data.teachingPlans,
            })
            return
          }
        }
        onUpdate(fallback)
      },
      () => onUpdate(fallback),
    )
  } catch {
    onUpdate(fallback)
    return () => {}
  }
}

/**
 * Publish updated content to `courses/pa_{courseId}` (never overwrites KDC docs).
 */
export async function saveCourseContent(
  courseId: string,
  meta: { title: string; code: string; description: string },
  content: CoursePageContent,
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  const safeId = courseId.startsWith('pa_') ? courseId : `pa_${courseId}`
  await setDoc(doc(db, 'courses', safeId), {
    courseId: safeId,
    title: meta.title,
    code: meta.code,
    description: meta.description,
    units: content.units,
    teachingPlans: content.teachingPlans,
    updatedAt: serverTimestamp(),
    publishedBy: publishedBy || 'paopornpimon@gmail.com',
  })
}
