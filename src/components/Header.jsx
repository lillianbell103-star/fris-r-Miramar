import { useState, useEffect } from 'react'
import { useBooking } from '../App'

const NAV_LINKS = [
  { label: 'Filosofi', href: '#philosophy' },
  { label: 'Tjänster', href: '#services' },
  { label: 'Galleri', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Kontakt', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openBooking } = useBooking()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleBookingClick = () => {
    setMenuOpen(false)
    openBooking()
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-600 ease-out-expo ${
        scrolled
          ? 'bg-luxe-cream/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.04)]'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between h-20 md:h-22">
        {/* Logo */}
        <a href="#" className="group">
          <span className="font-serif text-heading-4 font-medium tracking-[0.08em] text-luxe-black">
            Frisör<span className="font-light text-luxe-taupe"> Miramar</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-charcoal/70 
                         transition-all duration-400 hover:text-luxe-black link-underline"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={handleBookingClick}
            className="btn-primary text-[0.65rem] px-6 py-3 cursor-pointer"
          >
            Boka Tid
          </button>
        </nav>

        {/* Mobile Burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative w-8 h-8 flex items-center justify-center group"
          aria-label={menuOpen ? 'Stäng meny' : 'Öppna meny'}
        >
          <span className="sr-only">{menuOpen ? 'Stäng meny' : 'Öppna meny'}</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`block w-6 h-px bg-luxe-black transition-all duration-300 ease-out-expo ${
                menuOpen ? 'rotate-45 translate-y-[3px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-luxe-black transition-all duration-300 ease-out-expo ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-luxe-black transition-all duration-300 ease-out-expo ${
                menuOpen ? '-rotate-45 -translate-y-[3px]' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-luxe-cream z-40 transition-all duration-600 ease-out-expo ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '5rem' }}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-heading-2 text-luxe-black/80 hover:text-luxe-black transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={handleBookingClick}
            className="btn-primary mt-6 cursor-pointer"
          >
            Boka Tid
          </button>
        </nav>
      </div>
    </header>
  )
}