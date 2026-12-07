import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  PA_ALL_DOCUMENTS,
  PA_ASPECTS,
  PA_CHALLENGE,
  PA_CORE_DOCUMENTS,
  PA_INNOVATIONS,
  PA_PROFILE,
  PA_ROUND_META,
  PA_STUDENT_INFO_TABLES,
  PA_TOTAL_STUDENTS,
} from '../../data/paData'
import { ScrollReveal } from './ScrollReveal'

export interface ShowcaseCardItem {
  id: string
  badge: string
  badgeSub: string
  title: string
  subtitle: string
  group: string
  rating: string
  imageUrl: string
  description: string
  highlights: string[]
  ctaLabel: string
  ctaLink: string
}

const SHOWCASE_CARDS: ShowcaseCardItem[] = [
  {
    id: PA_ASPECTS[0].id,
    badge: 'ด้านที่ 1',
    badgeSub: '8 ตัวชี้วัด',
    title: 'การจัดการเรียนรู้',
    subtitle: 'ตัวชี้วัด 1.1–1.8 • หลักสูตร แผน สื่อ วิจัย',
    group: 'มาตรฐาน 3 ด้าน',
    rating: '8 ตัวชี้วัด',
    imageUrl: '/assets/images/kdc-hero-background.png',
    description: PA_ASPECTS[0].description,
    highlights: [
      '1.1 หลักสูตรแกนกลางฯ & หลักสูตรสถานศึกษา 2568',
      '1.2–1.3 วิเคราะห์ผู้เรียน แผนการสอน และคำสั่งสอน 2/2568',
      '1.4–1.5 สื่อนวัตกรรม แบบทดสอบ และผลงานนักเรียน 4 รายวิชา',
      '1.6 วิจัยในชั้นเรียน ม.5 ด้วย Mind Mapping & 1.7–1.8 โฮมรูม ม.1/3',
    ],
    ctaLabel: 'เปิดดูหลักฐานด้านที่ 1 (1.1–1.8) ›',
    ctaLink: '/aspects/aspect-1',
  },
  {
    id: PA_ASPECTS[1].id,
    badge: 'ด้านที่ 2',
    badgeSub: '4 ตัวชี้วัด',
    title: 'ส่งเสริมและสนับสนุน',
    subtitle: `ตัวชี้วัด 2.1–2.4 • ผลสัมฤทธิ์ X̄ = ${PA_STUDENT_INFO_TABLES.averageGpa}`,
    group: 'มาตรฐาน 3 ด้าน',
    rating: `${PA_TOTAL_STUDENTS} คน`,
    imageUrl: '/assets/images/thai-pa/scene-literature.jpg',
    description: PA_ASPECTS[1].description,
    highlights: [
      `2.1 ผลสัมฤทธิ์ทางการเรียนผู้เรียน ${PA_TOTAL_STUDENTS} คน (X̄ = ${PA_STUDENT_INFO_TABLES.averageGpa})`,
      '2.1 คุณลักษณะอันพึงประสงค์ 100.00% • อ่าน คิดวิเคราะห์ เขียน 100.00%',
      '2.2 รายงานระบบดูแลช่วยเหลือนักเรียน SDQ / EQ ชั้น ม.1/3',
      '2.3–2.4 โครงการสัปดาห์ห้องสมุด ความเป็นเลิศภาษาไทย & ประชุมผู้ปกครอง',
    ],
    ctaLabel: 'เปิดดูหลักฐานด้านที่ 2 & ตารางผลสัมฤทธิ์ ›',
    ctaLink: '/aspects/aspect-2',
  },
  {
    id: PA_ASPECTS[2].id,
    badge: 'ด้านที่ 3',
    badgeSub: '3 ตัวชี้วัด',
    title: 'พัฒนาตนเองและวิชาชีพ',
    subtitle: 'ตัวชี้วัด 3.1–3.3 • ID Plan • PLC • รางวัลเด่น',
    group: 'มาตรฐาน 3 ด้าน',
    rating: '3 ตัวชี้วัด',
    imageUrl: '/assets/images/kdc-hero-background2.png',
    description: PA_ASPECTS[2].description,
    highlights: [
      '3.1 แผนพัฒนาตนเอง ID Plan, รายงานอบรม พช.02 และนิเทศการสอน ม.1/4',
      '3.2 PLC 2/2568 & นวัตกรรม "ห้องสมุดพูดได้" ชนะเลิศ Best Practices',
      '3.3 วุฒิบัตร CEFR A1 • รางวัลครูสอนดี ม.1 • One Child OK ดีเด่น',
      '3.3 ฝึกซ้อมนักเรียนชนะเลิศพูดสุนทรพจน์ & คุณวุฒิวูดแบดจ์ (W.B.) สองท่อน',
    ],
    ctaLabel: 'เปิดดูหลักฐานด้านที่ 3 (3.1–3.3) ›',
    ctaLink: '/aspects/aspect-3',
  },
  {
    id: 'showcase-challenge',
    badge: 'ส่วนที่ 2',
    badgeSub: 'ว.PA',
    title: 'ประเด็นท้าทาย หมวก 6 ใบ',
    subtitle: 'การอ่านจับใจความสำคัญ • นักเรียนชั้น ม.1',
    group: 'นวัตกรรม & วิจัย',
    rating: PA_CHALLENGE.expectedLevel,
    imageUrl: '/assets/images/banner-classrooms.png',
    description: PA_CHALLENGE.description,
    highlights: PA_CHALLENGE.methods,
    ctaLabel: 'เปิดอ่านรายละเอียดประเด็นท้าทาย ›',
    ctaLink: '/challenge',
  },
  {
    id: 'showcase-core-docs',
    badge: `${PA_ALL_DOCUMENTS.length} รายการ`,
    badgeSub: 'PA/SAR',
    title: 'คลังเอกสาร PA • บันทึก • SAR',
    subtitle: 'ข้อตกลง PA • บันทึกข้อความ • รายงาน SAR • คำสั่ง',
    group: 'เอกสาร PA / ผู้จัดทำ',
    rating: 'PDF / Drive',
    imageUrl: '/assets/images/banner-library.png',
    description:
      'ศูนย์รวมเอกสารสำคัญประจำรอบปีงบประมาณ 2569 ครั้งที่ 1 ทั้งแบบข้อตกลง PA บันทึกข้อความ รายงาน SAR คำสั่งสอน และหลักฐานทุกตัวชี้วัด เปิดอ่านบนหน้าเว็บได้ทันที',
    highlights: [
      ...PA_CORE_DOCUMENTS.map((d) => d.title),
      'เอกสารหลักฐานประกอบครบทั้ง 15 ตัวชี้วัด พร้อมระบบเปิดอ่าน PDF',
    ],
    ctaLabel: 'เปิดคลังเอกสาร ว.PA ทั้งหมด ›',
    ctaLink: '/documents',
  },
  {
    id: 'showcase-best-practices',
    badge: 'ชนะเลิศ',
    badgeSub: 'ดีเยี่ยม',
    title: 'นวัตกรรม "ห้องสมุดพูดได้"',
    subtitle: 'Smart Library Classroom • Best Practices',
    group: 'นวัตกรรม & วิจัย',
    rating: `${PA_INNOVATIONS.length} ผลงาน`,
    imageUrl: '/assets/images/banner-media.png',
    description:
      'ผลงานวิธีปฏิบัติที่เป็นเลิศ (Best Practices) กิจกรรมห้องสมุด มัธยมศึกษา ภาคตะวันออก พร้อมรางวัลครูสอนดี ม.1 และความสำเร็จของนักเรียนในการประกวดพูดสุนทรพจน์ระดับเขตและระดับชาติ',
    highlights: [
      'รางวัลชนะเลิศ คุณภาพระดับดีเยี่ยม (Best Practices) ภาคตะวันออก',
      'รางวัล "ครูสอนดี" ระดับชั้นมัธยมศึกษาปีที่ 1 ปีการศึกษา 2568',
      'รางวัลระดับคุณภาพ ดีเด่น "One Child One Knowledge"',
      'นักเรียนชนะเลิศพูดสุนทรพจน์ สัปดาห์วิทยาศาสตร์ & รับทุนการศึกษา 4,000 บาท',
    ],
    ctaLabel: 'เปิดชมนวัตกรรม & รางวัลที่ภาคภูมิใจ ›',
    ctaLink: '/innovations',
  },
  {
    id: 'showcase-research',
    badge: 'วิจัย ม.5',
    badgeSub: '1.6',
    title: 'วิจัยในชั้นเรียน Mind Mapping',
    subtitle: 'พัฒนาทักษะการอ่านจับใจความ • ภาคเรียน 2/2568',
    group: 'นวัตกรรม & วิจัย',
    rating: 'วิจัย & CEFR',
    imageUrl: '/assets/images/thai-pa/decor-scroll.jpg',
    description:
      'รายงานการวิจัยในชั้นเรียนเรื่อง "การพัฒนาทักษะการอ่านจับใจความของนักเรียนชั้นมัธยมศึกษาปีที่ 5 โดยใช้แผนผังความคิด (Mind Mapping)" พร้อมบันทึกข้อความลงนามรับรองและเกียรติบัตรวิชาชีพ',
    highlights: [
      'รายงานการวิจัยในชั้นเรียน ม.5 (Mind Mapping) 2/2568',
      'บันทึกข้อความรายงานผลการวิจัยในชั้นเรียน (2 หน้า)',
      'วุฒิบัตรการอบรมทักษะภาษาอังกฤษ CEFR ระดับ A1 (สพฐ.)',
      'คำสั่งแต่งตั้งคุณวุฒิวูดแบดจ์ (W.B.) สองท่อน ที่ 1/2569',
    ],
    ctaLabel: 'ดูงานวิจัยและเกียรติบัตร ›',
    ctaLink: '/innovations?category=research',
  },
  {
    id: 'showcase-profile',
    badge: 'ผู้จัดทำ',
    badgeSub: 'ครูเภา',
    title: 'ข้อมูลผู้จัดทำ & ภาระงาน ก.ค.ศ.',
    subtitle: `${PA_PROFILE.fullName} • ${PA_PROFILE.school}`,
    group: 'เอกสาร PA / ผู้จัดทำ',
    rating: '20 ชม. 20 น.',
    imageUrl: '/assets/images/thai-pa/decor-lotus.jpg',
    description: PA_PROFILE.bio,
    highlights: [
      `ตำแหน่ง ${PA_PROFILE.position} วิทยฐานะ ${PA_PROFILE.academicStanding} • กลุ่มสาระฯ ${PA_PROFILE.learningArea}`,
      `วุฒิการศึกษา: ${PA_PROFILE.education}`,
      PA_PROFILE.totalHoursText,
      `รอบการประเมิน ${PA_ROUND_META.title} (${PA_ROUND_META.dateRange})`,
    ],
    ctaLabel: 'ดูประวัติ ภาระงาน & การมาปฏิบัติราชการ ›',
    ctaLink: '/about',
  },
]

