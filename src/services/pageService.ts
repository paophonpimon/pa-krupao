import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import type { DynamicPageDocument, EditorBlock } from '../types/editor'

export interface HomeLayoutDocument {
  blocks: EditorBlock[]
  updatedAt: unknown
  publishedBy: string
}

const PAGES_COLLECTION = collection(db, 'pages')

// Isolated PA KRUPAO document IDs (never overwrite KDC or legacy krupao-pa documents!)
export const PA_HOME_LAYOUT_ID = 'pa_home_layout'
export const PA_CUSTOM_PAGE_PREFIX = 'pa_custom_'

const HOME_PAGE_DOC_REF = doc(db, 'pages', PA_HOME_LAYOUT_ID)

export const BUILTIN_PAGE_IDS = [
  'pa_home_layout',
  'pa_builtin_aspects',
  'pa_builtin_challenge',
  'pa_builtin_innovations',
  'pa_builtin_documents',
  'pa_builtin_about',
] as const

export async function publishPageBlocks(
  pageId: string,
  title: string,
  blocks: EditorBlock[],
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  const safeId = pageId.startsWith('pa_') ? pageId : `pa_${pageId}`
  const ref = doc(db, 'pages', safeId)
  await setDoc(ref, {
    id: safeId,
    slug: safeId,
    title,
    showInNav: false,
    order: 0,
    blocks,
    updatedAt: serverTimestamp(),
    publishedBy,
  })
}

export async function fetchPageBlocks(pageId: string): Promise<EditorBlock[]> {
  try {
    const safeId = pageId.startsWith('pa_') ? pageId : `pa_${pageId}`
    const snap = await getDoc(doc(db, 'pages', safeId))
    if (snap.exists()) {
      const data = snap.data() as HomeLayoutDocument
      if (Array.isArray(data.blocks)) return data.blocks
    }
  } catch (error) {
    console.warn(`[PA KRUPAO Firebase] Could not fetch ${pageId}:`, error)
  }
  return []
}

export function subscribeToPageBlocks(
  pageId: string,
  onUpdate: (blocks: EditorBlock[]) => void,
): () => void {
  try {
    const safeId = pageId.startsWith('pa_') ? pageId : `pa_${pageId}`
    return onSnapshot(
      doc(db, 'pages', safeId),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as HomeLayoutDocument
          if (Array.isArray(data.blocks)) {
            onUpdate(data.blocks)
            return
          }
        }
        onUpdate([])
      },
      () => onUpdate([]),
    )
  } catch {
    onUpdate([])
    return () => {}
  }
}

/**
 * Publish / Save block layout to Firestore pages/pa_home_layout
 */
export async function publishHomeLayout(
  blocks: EditorBlock[],
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  await setDoc(HOME_PAGE_DOC_REF, {
    id: PA_HOME_LAYOUT_ID,
    slug: 'pa-home',
    title: 'หน้าแรก PA KRUPAO',
    showInNav: false,
    order: 0,
    blocks,
    updatedAt: serverTimestamp(),
    publishedBy,
  })
}

/**
 * Clear published pa_home_layout so default homepage extra blocks reset
 */
export async function resetHomeLayoutToDefault(): Promise<void> {
  await deleteDoc(HOME_PAGE_DOC_REF)
}

/**
 * Fetch published block layout from Firestore with graceful fallback
 */
export async function fetchHomeLayout(): Promise<EditorBlock[] | null> {
  try {
    const snap = await getDoc(HOME_PAGE_DOC_REF)
    if (snap.exists()) {
      const data = snap.data() as HomeLayoutDocument
      if (Array.isArray(data.blocks) && data.blocks.length > 0) {
        return data.blocks
      }
    }
  } catch (error) {
    console.warn('[PA KRUPAO Firebase] Could not fetch pa_home_layout from Firestore:', error)
  }
  return null
}

/**
 * Subscribe to real-time updates of pa_home_layout
 */
