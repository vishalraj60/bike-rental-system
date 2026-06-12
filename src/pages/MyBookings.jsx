import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBooking } from '../context/BookingContext'
import BookingCard from '../components/BookingCard'

/**
 * MyBookings.jsx — Shows all bookings for the currently logged-in user.
 *
 * Protected: redirects to login if the user is not authenticated.
 *
 * Features:
 *  - Lists active and cancelled bookings separately
 *  - Cancel booking action
 *  - Empty state with CTA
 */
export default function MyBookings() {
  const { user }                        = useAuth()
  const { getUserBookings, cancelBooking } = useBooking()

  // Protect the route
  if (!user) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <p className="text-4xl mb-4">🔒</p>
        <p className="text-gray-600 mb-4 text-lg">Please login to view your bookings.</p>
        <Link
          to="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          Go to Login
        </Link>
      </div>
    )
  }

  const allBookings = getUserBookings(user.id)

  // Split bookings into active and cancelled
  const activeBookings    = allBookings.filter((b) => b.status === 'active')
  const cancelledBookings = allBookings.filter((b) => b.status === 'cancelled')

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-fade-in">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Bookings</h1>
        <p className="text-gray-500 mt-1">Welcome back, {user.name}! Here are your rentals.</p>
      </div>

      {/* Empty State */}
      {allBookings.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
          <p className="text-5xl mb-4">📭</p>
          <p className="text-gray-500 text-lg mb-4">You haven't made any bookings yet.</p>
          <Link
            to="/bikes"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Browse Bikes
          </Link>
        </div>
      )}

      {/* Active Bookings */}
      {activeBookings.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
            Active Bookings ({activeBookings.length})
          </h2>
          <div className="space-y-4">
            {activeBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={cancelBooking}
              />
            ))}
          </div>
        </section>
      )}

      {/* Cancelled Bookings */}
      {cancelledBookings.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-400 mb-4 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 inline-block" />
            Cancelled Bookings ({cancelledBookings.length})
          </h2>
          <div className="space-y-4">
            {cancelledBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={cancelBooking}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
