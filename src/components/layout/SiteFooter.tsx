import { Link } from 'react-router-dom'
import { footerNavigationItems } from '../../data/navigation'
import { PA_PROFILE, PA_ROUND_META } from '../../data/paData'

function SiteFooter() {
  return (
    <div className="bento-footer-wrap">
      <footer className="bento-footer">
        <div className="bento-footer-top">
          <div className="bento-footer-brand">
            <div className="bento-footer-brand-row">
              <img
                src="/assets/images/logo-โรงเรียน.png"
                alt="ตราโรงเรียนคิชฌกูฏวิทยา"
              />
              <div>
                <strong>PA KRUPAO</strong>
                <span>ข้อตกลงในการพัฒนางาน (ว.PA) • {PA_PROFILE.school}</span>
              </div>
            </div>
            <p>
              {PA_PROFILE.fullName} ({PA_PROFILE.nickname}) • กลุ่มสาระการเรียนรู้{PA_PROFILE.learningArea}
              <br />
              {PA_PROFILE.school} {PA_PROFILE.district} • {PA_PROFILE.affiliation}
            </p>
          </div>

          <nav className="bento-footer-links" aria-label="เมนูลัดส่วนท้าย">
            {footerNavigationItems.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="bento-footer-bottom">
          <span>
            © 2569 PA KRUPAO • {PA_ROUND_META.title} ({PA_ROUND_META.dateRange})
          </span>
          <Link className="bento-footer-studio-link" to="/admin/editor">
            PA Studio Editor ✏️
          </Link>
        </div>
      </footer>
    </div>
  )
}

export default SiteFooter
