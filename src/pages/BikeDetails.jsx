import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getBikeById } from '../services/bikeService'
import BikeAvailability from '../components/bike/BikeAvailability'
import ReviewForm from '../components/review/ReviewForm'
import ReviewList from '../components/review/ReviewList'
import { useAuth } from '../context/AuthContext'

/**
 * BikeDetails.jsx — Detailed view for a single bike.
 *
 * Shows:
 *  - Full-size bike image
 *  - Full specification table
 *  - Description, price, category
 *  - Availability widget
 *  - Book Now button (requires login)
 *  - Reviews section
 */
export default function BikeDetails() {
  const { id }   = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  // refreshKey increments after a review submits to reload the list
  const [reviewRefreshKey, setReviewRefreshKey] = useState(0)

  const bike = getBikeById(id)

  // 404 state
  if (!bike) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🏍️</p>
        <h2 className="text-2xl font-bold text-gray-600">Bike not found</h2>
        <Link to="/bikes" className="mt-4 inline-block text-blue-600 underline">
          ← Back to all bikes
        </Link>
      </div>
    )
  }

  const handleBookNow = () => {
    if (!user) {
      navigate('/login')
      return
    }
    navigate(`/booking/${bike.id}`)
  }

  // Spec table rows
  const specs = [
    { label: 'Brand',        value: bike.brand },
    { label: 'Category',     value: bike.category },
    { label: 'Engine',       value: bike.engine },
    { label: 'Power',        value: bike.power },
    { label: 'Torque',       value: bike.torque },
    { label: 'Transmission', value: bike.transmission },
    { label: 'Fuel Type',    value: bike.fuelType },
    { label: 'Mileage',      value: bike.mileage },
    { label: 'Top Speed',    value: bike.topSpeed },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 animate-fade-in">

      {/* Back Link */}
      <Link to="/bikes" className="text-blue-600 text-sm hover:underline mb-6 inline-block">
        ← Back to all bikes
      </Link>

      {/* ── TOP SECTION — Image + Info ──────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">

        {/* Bike Image */}
        <div className="rounded-2xl overflow-hidden shadow-lg" style={{ height: '420px' }}>
          <img
            src={bike.image}
            alt={bike.name}
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        </div>

        {/* Bike Info */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Brand + Category badges */}
            <div className="flex gap-2 flex-wrap mb-3">
              <span className="bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                {bike.brand}
              </span>
              <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                {bike.category}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-2">{bike.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-4">
              <span className="text-yellow-400 text-lg">★</span>
              <span className="text-gray-700 font-semibold">{bike.rating}</span>
              <span className="text-gray-400 text-sm">/ 5</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-5">{bike.description}</p>

            {/* Spec Table */}
            <div className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden mb-5">
              <table className="w-full text-sm">
                <tbody>
                  {specs.map((spec, i) => (
                    <tr key={spec.label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="py-2 px-4 font-semibold text-gray-500 w-2/5">{spec.label}</td>
                      <td className="py-2 px-4 text-gray-800 font-medium">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Availability Component */}
            <BikeAvailability bikeId={bike.id} available={bike.available} />
          </div>

          {/* Price + Book */}
          <div className="mt-6 flex items-center gap-4 flex-wrap">
            <div>
              <span className="text-blue-700 font-extrabold text-4xl">
                ₹{bike.price.toLocaleString('en-IN')}
              </span>
              <span className="text-gray-400 text-base"> / day</span>
            </div>
            <button
              id="book-now-btn"
              onClick={handleBookNow}
              disabled={!bike.available}
              className={`flex-1 max-w-xs py-3 px-6 rounded-xl font-bold text-base transition-all cursor-pointer ${
                bike.available
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {bike.available ? '📅 Book Now' : 'Not Available'}
            </button>
          </div>

          {!user && bike.available && (
            <p className="text-sm text-gray-400 mt-2">
              <Link to="/login" className="text-blue-600 underline">Login</Link> to book this bike.
            </p>
          )}
        </div>
      </div>

      {/* ── REVIEWS SECTION ─────────────────────────────────────────── */}
      <div className="border-t border-gray-100 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <ReviewForm
            bikeId={bike.id}
            onSubmit={() => setReviewRefreshKey((k) => k + 1)}
          />
          <ReviewList bikeId={bike.id} refreshKey={reviewRefreshKey} />
        </div>
      </div>
    </div>
  )
}
