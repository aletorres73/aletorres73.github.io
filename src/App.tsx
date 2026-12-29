import { useEffect, useRef } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { LanguageProvider } from './context/LanguageContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'
import { ContactPage } from './pages/ContactPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import {
  pageVariants,
  resolveTransitionKind,
  type TransitionKind,
} from './lib/motion'

const LEGACY_HASH_ROUTES: Record<string, string> = {
  '#sobre-mi': '/sobre-mi',
  '#proyectos': '/proyectos',
  '#servicios': '/servicios',
  '#contacto': '/contacto',
}

function AnimatedRoutes() {
  const location = useLocation()
  const navigate = useNavigate()
  const prevPathRef = useRef(location.pathname)
  const kindRef = useRef<TransitionKind>('fade')

  if (prevPathRef.current !== location.pathname) {
    kindRef.current = resolveTransitionKind(prevPathRef.current, location.pathname)
    prevPathRef.current = location.pathname
  }

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const target = LEGACY_HASH_ROUTES[location.hash]
      if (target) {
        navigate(target, { replace: true })
      }
    }
  }, [location.pathname, location.hash, navigate])

  const kind = kindRef.current

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      custom={kind}
      onExitComplete={() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      }}
    >
      <motion.div
        key={location.pathname}
        custom={kind}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="will-change-transform"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre-mi" element={<AboutPage />} />
          <Route path="/proyectos" element={<ProjectsPage />} />
          <Route path="/servicios" element={<ServicesPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/proyecto/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  )
}

export default App
