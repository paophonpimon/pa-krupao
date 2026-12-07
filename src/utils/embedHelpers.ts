/**
 * Converts a Google Drive sharing URL into an iframe-embeddable /preview URL.
 */
export function convertGoogleDriveUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()

  const fileIdMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileIdMatch && fileIdMatch[1]) {
    return `https://drive.google.com/file/d/${fileIdMatch[1]}/preview`
  }

  const queryIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (queryIdMatch && queryIdMatch[1]) {
    return `https://drive.google.com/file/d/${queryIdMatch[1]}/preview`
  }

  return trimmed
}

/**
 * Converts a Google Drive image sharing URL into a direct displayable image URL
 * (using Drive's reliable lh3 thumbnail endpoint so images load cleanly in <img> tags).
 */
export function convertGoogleDriveImageUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()

  const fileIdMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileIdMatch && fileIdMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${fileIdMatch[1]}=w1600`
  }

  const queryIdMatch = trimmed.match(/drive\.google\.com\/.*[?&]id=([a-zA-Z0-9_-]+)/)
  if (queryIdMatch && queryIdMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${queryIdMatch[1]}=w1600`
  }

  return trimmed
}

/**
 * Converts YouTube watch, short, or share URLs into embed URLs.
 */
export function convertYouTubeUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()

  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]+)/)
  if (shortMatch && shortMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${shortMatch[1]}`
  }

  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/)
  if (shortsMatch && shortsMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${shortsMatch[1]}`
  }

  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]+)/)
  if (watchMatch && watchMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${watchMatch[1]}`
  }

  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/)
  if (embedMatch && embedMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${embedMatch[1]}`
  }

  return trimmed
}

/**
 * Converts Google Slides sharing URL into an embed URL.
 */
export function convertGoogleSlidesUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()

  const slideIdMatch = trimmed.match(/docs\.google\.com\/presentation\/d\/([a-zA-Z0-9_-]+)/)
  if (slideIdMatch && slideIdMatch[1]) {
    return `https://docs.google.com/presentation/d/${slideIdMatch[1]}/embed?start=false&loop=false&delayms=3000`
  }

  return trimmed
}

/**
 * Converts Canva design sharing URL into an embed URL.
 */
export function convertCanvaUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()
  if (trimmed.includes('canva.com/design/')) {
    const base = trimmed.split('?')[0].replace(/\/edit$|\/watch$/, '/view')
    return `${base}?embed`
  }
  return trimmed
}

/**
 * Converts Google Forms sharing URL into an embedded viewform URL.
 */
export function convertGoogleFormsUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()
  if (trimmed.includes('docs.google.com/forms/')) {
    const clean = trimmed.split('?')[0].replace(/\/edit$/, '/viewform')
    return `${clean}?embedded=true`
  }
  return trimmed
}

/**
 * Automatically detects whether an input URL is YouTube, Google Slides, Canva, Forms, or generic.
 */
export function detectMediaType(url: string): 'youtube' | 'slides' | 'canva' | 'forms' | 'auto' {
  if (!url) return 'auto'
  const lower = url.toLowerCase()
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube'
  if (lower.includes('docs.google.com/presentation')) return 'slides'
  if (lower.includes('canva.com/design')) return 'canva'
  if (lower.includes('docs.google.com/forms')) return 'forms'
  return 'auto'
}

/**
 * Unified embed converter for media items (YouTube, Slides, Canva, Google Forms, Drive, Padlet, Wordwall).
 */
export function resolveMediaEmbedUrl(
  url: string,
  type: 'youtube' | 'slides' | 'canva' | 'forms' | 'auto' = 'auto',
): string {
  const resolvedType = type === 'auto' ? detectMediaType(url) : type
  if (resolvedType === 'youtube') return convertYouTubeUrl(url)
  if (resolvedType === 'slides') return convertGoogleSlidesUrl(url)
  if (resolvedType === 'canva') return convertCanvaUrl(url)
  if (resolvedType === 'forms') return convertGoogleFormsUrl(url)
  if (url.includes('drive.google.com')) return convertGoogleDriveUrl(url)
  return url.trim()
}
