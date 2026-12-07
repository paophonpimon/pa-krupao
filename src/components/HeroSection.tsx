import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-content">
          <h1 id="hero-title">
            <span>KDC</span> <strong>KRUPAO</strong>
          </h1>
          <p className="hero-subtitle">Digital Classroom</p>
          <p className="hero-description">
            แหล่งรวมสื่อการเรียนรู้ บทเรียน และกิจกรรมสนุก ๆ
            <br />
            เพื่อการเรียนรู้ที่ทันสมัย เข้าใจง่าย และเข้าถึงได้ทุกที่ทุกเวลา
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/classrooms">
              เข้าสู่ห้องเรียน <span aria-hidden="true">›</span>
            </Link>
            <Link className="secondary-button" to="/media">
              สื่อและกิจกรรม <span className="button-grid" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
