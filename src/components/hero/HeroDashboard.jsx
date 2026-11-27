export default function HeroDashboard() {
  return (
    <div className="hero-visual-wrap">
      <div className="hero-dashboard">
        {/* Header */}
        <div className="hero-dashboard__header">
          <span className="hero-dashboard__title">Business Overview</span>
          <span className="hero-dashboard__pill">This Year</span>
        </div>

        {/* Bar chart (inline SVG) */}
        <svg
          className="hero-dashboard__chart"
          viewBox="0 0 480 160"
          preserveAspectRatio="none"
          role="img"
          aria-label="Business revenue bar chart"
        >
          {/* Gridlines */}
          <line x1="0" y1="40" x2="480" y2="40" stroke="rgba(10,35,66,0.06)" />
          <line x1="0" y1="80" x2="480" y2="80" stroke="rgba(10,35,66,0.06)" />
          <line x1="0" y1="120" x2="480" y2="120" stroke="rgba(10,35,66,0.06)" />

          {/* Bars — navy, last one lime green */}
          <rect x="20"  y="90"  width="44" height="70" rx="4" fill="#0A2342" className="bar" style={{ animationDelay: '0.5s' }} />
          <rect x="80"  y="70"  width="44" height="90" rx="4" fill="#0A2342" className="bar" style={{ animationDelay: '0.58s' }} />
          <rect x="140" y="100" width="44" height="60" rx="4" fill="#0A2342" className="bar" style={{ animationDelay: '0.66s' }} />
          <rect x="200" y="60"  width="44" height="100" rx="4" fill="#0A2342" className="bar" style={{ animationDelay: '0.74s' }} />
          <rect x="260" y="80"  width="44" height="80" rx="4" fill="#0A2342" className="bar" style={{ animationDelay: '0.82s' }} />
          <rect x="320" y="50"  width="44" height="110" rx="4" fill="#0A2342" className="bar" style={{ animationDelay: '0.9s' }} />
          <rect x="380" y="40"  width="44" height="120" rx="4" fill="#7ED348" className="bar" style={{ animationDelay: '0.98s' }} />
        </svg>

        {/* Mini stats */}
        <div className="hero-dashboard__stats">
          <div className="hero-dashboard__stat">
            <div className="hero-dashboard__stat-label">Revenue</div>
            <div className="hero-dashboard__stat-value">Rs 4.2M</div>
          </div>
          <div className="hero-dashboard__stat">
            <div className="hero-dashboard__stat-label">Tax Saved</div>
            <div className="hero-dashboard__stat-value">Rs 620K</div>
          </div>
          <div className="hero-dashboard__stat">
            <div className="hero-dashboard__stat-label">Compliance</div>
            <div className="hero-dashboard__stat-value">100%</div>
          </div>
        </div>
      </div>

      {/* Floating card 1 — top right */}
      <div className="hero-float hero-float--top-right">
        <div className="hero-float__check">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke="#5DB82E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div className="hero-float__text">Tax Filing Completed</div>
          <div className="hero-float__sub">All returns filed</div>
        </div>
      </div>

      {/* Floating card 2 — bottom left */}
      <div className="hero-float hero-float--bottom-left">
        <div>
          <div className="hero-float__text">Monthly Growth</div>
          <div className="hero-float__growth">+24%</div>
        </div>
        <svg width="48" height="28" viewBox="0 0 48 28" preserveAspectRatio="none">
          <polyline
            points="0,20 12,16 24,18 36,10 48,6"
            fill="none"
            stroke="#7ED348"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}