/**
 * API client for Frisör Miramar.
 * 
 * In development, uses Vite proxy (/api → localhost:3001).
 * In production, set VITE_API_URL to your backend URL (e.g., https://frisor-miramar-api.onrender.com).
 */
const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function fetchJson(url, options = {}) {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error || 'An error occurred')
  return data.data
}

export async function getServices() {
  return fetchJson('/services')
}

export async function getOpeningHours() {
  return fetchJson('/opening-hours')
}

export async function getAvailableTimes(date, serviceId) {
  return fetchJson(`/bookings/available-times?date=${date}&service_id=${serviceId}`)
}

export async function createBooking({ service_id, customer_name, customer_email, customer_phone, booking_date, booking_time, notes }) {
  return fetchJson('/bookings', {
    method: 'POST',
    body: JSON.stringify({ service_id, customer_name, customer_email, customer_phone, booking_date, booking_time, notes }),
  })
}