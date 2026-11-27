export default function useCardSpotlight() {
  if (typeof document === 'undefined') return
  const handler = (e) => {
    const el = e.target.closest('.spot')
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', (e.clientX - r.left) + 'px')
    el.style.setProperty('--py', (e.clientY - r.top) + 'px')
  }
  document.addEventListener('mousemove', handler)
  return () => document.removeEventListener('mousemove', handler)
}