import CursorGlow from './components/CursorGlow'
import AmbientBackground from './components/AmbientBackground'
import useCardSpotlight from './hooks/useCardSpotlight'
import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Link, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Testimonials from './sections/Testimonials'
import FAQ from './sections/FAQ'
import CTA from './sections/CTA'
import PackagesPricing from './sections/PackagesPricing'
import ScrollProgress from './components/ScrollProgress'
import Footer from './sections/Footer'
import BackToTop from './components/BackToTop'
import AboutPage from './pages/AboutPage'
import ServicePage from './pages/ServicePage'
import ServicesPage from './pages/ServicesPage'
import PricingPage from './pages/PricingPage'
import FAQPage from './pages/FAQ'
import ContactPage from './pages/Contact'
function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])
  return null
}

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <section className="py-12 text-center">
        <p className="text-[#5B6B7F] max-w-2xl mx-auto">With over 10+ years of experience, we help businesses navigate financial management with clarity and confidence.</p>
        <Link to="/about" className="inline-block mt-4 px-6 py-3 rounded-full bg-lime text-navy font-semibold">Learn More</Link>
      </section>
      <PackagesPricing />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/packages" element={<Navigate to="/pricing" replace />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  useEffect(() => { const c = useCardSpotlight(); return () => c && c() }, [])
  return (
    <Router>
      <ScrollToTop />
      <ScrollProgress />
      <AmbientBackground />
      <CursorGlow />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
      <BackToTop />
    </Router>
  )
}

export default App