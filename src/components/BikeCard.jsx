import { Link } from 'react-router-dom'

/**
 * BikeCard.jsx — Displays a single bike in a card layout.
 *
 * Used on the Home page (featured bikes) and the Bikes listing page.
 *
 * Props:
 *  - bike: { id, name, brand, category, price, image, available, rating, engine, power }
 */
export default function BikeCard({ bike }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group animate-slide-up">

      {/* Bike Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={bike.image}
          alt={bike.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          style={{ objectPosition: 'center' }}
        />
        {/* Availability Badge */}
        <span className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm ${
          bike.available
            ? 'bg-green-100/90 text-green-700'
            : 'bg-red-100/90 text-red-600'
        }`}>
          {bike.available ? '✓ Available' : '✗ Booked'}
        </span>
        {/* Brand Badge */}
        <span className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full bg-blue-700/80 text-white backdrop-blur-sm">
          {bike.brand}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5">
        {/* Category tag */}
        <span className="text-xs text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-full">
          {bike.category}
        </span>

        {/* Bike Name */}
        <h3 className="mt-2 text-gray-800 font-bold text-lg leading-tight">
          {bike.name}
        </h3>

        {/* Key Specs Row */}
        <div className="flex gap-3 mt-2 text-xs text-gray-500 flex-wrap">
          <span>🔧 {bike.engine}</span>
          <span>⚡ {bike.power}</span>
          <span>🏎️ {bike.topSpeed}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-gray-600 text-sm font-medium">{bike.rating}</span>
        </div>

        {/* Price + View Button */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-blue-700 font-bold text-xl">₹{bike.price.toLocaleString('en-IN')}</span>
            <span className="text-gray-400 text-sm"> / day</span>
          </div>
          <Link
            to={`/bikes/${bike.id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
