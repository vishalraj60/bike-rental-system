import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getBikeById } from '../services/bikeService'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import { calculateTotalPrice } from '../services/bookingService'
import { isDateRangeAvailable, getTodayString, formatDate } from '../utils/availabilityUtils'

/**
 * Booking.jsx — Booking page where users select dates and confirm booking.
 *
 * Steps:
 *  1. Choose start & end date
 *  2. See calculated total
 *  3. Confirm booking
 *  4. Success message with link to My Bookings
 */
export default function Booking() {
  const { id }      = useParams()
  const { user }    = useAuth()
  const { addBooking, getBookingsForBike } = useBooking()
  const navigate    = useNavigate()

  const bike = getBikeById(id)
  const today = getTodayString()

  const [startDate, setStartDate] = useState('')
  const [endDate,   setEndDate]   = useState('')
  const [error,     setError]     = useState('')
  const [booked,    setBooked]    = useState(false)
  const [newBooking, setNewBooking] = useState(null)

  // Redirect to login if not authenticated
  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-4xl mb-4">🔒</p>
        <p className="text-gray-600 mb-3">Please login to make a booking.</p>
        <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700">
          Go to Login
        </Link>
      </div>
    )
  }

  if (!bike) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Bike not found.</p>
        <Link to="/bikes" className="text-blue-600 underline mt-2 inline-block">Browse bikes</Link>
      </div>
    )
  }

  // Calculate days and total price
  const { days, total } = calculateTotalPrice(bike.price, startDate, endDate)

  const handleConfirm = () => {
    setError('')

    if (!startDate || !endDate) {
      setError('Please select both start and end dates.')
      return
    }
    if (startDate >= endDate) {
      setError('End date must be after start date.')
      return
    }

    // Check availability against existing bookings
    const existingBookings = getBookingsForBike(bike.id)
    const available = isDateRangeAvailable(existingBookings, startDate, endDate)
    if (!available) {
      setError('These dates conflict with an existing booking. Please choose different dates.')
      return
    }

    // Create the booking
    const bookingData = {
      bikeId:     bike.id,
      bikeName:   bike.name,
      bikeImage:  bike.image,
      userId:     user.id,
      userName:   user.name,
      startDate,
      endDate,
      totalDays:  days,
      totalPrice: total,
    }
    const created = addBooking(bookingData)
    setNewBooking(created)
    setBooked(true)
  }

  // ── SUCCESS STATE ────────────────────────────────────────────────────
  if (booked && newBooking) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-green-700 mb-2">Booking Confirmed!</h2>
        <p className="text-gray-500 mb-6">Your bike is reserved. Enjoy the ride!</p>

        <div className="bg-blue-50 rounded-xl p-5 text-left space-y-2 text-sm text-gray-600 mb-6">
          <p>🚲 <strong>{newBooking.bikeName}</strong></p>
          <p>📅 {formatDate(newBooking.startDate)} → {formatDate(newBooking.endDate)}</p>
          <p>⏱️ {newBooking.totalDays} day{newBooking.totalDays !== 1 ? 's' : ''}</p>
          <p>💰 Total: <strong className="text-blue-700">₹{newBooking.totalPrice.toLocaleString('en-IN')}</strong></p>
        </div>

        <Link
          to="/my-bookings"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          View My Bookings
        </Link>
      </div>
    )
  }

  // ── BOOKING FORM ─────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto px-4 py-10 animate-fade-in">
      <Link to={`/bikes/${bike.id}`} className="text-blue-600 text-sm hover:underline mb-6 inline-block">
        ← Back to bike details
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 mb-2">Book Your Bike</h1>
      <p className="text-gray-500 mb-8">Select your rental dates below.</p>

      {/* Bike Summary Card */}
      <div className="flex gap-4 items-center bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-8">
        <img src={bike.image} alt={bike.name} className="w-24 h-20 object-cover rounded-lg flex-shrink-0" />
        <div>
          <h3 className="font-bold text-gray-800">{bike.name}</h3>
          <p className="text-gray-500 text-sm">{bike.category}</p>
          <p className="text-blue-700 font-bold">₹{bike.price.toLocaleString('en-IN')} / day</p>
        </div>
      </div>

      {/* Date Pickers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="start-date" className="block text-sm font-semibold text-gray-700 mb-1">
            📅 Start Date
          </label>
          <input
            id="start-date"
            type="date"
            min={today}
            value={startDate}
            onChange={(e) => { setStartDate(e.target.value); setError('') }}
            className="w-full border border-gray-200 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label htmlFor="end-date" className="block text-sm font-semibold text-gray-700 mb-1">
            📅 End Date
          </label>
          <input
            id="end-date"
            type="date"
            min={startDate || today}
            value={endDate}
            onChange={(e) => { setEndDate(e.target.value); setError('') }}
            className="w-full border border-gray-200 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      {/* Price Summary */}
      {days > 0 && (
        <div className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>₹{bike.price.toLocaleString('en-IN')} × {days} day{days !== 1 ? 's' : ''}</span>
            <span className="font-semibold">₹{total.toLocaleString('en-IN')}</span>
          </div>
          <hr className="border-blue-100 my-2" />
          <div className="flex justify-between font-bold text-gray-800">
            <span>Total</span>
            <span className="text-blue-700 text-xl">₹{total.toLocaleString('en-IN')}</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm mb-4">
          ⚠️ {error}
        </div>
      )}

      {/* Confirm Button */}
      <button
        id="confirm-booking-btn"
        onClick={handleConfirm}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-md cursor-pointer"
      >
        Confirm Booking
      </button>
    </div>
  )
}
