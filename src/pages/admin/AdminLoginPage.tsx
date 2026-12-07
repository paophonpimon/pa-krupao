import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ADMIN_EMAILS, useAuth } from '../../context/AuthContext'

export default function AdminLoginPage() {
  const { user, isAdmin, signInWithGoogle, logout, authError } = useAuth()
  const [isSigningIn, setIsSigningIn] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/admin/editor'

  const handleGoogleSignIn = async () => {
    try {
      setIsSigningIn(true)
      await signInWithGoogle()
      navigate(from, { replace: true })
    } catch (err) {
      console.error(err)
    } finally {
      setIsSigningIn(false)
    }
  }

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

      <section className="bento-login-card" aria-labelledby="admin-login-title">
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
            <small>ว.PA • Teacher Studio</small>
          </span>
        </Link>

        <div className="bento-login-heading">
          <h1 id="admin-login-title">เข้าสู่ระบบผู้จัดทำข้อตกลง</h1>
          <p>เข้าใช้งาน PA Studio เพื่อแนบลิงก์ PDF / Google Drive และแก้ไขหน้าเว็บ</p>
        </div>

        {user ? (
          <div className="logged-in-box">
            <div className="logged-in-profile">
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Avatar'}
                  className="logged-in-avatar"
                />
              )}
              <div>
                <strong>{user.displayName || 'ผู้ดูแลระบบ'}</strong>
                <p>{user.email}</p>
              </div>
            </div>

            {isAdmin ? (
              <div className="admin-verified-badge">
                <span>✓ บัญชีนี้ได้รับสิทธิ์จัดการ PA KRUPAO</span>
                <button
                  type="button"
                  className="bento-btn-purple login-submit-btn"
                  onClick={() => navigate(from, { replace: true })}
                >
                  เปิด PA Studio Editor ›
                </button>
              </div>
            ) : (
              <div className="admin-unverified-alert">
                <span>⚠️ บัญชีนี้ยังไม่ได้รับสิทธิ์ผู้ดูแล (จำกัดเฉพาะ {ADMIN_EMAILS[0]})</span>
              </div>
            )}

            <button type="button" className="btn-logout" onClick={() => logout()}>
              ออกจากระบบ / สลับบัญชี
            </button>
          </div>
        ) : (
          <div className="auth-form-body">
            <button
              type="button"
              className="google-sign-in-btn"
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
            >
              <svg className="google-icon" viewBox="0 0 24 24" width="20" height="20">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{isSigningIn ? 'กำลังเชื่อมต่อ Google...' : 'เข้าสู่ระบบด้วยบัญชี Google'}</span>
            </button>

            {authError && (
              <p className="bento-login-status" role="alert">
                {authError}
              </p>
            )}

            <div className="admin-login-hint">
              <span>🔒 จำกัดสิทธิ์เฉพาะครูเภา ({ADMIN_EMAILS[0]})</span>
            </div>
          </div>
        )}

        <Link className="bento-back-home-text" to="/">
          ‹ กลับสู่หน้าหลัก
        </Link>
      </section>
    </main>
  )
}