type FlightState = {
  imageUrl: string
  from: DOMRect
  to: DOMRect | null
  flying: boolean
}

type CinematicShowcaseProps = {
  sectionRef: React.RefObject<HTMLElement | null>
  filterGroup?: string
}

export function CinematicShowcase({ sectionRef, filterGroup = 'ทุกหมวดหมู่' }: CinematicShowcaseProps) {
  const navigate = useNavigate()
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({})
  const [revealed, setRevealed] = useState(false)
  const [activeCard, setActiveCard] = useState<ShowcaseCardItem | null>(null)
  const [detailRevealed, setDetailRevealed] = useState(false)
  const [flight, setFlight] = useState<FlightState | null>(null)
  const [photoLanded, setPhotoLanded] = useState(false)
  const detailImgRef = useRef<HTMLDivElement | null>(null)
  const gridRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  // Mobile Sticky Stacking Cards (krupao-pa silky progressive scale + fade-in)
  useEffect(() => {
    let rafId = 0
    const updateStack = () => {
      const isMobile = window.innerWidth <= 640
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[]
      if (!isMobile) {
        cards.forEach((el) => {
          el.style.transform = ''
          el.style.filter = ''
          el.style.opacity = ''
        })
        return
      }

      const gridEl = gridRef.current
      if (!gridEl || cards.length === 0) return

      const vh = window.innerHeight || 800
      const gridRect = gridEl.getBoundingClientRect()
      const totalScrollable = Math.max(gridRect.height - vh, 1)
      const gridProgress = Math.min(Math.max(-gridRect.top / totalScrollable, 0), 1)
      const totalCards = cards.length

      for (let i = 0; i < totalCards; i++) {
        const el = cards[i]
        const rect = el.getBoundingClientRect()

        const enterProgress = Math.min(Math.max((vh - rect.top) / (vh * 0.38), 0), 1)
        const smoothOpacity = 0.25 + enterProgress * 0.75

        const targetScale = 1 - (totalCards - 1 - i) * 0.032
        const rangeStart = i / totalCards
        const localProgress =
          rangeStart >= 1
            ? 0
            : Math.min(Math.max((gridProgress - rangeStart) / (1 - rangeStart), 0), 1)
        const scale = 1 - (1 - targetScale) * localProgress
        const brightness = 1 - localProgress * 0.12

        el.style.opacity = smoothOpacity.toFixed(3)
        el.style.transform = `scale(${scale.toFixed(4)})`
        el.style.filter = `brightness(${brightness.toFixed(3)})`
      }
    }

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateStack)
    }

    updateStack()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [filterGroup])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [sectionRef])

  useEffect(() => {
    if (!activeCard) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDetail()
    }
    document.addEventListener('keydown', onEsc)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onEsc)
    }
  }, [activeCard])

  const openCardWithFlight = (card: ShowcaseCardItem, cardEl: HTMLElement) => {
    const fromRect = cardEl.getBoundingClientRect()
    setActiveCard(card)
    setPhotoLanded(false)
    setDetailRevealed(false)
    setFlight({ imageUrl: card.imageUrl, from: fromRect, to: null, flying: false })

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const targetRect = detailImgRef.current?.getBoundingClientRect()
        if (!targetRect) {
          setPhotoLanded(true)
          setDetailRevealed(true)
          setFlight(null)
          return
        }

        setFlight({ imageUrl: card.imageUrl, from: fromRect, to: targetRect, flying: true })
        window.setTimeout(() => setDetailRevealed(true), 240)
        window.setTimeout(() => {
          setPhotoLanded(true)
          setFlight(null)
        }, 860)
      })
    })
  }

  const closeDetail = () => {
    setActiveCard(null)
    setDetailRevealed(false)
    setFlight(null)
    setPhotoLanded(false)
  }

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const visibleCards = SHOWCASE_CARDS.filter((c) => {
    if (filterGroup === 'ทุกหมวดหมู่') return true
    return c.group === filterGroup
  })

  return (
    <>
      <section ref={sectionRef} className="cine-showcase" aria-labelledby="cine-showcase-title">
        <ScrollReveal y={28} duration={0.75}>
          <div className="cine-showcase-head">
            <div>
              <span className="cine-showcase-kicker">
                PA KRUPAO • {PA_ROUND_META.title} ({PA_ROUND_META.dateRange})
              </span>
              <h2 id="cine-showcase-title">องค์ประกอบ ว.PA &amp; ผลงานเชิงประจักษ์</h2>
            </div>
            <Link to="/aspects" className="cine-see-all">
              ดูมาตรฐานทั้ง 15 ตัวชี้วัด
            </Link>
          </div>
        </ScrollReveal>

        <div ref={gridRef} className="cine-cards-grid">
          {visibleCards.map((card, idx) => {
            const isLiked = Boolean(likedIds[card.id])
            return (
              <div
                key={card.id}
                className="cine-stack-slot"
                style={{ ['--card-idx' as string]: idx }}
              >
                <article
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  role="button"
                  tabIndex={0}
                  className={`cine-card${revealed ? ' is-in' : ''}`}
                  style={{
                    transitionDelay: revealed ? `${(idx % 4) * 110}ms` : '0ms',
                    ['--card-idx' as string]: idx,
                  }}
                  onClick={(e) => openCardWithFlight(card, e.currentTarget)}
                  onKeyDown={(e) => e.key === 'Enter' && openCardWithFlight(card, e.currentTarget)}
                >
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className="cine-card-img"
                  />
                  <div className="cine-card-scrim" aria-hidden="true" />

                  <span className="cine-card-price">
                    <strong>{card.badge}</strong>
                    <small> / {card.badgeSub}</small>
                  </span>

                  <button
                    type="button"
                    className={`cine-heart-btn${isLiked ? ' is-liked' : ''}`}
                    aria-label={isLiked ? 'เลิกถูกใจ' : 'ถูกใจรายการนี้'}
                    onClick={(e) => toggleLike(e, card.id)}
                  >
                    <svg viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.1">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>

                  <div className="cine-card-copy">
                    <h3>{card.title}</h3>
                    <p>{card.subtitle}</p>
                    <div className="cine-card-stars">
                      <span className="stars" aria-hidden="true">★★★★★</span>
                      <span>{card.rating}</span>
                    </div>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </section>

      {flight && (
        <div
          className={`cine-flight-clone${flight.flying ? ' is-flying' : ''}`}
          aria-hidden="true"
          style={
            flight.flying && flight.to
              ? {
                  top: `${flight.to.top}px`,
                  left: `${flight.to.left}px`,
                  width: `${flight.to.width}px`,
                  height: `${flight.to.height}px`,
                  borderRadius: '16px',
                }
              : {
                  top: `${flight.from.top}px`,
                  left: `${flight.from.left}px`,
                  width: `${flight.from.width}px`,
                  height: `${flight.from.height}px`,
                  borderRadius: '14px',
                }
          }
        >
          <img src={flight.imageUrl} alt="" />
        </div>
      )}

      {activeCard && (
        <div className="cine-detail-overlay" role="dialog" aria-modal="true" aria-label={activeCard.title}>
          <div className="cine-detail-top-band" aria-hidden="true" />
          <div className="cine-detail-container">
            <div className="cine-detail-breadcrumb">
              <button type="button" onClick={closeDetail}>
                ‹ กลับหน้าแรก
              </button>
              <span>/</span>
              <span>{activeCard.group}</span>
              <span>/</span>
              <span className="muted">{activeCard.title}</span>
            </div>

            <div className="cine-detail-grid">
              <div className="cine-detail-left">
                <div
                  ref={detailImgRef}
                  className={`cine-detail-hero-photo${photoLanded ? ' is-landed' : ''}`}
                >
                  <img src={activeCard.imageUrl} alt={activeCard.title} />
                </div>

                <div className={`cine-detail-mini-thumbs${detailRevealed ? ' is-in' : ''}`}>
                  <img src="/assets/images/thai-pa/scene-literature.jpg" alt="วรรณคดีไทยและผลงาน ว.PA" />
                  <img src="/assets/images/thai-pa/decor-lotus.jpg" alt="สัญลักษณ์ภาษาไทย" />
                  <img src="/assets/images/thai-pa/decor-scroll.jpg" alt="คลังเอกสาร ว.PA" />
                </div>
              </div>

              <div className={`cine-detail-right${detailRevealed ? ' is-in' : ''}`}>
                <span className="cine-detail-badge">
                  {activeCard.badge} • {activeCard.badgeSub}
                </span>
                <h2>{activeCard.title}</h2>
                <div className="cine-detail-host">
                  <img src="/assets/images/logo-โรงเรียน.png" alt="ตราโรงเรียนคิชฌกูฏวิทยา" />
                  <span>
                    ผู้จัดทำข้อตกลง <strong>{PA_PROFILE.nickname} — {PA_PROFILE.fullName}</strong>
                  </span>
                </div>

                <p className="cine-detail-desc">{activeCard.description}</p>

                <div className="cine-detail-box">
                  <div className="cine-detail-box-title">สาระสำคัญ &amp; หลักฐานเชิงประจักษ์</div>
                  <ul>
                    {activeCard.highlights.map((h) => (
                      <li key={h}>✦ {h}</li>
                    ))}
                  </ul>
                  <div className="cine-detail-actions">
                    <button
                      type="button"
                      className="cine-detail-cta"
                      onClick={() => {
                        const dest = activeCard.ctaLink
                        closeDetail()
                        navigate(dest)
                      }}
                    >
                      {activeCard.ctaLabel}
                    </button>
                    <button type="button" className="cine-detail-close-btn" onClick={closeDetail}>
                      ปิดหน้าต่าง
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