export function subscribeToHomeLayout(
  onUpdate: (blocks: EditorBlock[] | null) => void,
): () => void {
  try {
    return onSnapshot(
      HOME_PAGE_DOC_REF,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as HomeLayoutDocument
          if (Array.isArray(data.blocks)) {
            onUpdate(data.blocks)
            return
          }
        }
        onUpdate(null)
      },
      (error) => {
        console.warn('[PA KRUPAO Firebase] Realtime snapshot error:', error)
        onUpdate(null)
      },
    )
  } catch (error) {
    console.warn('[PA KRUPAO Firebase] Failed to subscribe to Firestore:', error)
    onUpdate(null)
    return () => {}
  }
}

/**
 * Save / Publish a custom multi-page document to Firestore pages/pa_custom_{id}
 */
export async function publishDynamicPage(
  page: Omit<DynamicPageDocument, 'updatedAt'>,
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  const rawSafe = page.id.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase()
  const safeId = rawSafe.startsWith(PA_CUSTOM_PAGE_PREFIX)
    ? rawSafe
    : `${PA_CUSTOM_PAGE_PREFIX}${rawSafe}`
  const ref = doc(db, 'pages', safeId)
  await setDoc(ref, {
    ...page,
    id: safeId,
    slug: page.slug.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase(),
    updatedAt: serverTimestamp(),
    publishedBy,
  })
}

/**
 * Delete a custom dynamic page from Firestore (restricted to pa_custom_* docs only)
 */
export async function deleteDynamicPage(pageId: string): Promise<void> {
  if (!pageId || !pageId.startsWith(PA_CUSTOM_PAGE_PREFIX)) return
  await deleteDoc(doc(db, 'pages', pageId))
}

/**
 * Fetch all custom PA pages (strictly prefixed with pa_custom_ so KDC / legacy PA docs are untouched)
 */
export async function fetchAllDynamicPages(): Promise<DynamicPageDocument[]> {
  try {
    const snap = await getDocs(PAGES_COLLECTION)
    const result: DynamicPageDocument[] = []
    snap.forEach((docSnap) => {
      if (!docSnap.id.startsWith(PA_CUSTOM_PAGE_PREFIX)) return
      const data = docSnap.data() as Partial<DynamicPageDocument>
      if (data.slug && data.title && Array.isArray(data.blocks)) {
        result.push({
          id: docSnap.id,
          slug: data.slug,
          title: data.title,
          description: data.description || '',
          showInNav: Boolean(data.showInNav),
          order: typeof data.order === 'number' ? data.order : 99,
          blocks: data.blocks,
          updatedAt: data.updatedAt,
          publishedBy: data.publishedBy,
        })
      }
    })
    return result.sort((a, b) => a.order - b.order)
  } catch (error) {
    console.warn('[PA KRUPAO Firebase] Could not fetch dynamic pages:', error)
    return []
  }
}

/**
 * Subscribe to all custom PA pages for live navigation & dynamic routing
 */
export function subscribeToDynamicPages(
  onUpdate: (pages: DynamicPageDocument[]) => void,
): () => void {
  try {
    return onSnapshot(
      PAGES_COLLECTION,
      (snap) => {
        const result: DynamicPageDocument[] = []
        snap.forEach((docSnap) => {
          if (!docSnap.id.startsWith(PA_CUSTOM_PAGE_PREFIX)) return
          const data = docSnap.data() as Partial<DynamicPageDocument>
          if (data.slug && data.title && Array.isArray(data.blocks)) {
            result.push({
              id: docSnap.id,
              slug: data.slug,
              title: data.title,
              description: data.description || '',
              showInNav: Boolean(data.showInNav),
              order: typeof data.order === 'number' ? data.order : 99,
              blocks: data.blocks,
              updatedAt: data.updatedAt,
              publishedBy: data.publishedBy,
            })
          }
        })
        onUpdate(result.sort((a, b) => a.order - b.order))
      },
      (error) => {
        console.warn('[PA KRUPAO Firebase] Dynamic pages subscription error:', error)
        onUpdate([])
      },
    )
  } catch (error) {
    console.warn('[PA KRUPAO Firebase] Failed to subscribe to dynamic pages:', error)
    onUpdate([])
    return () => {}
  }
}
