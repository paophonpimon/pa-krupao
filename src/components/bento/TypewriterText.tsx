import { useEffect, useState } from 'react'

type TypewriterTextProps = {
  phrases: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseMs?: number
  loop?: boolean
  className?: string
}

export function TypewriterText({
  phrases,
  typingSpeed = 62,
  deletingSpeed = 34,
  pauseMs = 2100,
  loop = true,
  className = 'bento-typewriter',
}: TypewriterTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const currentPhrase = phrases[phraseIndex] || ''
  const phrasesKey = phrases.join('|')

  // Reset typing cleanly whenever the phrase list changes (e.g. switching pages)
  useEffect(() => {
    setPhraseIndex(0)
    setCharCount(0)
    setIsDeleting(false)
  }, [phrasesKey])

  useEffect(() => {
    if (phrases.length === 0) return

    // If loop is false and we finished typing the single phrase, stay complete
    if (!loop && charCount >= currentPhrase.length) return

    let delay = isDeleting ? deletingSpeed : typingSpeed

    if (!isDeleting && charCount === currentPhrase.length) {
      delay = pauseMs
    } else if (isDeleting && charCount === 0) {
      delay = 360
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((c) => c + 1)
        } else if (loop) {
          setIsDeleting(true)
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1)
        } else {
          setIsDeleting(false)
          setPhraseIndex((i) => (i + 1) % phrases.length)
        }
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [charCount, currentPhrase.length, deletingSpeed, isDeleting, loop, pauseMs, phrases.length, typingSpeed])

  return (
    <span className={className} aria-live="polite">
      <span className="bento-typewriter-text">{currentPhrase.slice(0, charCount)}</span>
      <span className="bento-typewriter-cursor" aria-hidden="true" />
    </span>
  )
}
