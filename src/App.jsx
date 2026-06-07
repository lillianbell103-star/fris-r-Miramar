import { useState, createContext, useContext } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import BookingCTA from './components/BookingCTA'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

const BookingContext = createContext()

export function useBooking() {
  return useContext(BookingContext)
}

function App() {
  const [bookingOpen, setBookingOpen] = useState(false)

  const openBooking = () => setBookingOpen(true)
  const closeBooking = () => setBookingOpen(false)

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      <div className="min-h-screen bg-luxe-cream text-luxe-black overflow-hidden">
        <Header />
        <main>
          <Hero />
          <Philosophy />
          <Services />
          <Gallery />
          <Team />
          <Testimonials />
          <Location />
          <BookingCTA />
        </main>
        <Footer />
        <BookingModal isOpen={bookingOpen} onClose={closeBooking} />
      </div>
    </BookingContext.Provider>
  )
}

export default App