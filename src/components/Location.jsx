import { useState, useEffect } from 'react'
import { getOpeningHours } from '../api'

export default function Location() {
  const [hours, setHours] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getOpeningHours()
      .then((data) => {
        // API uses 0=Monday..6=Sunday — sort by day_of_week
        setHours(data.sort((a, b) => a.day_of_week - b.day_of_week))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="contact" className="section-padding bg-luxe-black text-luxe-cream">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-16 md:gap-20 lg:gap-30">
          {/* Left — Info */}
          <div>
            <div className="mb-12">
              <span className="font-sans font-medium text-overline uppercase tracking-[0.15em] text-luxe-taupe/70">
                Kontakt
              </span>
            </div>

            <h2 className="font-serif text-heading-2 md:text-heading-1 font-light leading-tight text-balance mb-12">
              Välkommen till{' '}
              <span className="italic text-luxe-taupe">Södermalm</span>
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div>
                <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/60 mb-2">
                  Besök oss
                </p>
                <p className="font-serif text-heading-4 text-luxe-cream/90 font-light">
                  Götgatan 45
                </p>
                <p className="font-serif text-heading-4 text-luxe-cream/90 font-light">
                  118 26 Stockholm
                </p>
              </div>

              {/* Hours */}
              <div>
                <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/60 mb-2">
                  Öppettider
                </p>
                {loading ? (
                  <div className="w-6 h-6 border border-luxe-taupe/30 border-t-luxe-cream rounded-full animate-spin" />
                ) : (
                  <div className="space-y-1">
                    {hours.map((day) => (
                      <div key={day.day_of_week} className="flex justify-between max-w-xs">
                        <span className="font-sans text-body-sm text-luxe-cream/70">
                          {day.day_name}
                        </span>
                        <span className="font-sans text-body-sm text-luxe-cream/80">
                          {day.is_closed ? 'Stängt' : `${day.open_time}–${day.close_time}`}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Contact info */}
              <div>
                <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/60 mb-2">
                  Kontakt
                </p>
                <a
                  href="tel:+46812345678"
                  className="block font-serif text-heading-4 text-luxe-cream/90 font-light transition-colors hover:text-luxe-taupe"
                >
                  +46 8 123 456 78
                </a>
                <a
                  href="mailto:hej@frisormiramar.se"
                  className="block font-serif text-heading-4 text-luxe-cream/90 font-light transition-colors hover:text-luxe-taupe"
                >
                  hej@frisormiramar.se
                </a>
              </div>
            </div>
          </div>

          {/* Right — Map / Visual placeholder */}
          <div className="relative">
            <div className="sticky top-28">
              <div className="aspect-[4/3] bg-luxe-charcoal/60 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Grid lines */}
                    <div className="absolute inset-0 opacity-10">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div
                          key={`h${i}`}
                          className="absolute left-0 right-0 h-px bg-luxe-cream"
                          style={{ top: `${(i + 1) * 12.5}%` }}
                        />
                      ))}
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div
                          key={`v${i}`}
                          className="absolute top-0 bottom-0 w-px bg-luxe-cream"
                          style={{ left: `${(i + 1) * 12.5}%` }}
                        />
                      ))}
                    </div>

                    {/* Center marker */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-4 h-4 bg-luxe-taupe/60 rounded-full" />
                      <div className="w-8 h-8 bg-luxe-taupe/20 rounded-full absolute -top-2 -left-2 animate-pulse" />
                    </div>

                    {/* Location label */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
                      <p className="font-serif text-heading-4 text-luxe-cream/80 font-light">
                        Götgatan 45
                      </p>
                      <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/60 mt-1">
                        Södermalm, Stockholm
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}