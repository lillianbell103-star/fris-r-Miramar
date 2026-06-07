import { useBooking } from '../App'

export default function BookingCTA() {
  const { openBooking } = useBooking()

  return (
    <section id="book" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-luxe-sand/20 to-luxe-cream" />

      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-luxe-sand/20 to-transparent pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Overline */}
          <div className="mb-8">
            <span className="overline-text">Boka din tid</span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-heading-2 md:text-heading-1 font-light leading-tight text-balance mb-8">
            Din stund av{' '}
            <span className="italic text-luxe-taupe font-normal">tyst lyx</span>{' '}
            väntar
          </h2>

          <p className="body-text mx-auto mb-12 max-w-lg">
            Ta steget och boka din tid hos oss. Vi ser fram emot att välkomna dig 
            till en upplevelse utöver det vanliga — där varje detalj är omsorgsfullt 
            utvald för din skull.
          </p>

          {/* Booking button */}
          <button
            onClick={openBooking}
            className="btn-primary text-sm px-12 py-5 inline-block cursor-pointer"
          >
            Boka tid online
          </button>

          {/* Secondary info */}
          <p className="mt-6 font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/60">
            Eller ring oss på <a href="tel:+46812345678" className="text-luxe-taupe hover:text-luxe-black transition-colors">+46 8 123 456 78</a>
          </p>
        </div>
      </div>
    </section>
  )
}