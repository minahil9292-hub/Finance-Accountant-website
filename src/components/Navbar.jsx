import { useState, useEffect, useCallback } from 'react'
import { Menu, X, ChevronDown, BookOpen, FileText, Building2, TrendingUp, Rocket, Briefcase } from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

const servicesItems = [
  { title: 'Accounting & Bookkeeping', desc: 'Accurate books and monthly financial reports for your business', icon: BookOpen, to: '/services/accounting' },
  { title: 'Tax Filing & Compliance', desc: 'FBR returns, NTN, sales tax and deadlines handled for you', icon: FileText, to: '/services/tax-filing' },
  { title: 'Company Registration', desc: 'SECP registration, partnerships and sole proprietorships', icon: Building2, to: '/services/company-registration' },
  { title: 'Financial Advisory', desc: 'Budgeting, cash flow planning and growth strategy', icon: TrendingUp, to: '/services/financial-advisory' },
  { title: 'Startup Support', desc: 'From idea to registered business with full financial setup', icon: Rocket, to: '/services/startup-support' },
  { title: 'SME Growth', desc: 'Tailored advisory for small and growing businesses', icon: Briefcase, to: '/services/sme-growth' },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const closeMobileMenu = useCallback(() => {
    setIsMobileOpen(false)
  }, [])

  useEffect(() => {
    closeMobileMenu()
  }, [location.pathname, closeMobileMenu])

  const handleNavClick = (href) => {
    closeMobileMenu()
    if (href.startsWith('/')) { navigate(href); return }
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || location.pathname !== '/'
          ? 'bg-white/70 backdrop-blur-lg shadow-[0_2px_20px_rgba(8,33,61,0.06)] border-b border-grey-border'
          : 'bg-transparent'
      }`}
    >
      <div className={`site-container flex items-center py-2 transition-all duration-300 ${
        isScrolled ? 'h-14 lg:h-16' : 'h-16 lg:h-20'
      }`}>
        {/* Logo - Left: original navy version in both states */}
        <Link to="/" className="flex items-center shrink-0" onClick={closeMobileMenu}>
          <img
            src="/assets/logo.png"
            alt="Tadbeer Business Consultant"
            className="h-14 md:h-16 w-auto object-contain transition-all duration-300"
            loading="eager"
          />
        </Link>

        {/* Desktop Navigation - Centered */}
        <div className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              const isActive = link.to ? (location.pathname === link.to || (link.to === '/services' && location.pathname.startsWith('/services/'))) : (location.hash === link.href || (link.href === '#home' && !location.hash))
              if (link.label === 'Services') {
                return (
                  <div key="services" className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                    <button onClick={() => { closeMobileMenu(); navigate(link.to) }} className="nav-link group relative flex flex-col items-center">
                      <span className={`text-[15px] font-medium transition-colors duration-250 flex items-center gap-1 ${isActive ? 'text-navy' : 'text-[#5B6B7F] hover:text-navy'}`}>
                        Services
                        <motion.span animate={{ rotate: servicesOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-flex">
                        <ChevronDown size={14} />
                      </motion.span>
                      </span>
                      <span className="mt-1.5 h-[2px] w-0 rounded-full bg-lime transition-all duration-250 group-hover:w-full" />
                    </button>
                    <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[520px] rounded-3xl bg-white shadow-[0_20px_50px_rgba(10,35,66,0.12)] border border-grey-border p-6 z-50"
                      >
                        <div className="grid grid-cols-2 gap-4">
                          {servicesItems.map((s) => {
                            const Icon = s.icon
                            return (
                              <Link to={s.to} key={s.title} onClick={() => setServicesOpen(false)} className="flex items-start gap-3 text-left p-2 rounded-xl hover:bg-grey-light transition-colors">
                                <span className="w-10 h-10 rounded-xl border border-grey-border flex items-center justify-center shrink-0">
                                  <Icon size={18} className="text-lime" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-navy group-hover:text-lime">{s.title}</span>
                                  <span className="block text-xs text-[#5B6B7F] mt-0.5">{s.desc}</span>
                                </span>
                              </Link>
                            )
                          })}
                        </div>
                        <div className="mt-4 pt-3 border-t border-grey-border text-center text-xs text-[#5B6B7F]">
                          Also helping startups, SMEs and growing businesses
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  </div>
                )
              }
              if (link.to) {
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className="nav-link group relative flex flex-col items-center"
                  >
                    <span
                      className={`text-[15px] font-medium transition-colors duration-250 ${
                        isActive ? 'text-navy' : 'text-[#5B6B7F] hover:text-navy'
                      }`}
                    >
                      {link.label}
                    </span>
                    <span className="mt-1.5 h-[2px] w-0 rounded-full bg-lime transition-all duration-250 group-hover:w-full" />
                  </NavLink>
                )
              }
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="nav-link group relative flex flex-col items-center"
                >
                  <span
                    className={`text-[15px] font-medium transition-colors duration-250 ${
                      isActive ? 'text-navy' : 'text-[#5B6B7F] hover:text-navy'
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="mt-1.5 h-[2px] w-0 rounded-full bg-lime transition-all duration-250 group-hover:w-full" />
                </button>
              )
            })}
          </div>
        </div>

        {/* CTA Button - Right: lime green with navy text */}
        <div className="hidden lg:flex items-center shrink-0 ml-auto">
          <button onClick={() => { closeMobileMenu(); navigate('/contact') }} className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-2 text-[14px] font-semibold text-navy shadow-[0_4px_14px_rgba(126,211,72,0.30)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(126,211,72,0.40)]">
            Book Consultation
          </button>
        </div>

        {/* Mobile Hamburger: navy in both states */}
        <button
          className="lg:hidden p-2 rounded-lg text-navy hover:bg-grey-light transition-colors ml-auto"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu - always solid white background with navy text */}
      {isMobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-grey-border shadow-lg">
          <div className="site-container py-5 flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = link.to ? location.pathname === link.to || (link.to === '/services' && location.pathname.startsWith('/services/')) : (location.hash === link.href || (link.href === '#home' && !location.hash))
              if (link.to) {
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeMobileMenu}
                    className={`nav-link px-4 py-3 text-sm font-medium rounded-lg transition-colors text-left ${
                      isActive ? 'text-lime bg-lime/10' : 'text-navy hover:bg-grey-light'
                    }`}
                  >
                    {link.label}
                  </NavLink>
                )
              }
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`nav-link px-4 py-3 text-sm font-medium rounded-lg transition-colors text-left ${
                    isActive ? 'text-lime bg-lime/10' : 'text-navy hover:bg-grey-light'
                  }`}
                >
                  {link.label}
                </button>
              )
            })}
            <button onClick={() => { closeMobileMenu(); navigate('/contact') }} className="mt-2 px-4 py-3 text-sm font-semibold text-navy bg-lime rounded-full hover:bg-lime-hover transition-colors">
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}