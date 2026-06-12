import { useState } from 'react'
import BikeCard from '../components/BikeCard'
import { searchAndFilter } from '../services/bikeService'
import { categories } from '../data/bikes'

/**
 * Bikes.jsx — Full listing page showing all bikes.
 *
 * Features:
 *  - Search by name (live filtering)
 *  - Filter by category (tabs)
 *  - Shows result count
 */
export default function Bikes() {
  const [searchQuery, setSearchQuery]       = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Apply search + filter on every render
  const filteredBikes = searchAndFilter(searchQuery, selectedCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in">

      {/* Page Heading */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">All Bikes</h1>
        <p className="text-gray-500 mt-1">Find the perfect bike for your ride</p>
      </div>

      {/* ── SEARCH BAR ──────────────────────────────────────────────── */}
      <div className="max-w-lg mx-auto mb-6">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            id="bike-search"
            type="text"
            placeholder="Search bikes by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* ── CATEGORY FILTER TABS ────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-${cat.toLowerCase()}`}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Result Count */}
      <p className="text-gray-400 text-sm mb-6">
        Showing <span className="font-semibold text-gray-600">{filteredBikes.length}</span> bike{filteredBikes.length !== 1 ? 's' : ''}
        {selectedCategory !== 'All' && ` in ${selectedCategory}`}
        {searchQuery && ` matching "${searchQuery}"`}
      </p>

      {/* ── BIKE GRID ────────────────────────────────────────────────── */}
      {filteredBikes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🤷</p>
          <p className="text-gray-500 text-lg">No bikes found.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All') }}
            className="mt-4 text-blue-600 underline cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
