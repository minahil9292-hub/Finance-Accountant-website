import useReveal from '../hooks/useReveal'

export default function Reveal({ children, delay = 0, direction = 'up' }) {
  const ref = useReveal()
  const dir = direction === 'left' ? 'reveal-left' : direction === 'right' ? 'reveal-right' : direction === 'zoom' ? 'reveal-zoom' : 'reveal-up'
  return (
    <div ref={ref} className={`reveal ${dir}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}