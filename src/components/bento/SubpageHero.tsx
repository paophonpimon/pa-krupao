import { Link } from 'react-router-dom'
import { TypewriterText } from './TypewriterText'

type SubpageHeroProps = {
  eyebrow: string
  title: string
  description: string
  bgImage: string
  stats?: Array<{ value: string | number; label: string }>
  action?: { label: string; to: string }
}

export function SubpageHero({
  eyebrow,
  title,
  description,
  bgImage,
  stats,
  action,
}: SubpageHeroProps) {
  return (
    <section className="sub-bento-hero anim-rise anim-d1">
      <img src={bgImage} alt="" aria-hidden="true" className="sub-bento-hero-bg" />
      <div className="sub-bento-hero-scrim" aria-hidden="true" />
      <div className="sub-bento-hero-inner">
        <div className="sub-bento-hero-copy">
          <span className="sub-bento-eyebrow anim-rise anim-d1">{eyebrow}</span>
          <h1 className="sub-bento-type-heading" aria-label={title}>
            <TypewriterText
              phrases={[title]}
              loop={false}
              typingSpeed={52}
              className="sub-hero-typewriter"
            />
          </h1>
          <p className="anim-rise anim-d2">{description}</p>
          {action && (
            <div className="sub-bento-hero-action anim-rise anim-d3">
              <Link className="bento-btn-gold" to={action.to}>
                {action.label}
              </Link>
            </div>
          )}
        </div>

        {stats && stats.length > 0 && (
          <div className="sub-bento-hero-stats anim-rise anim-d3">
            {stats.map((item) => (
              <div key={item.label} className="sub-stat-pill">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
