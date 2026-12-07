import { Link } from 'react-router-dom'

function LoginPage() {
  return (
    <main className="bento-login-page">
      <div className="bento-fixed-backdrop" aria-hidden="true">
        <img
          src="/assets/images/kdc-hero-background.png"
          alt=""
          className="bento-fixed-backdrop-img"
        />
        <div className="bento-fixed-backdrop-veil" />
      </div>

      <section className="bento-login-card" aria-labelledby="login-title">
        <Link className="bento-brand" to="/" aria-label="กลับหน้าแรก PA KRUPAO">
          <span className="bento-brand-ring">
            <img
              src="/assets/images/logo-โรงเรียน.png"
              alt="ตราโรงเรียนคิชฌกูฏวิทยา"
              className="bento-brand-logo"
            />
          </span>
          <span className="bento-brand-text">
            <strong>
              PA <span className="brand-accent">KRUPAO</span>
            </strong>
            <small>ว.PA • โรงเรียนคิชฌกูฏวิทยา</small>
          </span>
        </Link>

        <div className="bento-login-heading">
          <h1 id="login-title">เข้าสู่ระบบ PA KRUPAO</h1>
          <p>
            คณะกรรมการและผู้เยี่ยมชมสามารถเปิดดูเอกสาร ว.PA ทั้งหมดได้ทันทีโดยไม่ต้องเข้าสู่ระบบ
          </p>
        </div>

        <Link className="bento-teacher-portal-btn" to="/admin/login">
          ✨ เข้าสู่ระบบครูผู้จัดทำ (PA Studio &amp; แก้ลิงก์ Drive)
        </Link>

        <Link className="bento-back-home-text" to="/">
          ‹ กลับหน้าแรก
        </Link>
      </section>
    </main>
  )
}

export default LoginPage
