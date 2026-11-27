export default function AmbientBackground() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none', overflow: 'hidden' }}>
      <div className="blob b1" /><div className="blob b2" /><div className="blob b3" /><div className="blob b4" />
    </div>
  )
}