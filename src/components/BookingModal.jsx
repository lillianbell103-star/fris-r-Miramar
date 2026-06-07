import { useState, useEffect, useCallback } from 'react'
import { getServices, getAvailableTimes, createBooking } from '../api'

const DAYS_SV = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag']
const MONTHS_SV = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']

function formatDate(date) {
  const d = new Date(date)
  return `${d.getDate()} ${MONTHS_SV[d.getMonth()]} ${d.getFullYear()}`
}

function formatDateISO(date) {
  return date.toISOString().split('T')[0]
}

function getMinDate() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return formatDateISO(d)
}

const STEP_SERVICE = 0
const STEP_DATE = 1
const STEP_TIME = 2
const STEP_DETAILS = 3
const STEP_CONFIRM = 4

export default function BookingModal({ isOpen, onClose }) {
  const [step, setStep] = useState(STEP_SERVICE)
  const [services, setServices] = useState([])
  const [servicesLoading, setServicesLoading] = useState(true)

  // Booking data
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState(getMinDate())
  const [selectedTime, setSelectedTime] = useState(null)
  const [availableTimes, setAvailableTimes] = useState([])
  const [timesLoading, setTimesLoading] = useState(false)

  // Customer details
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [notes, setNotes] = useState('')

  // UI state
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [bookingResult, setBookingResult] = useState(null)

  // Load services on open
  useEffect(() => {
    if (isOpen) {
      setServicesLoading(true)
      getServices()
        .then(setServices)
        .catch(() => setError('Kunde inte ladda tjänster'))
        .finally(() => setServicesLoading(false))
    }
  }, [isOpen])

  // Load available times when service or date changes
  useEffect(() => {
    if (!selectedService || !selectedDate) return
    setTimesLoading(true)
    setSelectedTime(null)
    getAvailableTimes(selectedDate, selectedService)
      .then(setAvailableTimes)
      .catch(() => setAvailableTimes([]))
      .finally(() => setTimesLoading(false))
  }, [selectedService, selectedDate])

  const reset = useCallback(() => {
    setStep(STEP_SERVICE)
    setSelectedService(null)
    setSelectedDate(getMinDate())
    setSelectedTime(null)
    setCustomerName('')
    setCustomerEmail('')
    setCustomerPhone('')
    setNotes('')
    setError(null)
    setBookingResult(null)
    setSubmitting(false)
  }, [])

  const handleClose = useCallback(() => {
    reset()
    onClose()
  }, [reset, onClose])

  const handleSubmit = async () => {
    setSubmitting(true)
    setError(null)
    try {
      const result = await createBooking({
        service_id: selectedService,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        booking_date: selectedDate,
        booking_time: selectedTime,
        notes,
      })
      setBookingResult(result)
      setStep(STEP_CONFIRM)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const selectedServiceObj = services.find((s) => s.id === selectedService)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-luxe-black/40 backdrop-blur-sm z-50 transition-opacity duration-500"
        onClick={handleClose}
      />

      {/* Modal Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-luxe-cream z-50 shadow-2xl overflow-y-auto
                      transition-all duration-600 ease-out-expo animate-slide-in">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center group z-10"
          aria-label="Stäng"
        >
          <span className="block w-6 h-px bg-luxe-black/50 rotate-45 absolute group-hover:bg-luxe-black transition-colors" />
          <span className="block w-6 h-px bg-luxe-black/50 -rotate-45 absolute group-hover:bg-luxe-black transition-colors" />
        </button>

        <div className="p-10 md:p-14">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-10">
            {[STEP_SERVICE, STEP_DATE, STEP_TIME, STEP_DETAILS].map((s) => (
              <div
                key={s}
                className={`h-px flex-1 transition-colors duration-500 ${
                  s <= step ? 'bg-luxe-black/40' : 'bg-luxe-sand/60'
                }`}
              />
            ))}
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-sm">
              <p className="font-sans text-body-sm text-red-700">{error}</p>
            </div>
          )}

          {/* STEP 0: Choose Service */}
          {step === STEP_SERVICE && (
            <div>
              <span className="overline-text mb-2 block">Steg 1 av 4</span>
              <h3 className="font-serif text-heading-2 text-luxe-black font-light mb-8">
                Välj tjänst
              </h3>

              {servicesLoading ? (
                <div className="flex justify-center py-16">
                  <div className="w-6 h-6 border border-luxe-taupe/30 border-t-luxe-black rounded-full animate-spin" />
                </div>
              ) : (
                <div className="space-y-3">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => { setSelectedService(service.id); setStep(STEP_DATE) }}
                      className={`w-full text-left p-5 border transition-all duration-400 group ${
                        selectedService === service.id
                          ? 'border-luxe-black bg-luxe-black/5'
                          : 'border-luxe-sand/60 hover:border-luxe-black/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-serif text-heading-4 text-luxe-black block">
                            {service.title}
                          </span>
                          <span className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 mt-1 block">
                            {service.duration_min} min
                          </span>
                        </div>
                        <span className="font-serif text-heading-4 text-luxe-taupe">
                          {service.price}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 1: Choose Date */}
          {step === STEP_DATE && (
            <div>
              <span className="overline-text mb-2 block">Steg 2 av 4</span>
              <h3 className="font-serif text-heading-2 text-luxe-black font-light mb-3">
                Välj datum
              </h3>
              {selectedServiceObj && (
                <p className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 mb-8">
                  {selectedServiceObj.title} · {selectedServiceObj.duration_min} min
                </p>
              )}

              <div className="mb-8">
                <input
                  type="date"
                  value={selectedDate}
                  min={getMinDate()}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full p-4 border border-luxe-sand/60 bg-transparent font-serif text-heading-4 text-luxe-black
                             focus:outline-none focus:border-luxe-black transition-colors"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(STEP_SERVICE)}
                  className="btn-outline flex-1"
                >
                  Tillbaka
                </button>
                <button
                  onClick={() => setStep(STEP_TIME)}
                  disabled={!selectedDate}
                  className="btn-primary flex-1"
                >
                  Nästa
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Choose Time */}
          {step === STEP_TIME && (
            <div>
              <span className="overline-text mb-2 block">Steg 3 av 4</span>
              <h3 className="font-serif text-heading-2 text-luxe-black font-light mb-3">
                Välj tid
              </h3>
              {selectedServiceObj && (
                <p className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 mb-2">
                  {selectedServiceObj.title} · {formatDate(selectedDate)}
                </p>
              )}

              <div className="mb-8">
                {timesLoading ? (
                  <div className="flex justify-center py-16">
                    <div className="w-6 h-6 border border-luxe-taupe/30 border-t-luxe-black rounded-full animate-spin" />
                  </div>
                ) : availableTimes.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="font-serif text-heading-4 text-luxe-charcoal/50 font-light">
                      Inga lediga tider detta datum
                    </p>
                    <p className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/60 mt-2">
                      Försök med ett annat datum
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 text-center font-sans text-body-sm transition-all duration-300 border ${
                          selectedTime === time
                            ? 'border-luxe-black bg-luxe-black text-luxe-cream'
                            : 'border-luxe-sand/60 text-luxe-charcoal/80 hover:border-luxe-black/40'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(STEP_DATE)}
                  className="btn-outline flex-1"
                >
                  Tillbaka
                </button>
                <button
                  onClick={() => setStep(STEP_DETAILS)}
                  disabled={!selectedTime}
                  className={`btn-primary flex-1 ${!selectedTime ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  Nästa
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Customer Details */}
          {step === STEP_DETAILS && (
            <div>
              <span className="overline-text mb-2 block">Steg 4 av 4</span>
              <h3 className="font-serif text-heading-2 text-luxe-black font-light mb-3">
                Dina uppgifter
              </h3>
              {selectedServiceObj && selectedTime && (
                <p className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 mb-8">
                  {selectedServiceObj.title} · {formatDate(selectedDate)} kl {selectedTime}
                </p>
              )}

              <div className="space-y-4 mb-8">
                <div>
                  <label className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 block mb-2">
                    Namn *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ditt fullständiga namn"
                    className="w-full p-4 border border-luxe-sand/60 bg-transparent font-serif text-body text-luxe-black
                               focus:outline-none focus:border-luxe-black transition-colors placeholder:text-luxe-taupe/30"
                  />
                </div>
                <div>
                  <label className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 block mb-2">
                    E-post *
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="din@epost.se"
                    className="w-full p-4 border border-luxe-sand/60 bg-transparent font-serif text-body text-luxe-black
                               focus:outline-none focus:border-luxe-black transition-colors placeholder:text-luxe-taupe/30"
                  />
                </div>
                <div>
                  <label className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 block mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="070 XXX XX XX"
                    className="w-full p-4 border border-luxe-sand/60 bg-transparent font-serif text-body text-luxe-black
                               focus:outline-none focus:border-luxe-black transition-colors placeholder:text-luxe-taupe/30"
                  />
                </div>
                <div>
                  <label className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 block mb-2">
                    Meddelande (valfritt)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Eventuella önskemål..."
                    rows={3}
                    className="w-full p-4 border border-luxe-sand/60 bg-transparent font-serif text-body text-luxe-black
                               focus:outline-none focus:border-luxe-black transition-colors resize-none placeholder:text-luxe-taupe/30"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(STEP_TIME)}
                  className="btn-outline flex-1"
                >
                  Tillbaka
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !customerName || !customerEmail || !customerPhone}
                  className={`btn-primary flex-1 ${submitting || !customerName || !customerEmail || !customerPhone ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border border-luxe-cream/30 border-t-luxe-cream rounded-full animate-spin" />
                      Bokar...
                    </span>
                  ) : (
                    'Bekräfta bokning'
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Confirmation */}
          {step === STEP_CONFIRM && (
            <div className="text-center py-8">
              {/* Success decorative mark */}
              <div className="w-16 h-16 rounded-full bg-luxe-black/5 flex items-center justify-center mx-auto mb-8">
                <span className="text-3xl font-serif text-luxe-taupe">✓</span>
              </div>

              <span className="overline-text mb-2 block">Bokning bekräftad</span>
              <h3 className="font-serif text-heading-2 text-luxe-black font-light mb-4">
                Tack, {customerName.split(' ')[0]}!
              </h3>
              <p className="body-text text-luxe-charcoal/70 mb-8 max-w-sm mx-auto">
                Din bokning är mottagen. Vi ser fram emot att välkomna dig till Frisör Miramar.
              </p>

              {selectedServiceObj && selectedTime && (
                <div className="bg-luxe-sand/20 p-6 mb-8 text-left space-y-2">
                  <div className="flex justify-between">
                    <span className="font-sans text-tiny uppercase tracking-[0.1em] text-luxe-taupe/70">Tjänst</span>
                    <span className="font-serif text-body text-luxe-black">{selectedServiceObj.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-sans text-tiny uppercase tracking-[0.1em] text-luxe-taupe/70">Datum</span>
                    <span className="font-serif text-body text-luxe-black">{formatDate(selectedDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-sans text-tiny uppercase tracking-[0.1em] text-luxe-taupe/70">Tid</span>
                    <span className="font-serif text-body text-luxe-black">kl {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-sans text-tiny uppercase tracking-[0.1em] text-luxe-taupe/70">Pris</span>
                    <span className="font-serif text-body text-luxe-taupe">{selectedServiceObj.price}</span>
                  </div>
                </div>
              )}

              <button onClick={handleClose} className="btn-primary w-full">
                Stäng
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slideIn 0.5s cubic-bezier(0.19, 1, 0.22, 1);
        }
      `}</style>
    </>
  )
}