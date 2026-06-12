/**
 * bookingService.js — Low-level localStorage helpers for bookings.
 *
 * Note: The main booking logic lives in BookingContext.
 * These helpers are kept here for any direct usage outside the context.
 */

const STORAGE_KEY = 'bikerent_bookings'

/** Read all bookings from localStorage */
export const getBookings = () => {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

/** Save the full bookings array to localStorage */
export const saveBookings = (bookings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

/** Add a single booking (merges with existing list) */
export const saveBooking = (booking) => {
  const existing = getBookings()
  existing.push(booking)
  saveBookings(existing)
}

/** Remove a booking by id */
export const deleteBooking = (id) => {
  const updated = getBookings().filter((b) => b.id !== id)
  saveBookings(updated)
}

/**
 * calculateTotalPrice — computes the total rental cost.
 * @param {number} pricePerDay  - price per day
 * @param {string} startDate    - 'YYYY-MM-DD'
 * @param {string} endDate      - 'YYYY-MM-DD'
 * @returns {{ days: number, total: number }}
 */
export const calculateTotalPrice = (pricePerDay, startDate, endDate) => {
  if (!startDate || !endDate) return { days: 0, total: 0 }
  const start = new Date(startDate)
  const end   = new Date(endDate)
  const ms    = end - start
  const days  = Math.max(Math.ceil(ms / (1000 * 60 * 60 * 24)), 0)
  return { days, total: days * pricePerDay }
}
