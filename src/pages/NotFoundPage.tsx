import { Link } from 'react-router-dom'
import PageContainer from '../components/layout/PageContainer'

function NotFoundPage() {
  return (
    <main className="standalone-main">
      <PageContainer>
        <div className="not-found-card">
          <span className="not-found-code">404</span>
          <h1>ไม่พบหน้าที่ต้องการ</h1>
          <p>หน้าที่คุณกำลังค้นหาอาจถูกย้าย หรือ URL ไม่ถูกต้อง</p>
          <Link className="primary-button" to="/">กลับหน้าแรก</Link>
        </div>
      </PageContainer>
    </main>
  )
}

export default NotFoundPage
