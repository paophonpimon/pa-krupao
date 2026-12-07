import { Navigate, useLocation } from 'react-router-dom'
import { ADMIN_EMAILS, useAuth } from '../../context/AuthContext'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isAdmin, logout } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="auth-loading-screen">
        <div className="auth-spinner" />
        <p>กำลังตรวจสอบสิทธิ์การเข้าใช้งาน...</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  if (!isAdmin) {
    return (
      <main className="standalone-main">
        <div className="not-found-card" style={{ maxWidth: '540px', margin: '60px auto' }}>
          <span className="not-found-code" style={{ color: '#dc2626' }}>
            403
          </span>
          <h1>ไม่มีสิทธิ์เข้าถึงระบบผู้ดูแล</h1>
          <p>
            บัญชีปัจจุบัน <strong>{user.email}</strong> ไม่ได้รับสิทธิ์เข้าใช้งานระบบจัดการนี้
            <br />
            สิทธิ์นี้จำกัดเฉพาะอีเมล: <code>{ADMIN_EMAILS.join(', ')}</code>
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px' }}>
            <button
              type="button"
              className="primary-button"
              onClick={() => logout()}
              style={{ background: '#dc2626' }}
            >
              สลับบัญชี / ออกจากระบบ
            </button>
            <a href="/" className="secondary-button" style={{ color: '#242047' }}>
              กลับหน้าแรก
            </a>
          </div>
        </div>
      </main>
    )
  }

  return <>{children}</>
}
