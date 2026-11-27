import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function TiltCard({ children, className = '', max = 8 }) {
  const [enabled, setEnabled] = useState(false)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 20 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !reduce)
  }, [])

  return (
    <motion.div
      className={className}
      style={enabled ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}
      onMouseMove={enabled ? (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width)
        py.set((e.clientY - r.top) / r.height)
      } : undefined}
      onMouseLeave={enabled ? () => { px.set(0.5); py.set(0.5) } : undefined}
    >
      {children}
    </motion.div>
  )
}