import { lazy, Suspense, useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import './styles/bento.css'
import './styles/cinematic.css'
import './styles/liquid-glass.css'
import './styles/pa-sections.css'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { CustomCursor } from './components/cinematic/CustomCursor'
import { ScrollReveal } from './components/cinematic/ScrollReveal'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import { AuthProvider } from './context/AuthContext'
import HomePage from './pages/HomePage'
import { useGlobalThaiNumerals } from './utils/thaiNumerals'

const AspectsPage = lazy(() => import('./pages/ClassroomsPage'))
const AspectDetailPage = lazy(() => import('./pages/ClassroomDetailPage'))
const ChallengePage = lazy(() => import('./pages/LessonsPage'))
const InnovationsPage = lazy(() => import('./pages/MediaPage'))
const DocumentsPage = lazy(() => import('./pages/DownloadsPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const DynamicPageView = lazy(() => import('./pages/DynamicPageView'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'))
const VisualEditorPage = lazy(() => import('./pages/admin/VisualEditorPage'))

function PageFallback() {
  return (
    <div className="sub-bento-page" aria-busy="true">
      <div className="bento-card sub-empty-card">
        <strong>กำลังโหลดหน้าเว็บ PA KRUPAO...</strong>
      </div>
    </div>
  )
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(location.hash)?.scrollIntoView({ block: 'start' })
      })
      return
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname, location.search, location.hash])

  return null
}

function SiteLayout() {
  const location = useLocation()
  useGlobalThaiNumerals(false)

  return (
    <div className="site-shell">
      <ScrollToTop />
      <SiteHeader />
      <div key={location.pathname} className="page-transition-stage">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </div>
      <ScrollReveal y={26} duration={0.72}>
        <SiteFooter />
      </ScrollReveal>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <CustomCursor />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            {/* Primary PA Routes */}
            <Route path="aspects" element={<AspectsPage />} />
            <Route path="aspects/:id" element={<AspectDetailPage />} />
            <Route path="challenge" element={<ChallengePage />} />
            <Route path="innovations" element={<InnovationsPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="about" element={<AboutPage />} />
            {/* Legacy route aliases for backward compatibility */}
            <Route path="classrooms" element={<AspectsPage />} />
            <Route path="classrooms/:id" element={<AspectDetailPage />} />
            <Route path="lessons" element={<ChallengePage />} />
            <Route path="media" element={<InnovationsPage />} />
            <Route path="downloads" element={<DocumentsPage />} />
            <Route path="p/:slug" element={<DynamicPageView />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/editor"
            element={
              <ProtectedRoute>
                <VisualEditorPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </AuthProvider>
  )
}

export default App
