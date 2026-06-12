import { formatDate } from '../utils/availabilityUtils'

/**
 * BookingCard.jsx — Displays a single booking in the My Bookings page.
 *
 * Props:
 *  - booking      : booking object
 *  - onCancel(id) : callback to cancel this booking
 */
export default function BookingCard({ booking, onCancel }) {
  const isCancelled = booking.status === 'cancelled'

  return (
    <div className={`bg-white rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row animate-slide-up ${
      isCancelled ? 'opacity-60' : ''
    }`}>

      {/* Bike Image */}
      <div className="md:w-48 h-40 md:h-auto flex-shrink-0">
        <img
          src={booking.bikeImage}
          alt={booking.bikeName}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Booking Info */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="text-gray-800 font-bold text-lg">{booking.bikeName}</h3>
            {/* Status Badge */}
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              isCancelled
                ? 'bg-gray-100 text-gray-500'
                : 'bg-green-100 text-green-700'
            }`}>
              {isCancelled ? 'Cancelled' : 'Active'}
            </span>
          </div>

          {/* Booking Details */}
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-gray-600">
            <p>📅 <span className="font-medium">Start:</span> {formatDate(booking.startDate)}</p>
            <p>📅 <span className="font-medium">End:</span>   {formatDate(booking.endDate)}</p>
            <p>⏱️ <span className="font-medium">Days:</span>  {booking.totalDays}</p>
            <p>💰 <span className="font-medium">Total:</span> <span className="text-blue-700 font-bold">₹{booking.totalPrice.toLocaleString('en-IN')}</span></p>
          </div>
        </div>

        {/* Cancel Button — only shown for active bookings */}
        {!isCancelled && (
          <button
            onClick={() => onCancel(booking.id)}
            className="mt-4 self-start bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition-colors cursor-pointer"
          >
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  )
}
