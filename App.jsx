import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AppLayout } from './components/Layout'
import { useApp } from './context/AppContext'

const Landing = lazy(() => import('./pages/Landing'))
const Auth = lazy(() => import('./pages/Auth'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const InternshipFinder = lazy(() => import('./pages/Internships').then((module) => ({ default: module.InternshipFinder })))
const InternshipDetail = lazy(() => import('./pages/Internships').then((module) => ({ default: module.InternshipDetail })))
const Tracker = lazy(() => import('./pages/Tracker'))
const Resume = lazy(() => import('./pages/Resume'))
const Assistant = lazy(() => import('./pages/Assistant'))
const Skills = lazy(() => import('./pages/Skills'))
const Settings = lazy(() => import('./pages/Settings'))

function PageMotion({ children }) {
  return <motion.div initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: .22 }}>{children}</motion.div>
}

export default function App() {
  const { dark } = useApp()
  const location = useLocation()
  return <div className={dark ? 'theme-dark' : 'theme-light'}><Suspense fallback={<div className="route-loading"><span className="loading-orbit" />Opening your workspace…</div>}>
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageMotion><Landing /></PageMotion>} />
        <Route path="/login" element={<PageMotion><Auth /></PageMotion>} />
        <Route path="/signup" element={<PageMotion><Auth mode="signup" /></PageMotion>} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<PageMotion><Dashboard /></PageMotion>} />
          <Route path="internships" element={<PageMotion><InternshipFinder /></PageMotion>} />
          <Route path="internships/:id" element={<PageMotion><InternshipDetail /></PageMotion>} />
          <Route path="tracker" element={<PageMotion><Tracker /></PageMotion>} />
          <Route path="resume" element={<PageMotion><Resume /></PageMotion>} />
          <Route path="assistant" element={<PageMotion><Assistant /></PageMotion>} />
          <Route path="skills" element={<PageMotion><Skills /></PageMotion>} />
          <Route path="settings" element={<PageMotion><Settings /></PageMotion>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  </Suspense></div>
}
