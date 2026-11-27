import './about-banner.css'

export default function AboutBanner() {
  return (
    <section className="about-banner">
      <div className="container about-banner__content">
        <p className="about-banner__crumb"><a href="/">Home</a> / <strong>About</strong></p>
        <span className="about-banner__pill"><span className="about-banner__dot" /> ABOUT TADBEER</span>
        <h1 className="about-banner__title">Your Trusted Partner in Financial <em>Excellence</em></h1>
        <p className="about-banner__desc">With over 10 years of experience, we help businesses manage their finances with confidence and clarity.</p>
        <div className="about-banner__btns">
          <a href="/contact" className="about-banner__btn about-banner__btn--solid">Book Consultation</a>
          <a href="/services" className="about-banner__btn about-banner__btn--outline">Our Services</a>
        </div>
      </div>
    </section>
  )
}
