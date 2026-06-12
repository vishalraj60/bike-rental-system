import { createContext, useContext, useState, useEffect } from 'react'

// Create the Booking context
const BookingContext = createContext(null)

/**
 * BookingProvider — manages all bookings for the app.
 *
 * Bookings are stored in localStorage under 'bikerent_bookings'.
 * Each booking object looks like:
 * {
 *   id        : unique booking id (timestamp)
 *   bikeId    : the bike's id
 *   bikeName  : the bike's name
 *   bikeImage : bike image URL
 *   userId    : id of the user who booked
 *   userName  : name of the user
 *   startDate : 'YYYY-MM-DD'
 *   endDate   : 'YYYY-MM-DD'
 *   totalDays : number of days
 *   totalPrice: total cost
 *   status    : 'active' | 'cancelled'
 * }
 */
export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bikerent_bookings')
    return saved ? JSON.parse(saved) : []
  })

  // Sync bookings to localStorage on every change
  useEffect(() => {
    localStorage.setItem('bikerent_bookings', JSON.stringify(bookings))
  }, [bookings])

  /**
   * addBooking — creates a new booking and saves it.
   */
  const addBooking = (bookingData) => {
    const newBooking = {
      id: Date.now(),
      ...bookingData,
      status: 'active',
    }
    setBookings((prev) => [...prev, newBooking])
    return newBooking
  }

  /**
   * cancelBooking — sets a booking's status to 'cancelled'.
   * Does not delete so history is preserved.
   */
  const cancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      )
    )
  }

  /**
   * getBookingsForBike — returns all active bookings for a specific bike.
   * Used by the availability system.
   */
  const getBookingsForBike = (bikeId) => {
    return bookings.filter(
      (b) => b.bikeId === bikeId && b.status === 'active'
    )
  }

  /**
   * getUserBookings — returns all bookings for a specific user.
   */
  const getUserBookings = (userId) => {
    return bookings.filter((b) => b.userId === userId)
  }

  return (
    <BookingContext.Provider
      value={{ bookings, addBooking, cancelBooking, getBookingsForBike, getUserBookings }}
    >
      {children}
    </BookingContext.Provider>
  )
}

/**
 * useBooking — custom hook to consume BookingContext.
 * Usage: const { bookings, addBooking, cancelBooking } = useBooking()
 */
export function useBooking() {
  return useContext(BookingContext)
}
