import { Routes, Route, Navigate } from 'react-router'
import { lazy, Suspense } from 'react'
import Home from './pages/Home'

// Home ships in the main bundle; every other page loads on first visit.
const AppPage = lazy(() => import('./pages/AppPage'))
const VoicePage = lazy(() => import('./pages/VoicePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const TrustPage = lazy(() => import('./pages/TrustPage'))
const ProductLegalPage = lazy(() => import('./pages/ProductLegalPage'))
import { CurrencyProvider } from './components/Currency'
import Seo from './components/Seo'

export default function App() {
  return (
    <CurrencyProvider>
      <Seo />
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/one" element={<Navigate to="/apps/dxkey" replace />} />
        <Route path="/voice" element={<VoicePage />} />
        <Route path="/apps/:appId" element={<AppPage />} />
        <Route path="/apps/:appId/:doc" element={<ProductLegalPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/security" element={<TrustPage />} />
        <Route path="/trust" element={<Navigate to="/security" replace />} />
        {/* legacy app URLs — keep every old link and bookmark alive */}
        <Route path="/apps/flow" element={<Navigate to="/apps/dxlink" replace />} />
        <Route path="/apps/pulse" element={<Navigate to="/apps/dxtime" replace />} />
        <Route path="/apps/people" element={<Navigate to="/apps/dxhr" replace />} />
        <Route path="/apps/trust" element={<Navigate to="/apps/dxdocs" replace />} />
        <Route path="/apps/dxdocsuite" element={<Navigate to="/apps/dxdocs" replace />} />
        <Route path="/apps/space" element={<Navigate to="/apps/dxprop" replace />} />
        <Route path="/apps/safe" element={<Navigate to="/apps/dxkey" replace />} />
        <Route path="/apps/clarity" element={<Navigate to="/apps/dxfinance" replace />} />
        <Route path="/apps/hello" element={<Navigate to="/apps/dxvoice" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </CurrencyProvider>
  )
}
