export default function YoursRow({ imageOnLeft, index }) {
  const imageBlock = (
    <div
      className="w-full h-[260px] sm:h-[320px] lg:h-[360px] grey-block"
      style={{
        background: '#cfcfcf',
        borderRadius: imageOnLeft ? '0 60px 0 0' : '60px 0 0 0',
      }}
    />
  )

  const textBlock = (
    <div className="flex flex-col justify-center text-center lg:text-left px-6 lg:px-10">
      <h3
        className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4"
        style={{ lineHeight: 1.2 }}
      >
        Yours
      </h3>
      <p className="text-grey-text mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed">
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.
      </p>
      <div>
        <button className="btn btn-primary">Yours More</button>
      </div>
    </div>
  )

  return (
    <div className="py-16 lg:py-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {imageOnLeft ? (
            <>
              <div className="order-1 lg:order-1">{imageBlock}</div>
              <div className="order-2 lg:order-2">{textBlock}</div>
            </>
          ) : (
            <>
              <div className="order-1 lg:order-2">{textBlock}</div>
              <div className="order-2 lg:order-1">{imageBlock}</div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}