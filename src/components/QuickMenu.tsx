import { Link } from 'react-router-dom'
import { quickMenuItems } from '../data/navigation'

function QuickMenu() {
  return (
    <section className="quick-menu-wrap" id="quick-menu" aria-label="เมนูลัด">
      <div className="quick-menu">
        {quickMenuItems.map((item) => (
          <Link className="quick-menu-item" to={item.to} key={item.title}>
            <span className={`quick-icon ${item.accent}`} aria-hidden="true">
              {item.symbol}
            </span>
            <span className="quick-copy">
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default QuickMenu
