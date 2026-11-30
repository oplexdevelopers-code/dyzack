import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './pages/Home'
import AppPage from './pages/AppPage'
import VoicePage from './pages/VoicePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import TermsPage from './pages/TermsPage'
import PrivacyPage from './pages/PrivacyPage'
import TrustPage from './pages/TrustPage'
import IntroSequence from './components/IntroSequence'
import { CurrencyProvider } from './components/Currency'

export default function App() {
  // Show the intro on first visit each session.
  // Adding ?film (or ?intro) to the URL forces it to play — handy for demos.
  const [showIntro, setShowIntro] = useState(() => {
    const force = new URLSearchParams(window.location.search)
    if (force.has('film') || force.has('intro')) return true
    return !sessionStorage.getItem('dyzack-intro-seen')
  })

  const handleDone = () => {
    sessionStorage.setItem('dyzack-intro-seen', '1')
    setShowIntro(false)
  }

  return (
    <CurrencyProvider>
      <AnimatePresence>
        {showIntro && <IntroSequence onDone={handleDone} />}
      </AnimatePresence>

      {/* site content — mounted behind the intro, fades in as the intro lifts */}
      <motion.div
        initial={false}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.32, 0, 0.67, 0] }}
        style={{ pointerEvents: showIntro ? 'none' : 'auto' }}
        aria-hidden={showIntro}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/one" element={<Navigate to="/apps/safe" replace />} />
          <Route path="/voice" element={<VoicePage />} />
          <Route path="/apps/:appId" element={<AppPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/security" element={<TrustPage />} />
          <Route path="/trust" element={<Navigate to="/security" replace />} />
          {/* legacy Dx-branded app URLs — keep every old link and bookmark alive */}
          <Route path="/apps/dxlink" element={<Navigate to="/apps/flow" replace />} />
          <Route path="/apps/dxtime" element={<Navigate to="/apps/pulse" replace />} />
          <Route path="/apps/dxhr" element={<Navigate to="/apps/people" replace />} />
          <Route path="/apps/dxdocsuite" element={<Navigate to="/apps/trust" replace />} />
          <Route path="/apps/dxprop" element={<Navigate to="/apps/space" replace />} />
          <Route path="/apps/dxkey" element={<Navigate to="/apps/safe" replace />} />
          <Route path="/apps/dxfinance" element={<Navigate to="/apps/clarity" replace />} />
          <Route path="/apps/dxvoice" element={<Navigate to="/apps/hello" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </CurrencyProvider>
  )
}
