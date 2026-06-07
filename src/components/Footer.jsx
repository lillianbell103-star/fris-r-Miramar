const FOOTER_LINKS = [
  {
    title: 'Tjänster',
    links: [
      { label: 'Klippning', href: '#services' },
      { label: 'Färg', href: '#services' },
      { label: 'Barbering', href: '#services' },
      { label: 'Behandling', href: '#services' },
    ],
  },
  {
    title: 'Information',
    links: [
      { label: 'Vår filosofi', href: '#philosophy' },
      { label: 'Team', href: '#team' },
      { label: 'Galleri', href: '#gallery' },
      { label: 'Kontakt', href: '#contact' },
    ],
  },
  {
    title: 'Socialt',
    links: [
      { label: 'Instagram', href: '#' },
      { label: 'Pinterest', href: '#' },
      { label: 'Facebook', href: '#' },
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-luxe-black text-luxe-cream/80">
      {/* Main Footer */}
      <div className="section-container py-16 md:py-20">
        <div className="grid md:grid-cols-4 gap-12 md:gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="inline-block mb-6">
              <span className="font-serif text-heading-4 font-medium tracking-[0.08em] text-luxe-cream">
                Frisör<span className="font-light text-luxe-taupe"> Miramar</span>
              </span>
            </a>
            <p className="body-text text-luxe-cream/50 max-w-xs">
              Hårvård i tyst lyx sedan 2010. Götgatan 45, Södermalm, Stockholm.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((column) => (
            <div key={column.title}>
              <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/60 mb-6">
                {column.title}
              </p>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-serif text-body text-luxe-cream/60 transition-colors duration-300 
                                hover:text-luxe-cream"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-luxe-charcoal/60">
        <div className="section-container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-tiny uppercase tracking-[0.1em] text-luxe-taupe/40">
            &copy; {year} Frisör Miramar. Alla rättigheter förbehållna.
          </p>
          <p className="font-sans text-tiny uppercase tracking-[0.1em] text-luxe-taupe/30">
            Webbdesign med omsorg
          </p>
        </div>
      </div>
    </footer>
  )
}