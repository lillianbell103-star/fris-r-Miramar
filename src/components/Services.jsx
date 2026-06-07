import { useState, useEffect } from 'react'
import { getServices } from '../api'

export default function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getServices()
      .then(setServices)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section id="services" className="section-padding bg-luxe-black">
        <div className="section-container">
          <div className="mb-12 md:mb-16">
            <span className="font-sans font-medium text-overline uppercase tracking-[0.15em] text-luxe-taupe/70">
              Våra Tjänster
            </span>
          </div>
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border border-luxe-taupe/30 border-t-luxe-cream rounded-full animate-spin" />
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="services" className="section-padding bg-luxe-black">
        <div className="section-container">
          <p className="text-luxe-cream/50">Kunde inte ladda tjänster.</p>
        </div>
      </section>
    )
  }

  return (
    <section id="services" className="section-padding bg-luxe-black">
      <div className="section-container">
        {/* Section Label */}
        <div className="mb-12 md:mb-16">
          <span className="font-sans font-medium text-overline uppercase tracking-[0.15em] text-luxe-taupe/70">
            Våra Tjänster
          </span>
        </div>

        {/* Heading */}
        <div className="mb-16 md:mb-20 max-w-3xl">
          <h2 className="font-serif text-heading-2 md:text-heading-1 font-light leading-tight text-luxe-cream text-balance">
            Hantverk som{' '}
            <span className="italic text-luxe-taupe">syns</span> — 
            och känns
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-px bg-luxe-charcoal/40">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-luxe-black p-10 md:p-14 lg:p-16 
                         transition-all duration-600 ease-out-expo
                         hover:bg-luxe-charcoal/60"
            >
              {/* Decorative icon */}
              <div className="mb-8 text-luxe-taupe/30 font-serif text-4xl md:text-5xl select-none">
                {service.icon}
              </div>

              <h3 className="font-serif text-heading-3 md:text-heading-2 text-luxe-cream font-light mb-2">
                {service.title}
              </h3>
              <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/70 mb-6">
                {service.subtitle}
              </p>
              <p className="body-text text-luxe-cream/70 max-w-md">
                {service.description}
              </p>

              {/* Price & Duration */}
              <div className="mt-8 pt-8 border-t border-luxe-charcoal/60 flex items-center justify-between">
                <span className="font-serif text-heading-4 text-luxe-taupe">
                  {service.price}
                </span>
                <span className="font-sans text-tiny uppercase tracking-[0.1em] text-luxe-cream/40">
                  {service.duration_min} min
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}