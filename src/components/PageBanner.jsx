import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import '../pages/about/about-banner.css'

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const shadow = '0 2px 12px rgba(0,0,0,0.35)'

export default function PageBanner({ label, title, highlight, description, image = '/images/banner_image_1.jpg', primaryBtn, secondaryBtn }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 80])
  return (
    <section ref={ref} className="about-banner page-banner" style={{ backgroundImage: 'linear-gradient(90deg, rgba(11,31,58,0.92), rgba(11,31,58,0.80), rgba(11,31,58,0.55))' }}>
      <motion.div
        aria-hidden
        initial={{ scale: 1, opacity: 0.6 }}
        animate={{ scale: 1.06, opacity: 1 }}
        transition={{ duration: 12, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
        style={{
          position: 'absolute', inset: 0, y,
          backgroundImage: `url('${image}')`,
          backgroundSize: 'cover', backgroundPosition: 'center right', backgroundRepeat: 'no-repeat',
        }}
      />
      <motion.div
        className="container about-banner__content"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <motion.p variants={item} className="about-banner__crumb" style={{ textShadow: shadow }}><Link to="/">Home</Link> / <strong>{title}</strong></motion.p>
        <motion.span variants={item} className="about-banner__pill" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', color: '#fff', textShadow: shadow }}><span className="about-banner__dot" /> {label}</motion.span>
        <motion.h1 variants={item} className="about-banner__title" style={{ textShadow: shadow }}>{title} <em>{highlight}</em></motion.h1>
        <motion.p variants={item} className="about-banner__desc" style={{ textShadow: shadow }}>{description}</motion.p>
        <motion.div variants={item} className="about-banner__btns">
          {primaryBtn && <Link to={primaryBtn.to} className="about-banner__btn about-banner__btn--solid">{primaryBtn.label}</Link>}
          {secondaryBtn && <Link to={secondaryBtn.to} className="about-banner__btn about-banner__btn--outline" style={{ background: 'rgba(255,255,255,0.1)' }}>{secondaryBtn.label}</Link>}
        </motion.div>
      </motion.div>
    </section>
  )
}