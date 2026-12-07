import { useEffect } from 'react'

const THAI_DIGITS = ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'] as const
const SKIP_SELECTOR = 'script, style, noscript, input, textarea, code, pre, [contenteditable="true"], [data-keep-arabic="true"]'
const PRESERVE_TOKEN_RE = /(https?:\/\/\S+|\S+@\S+\.\S+)/g

/**
 * Convert ASCII digits (0-9) to Thai numerals (๐-๙),
 * while preserving URLs and email addresses.
 */
export function toThaiNumerals(input: string): string {
  if (!/[0-9]/.test(input)) return input
  return input
    .split(PRESERVE_TOKEN_RE)
    .map((part) => {
      if (/^(https?:\/\/\S+|\S+@\S+\.\S+)$/.test(part)) return part
      return part.replace(/[0-9]/g, (d) => THAI_DIGITS[Number(d)])
    })
    .join('')
}

function shouldSkipTextNode(node: Text): boolean {
  const parent = node.parentElement
  if (!parent) return true
  if (parent.closest(SKIP_SELECTOR)) return true
  return false
}

function convertTextNode(node: Text): void {
  const val = node.nodeValue
  if (!val || !/[0-9]/.test(val)) return
  if (shouldSkipTextNode(node)) return
  const converted = toThaiNumerals(val)
  if (converted !== val) {
    node.nodeValue = converted
  }
}

function walkAndConvert(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    convertTextNode(root as Text)
    return
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let current = walker.nextNode()
  while (current) {
    convertTextNode(current as Text)
    current = walker.nextNode()
  }
}

/**
 * Automatically converts all displayed ASCII digits across the rendered DOM
 * into Thai numerals (๐-๙) without mutating React state, routes, inputs, or URLs.
 */
export function useGlobalThaiNumerals(enabled = true): void {
  useEffect(() => {
    if (!enabled) return
    const root = document.getElementById('root')
    if (!root) return

    let isApplying = false
    const apply = (target: Node) => {
      if (isApplying) return
      isApplying = true
      try {
        walkAndConvert(target)
      } finally {
        isApplying = false
      }
    }

    apply(root)

    const observer = new MutationObserver((mutations) => {
      if (isApplying) return
      isApplying = true
      try {
        for (const mutation of mutations) {
          if (mutation.type === 'characterData') {
            if (mutation.target.nodeType === Node.TEXT_NODE) {
              convertTextNode(mutation.target as Text)
            }
          } else if (mutation.type === 'childList') {
            mutation.addedNodes.forEach((node) => walkAndConvert(node))
          }
        }
      } finally {
        isApplying = false
      }
    })

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    return () => observer.disconnect()
  }, [enabled])
}
