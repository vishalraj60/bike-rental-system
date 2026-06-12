import { useBooking } from '../../context/BookingContext'
import { getBookedDateRanges, formatDate } from '../../utils/availabilityUtils'

/**
 * BikeAvailability.jsx — Shows the availability status of a bike.
 *
 * Displays:
 *  - "Available" / "Currently Booked" badge
 *  - List of all booked date ranges for this bike
 *
 * Props:
 *  - bikeId    : the bike's id
 *  - available : the bike's base availability flag (from data)
 */
export default function BikeAvailability({ bikeId, available }) {
  const { getBookingsForBike } = useBooking()

  // Get active bookings for this bike
  const bookings = getBookingsForBike(bikeId)
  const bookedRanges = getBookedDateRanges(bookings)

  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
      <h3 className="text-gray-700 font-semibold mb-3 text-sm">Availability</h3>

      {/* Base Availability Status */}
      <div className="flex items-center gap-2 mb-3">
        <span className={`w-2.5 h-2.5 rounded-full ${available ? 'bg-green-500' : 'bg-red-400'}`} />
        <span className={`font-semibold text-sm ${available ? 'text-green-700' : 'text-red-600'}`}>
          {available ? 'Available for Rent' : 'Not Available'}
        </span>
      </div>

      {/* Booked Dates List */}
      {bookedRanges.length > 0 ? (
        <div>
          <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">
            Booked Periods
          </p>
          <ul className="space-y-1.5">
            {bookedRanges.map((range, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 bg-red-50 border border-red-100 rounded-lg px-3 py-1.5">
                <span className="text-red-400">✗</span>
                <span>{formatDate(range.start.toISOString().split('T')[0])}</span>
                <span className="text-gray-400">→</span>
                <span>{formatDate(range.end.toISOString().split('T')[0])}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm text-gray-500">No bookings yet. All dates are open!</p>
      )}
    </div>
  )
}
