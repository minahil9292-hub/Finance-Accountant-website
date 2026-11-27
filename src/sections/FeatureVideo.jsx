import { Play } from 'lucide-react'

export default function FeatureVideo() {
  return (
    <section className="section bg-white">
      <div className="section-container">
        <div className="section-heading">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            Lorem Ipsum Dolor Sit An
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div className="text-center lg:text-left">
            <h3 className="text-xl font-heading font-semibold text-navy mb-4">
              Lorem Ipsum Dolor
            </h3>
            <p className="text-grey-text mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-3">
              <button className="play-btn">
                <Play size={22} fill="#fff" />
              </button>
              <span className="text-navy font-medium text-sm">Roboto Con</span>
            </div>
          </div>

          {/* Right column: video placeholder */}
          <div>
            <div
              className="relative w-full rounded-card overflow-hidden aspect-video flex items-center justify-center"
              style={{ background: '#cfcfcf' }}
            >
              <button className="play-btn w-[80px] h-[80px]">
                <Play size={32} fill="#fff" />
              </button>
            </div>
            <div className="dot-row mt-6">
              <span className="active"></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}