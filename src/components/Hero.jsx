import { useBooking } from '../App'

export default function Hero() {
  const { openBooking } = useBooking()

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background — subtle editorial gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-luxe-sand/30 via-luxe-cream to-luxe-cream" />

      {/* Decorative large text (editorial accent) */}
      <div className="absolute top-1/3 right-0 -translate-y-1/2 pointer-events-none select-none">
        <span className="block text-[clamp(8rem,25vw,20rem)] font-serif font-bold text-luxe-sand/20 leading-none text-right pr-4">
          FM
        </span>
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="max-w-4xl">
          {/* Overline */}
          <div className="mb-8 md:mb-12">
            <span className="overline-text">Södermalm · Stockholm</span>
          </div>

          {/* Main Heading */}
          <h1 className="heading-serif text-balance mb-8">
            <span className="block">Hårvård i</span>
            <span className="block text-luxe-taupe italic font-normal">tyst lyx</span>
          </h1>

          {/* Description */}
          <p className="body-text mb-12 md:mb-16 max-w-xl">
            En exklusiv salong i hjärtat av Södermalm där varje besök är en omsorgsfull 
            ritual. Vi skapar hår som speglar din äkta personlighet — med precision, 
            passion och tid för dig.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button onClick={openBooking} className="btn-primary cursor-pointer">
              Boka tid
            </button>
            <a href="#philosophy" className="btn-outline">
              Upptäck mer
            </a>
          </div>

          {/* Editorial detail */}
          <div className="mt-20 md:mt-28 flex items-center gap-6">
            <div className="w-12 h-px bg-luxe-taupe/30" />
            <span className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/60">
              Klippning · Färg · Barbering
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}