import { useState, useEffect } from 'react'
import RatingStars from './RatingStars'

/**
 * ReviewList.jsx — Displays all reviews for a bike with average rating.
 *
 * Reads reviews from localStorage.
 * Refreshes when `refreshKey` prop changes (triggered after form submit).
 *
 * Props:
 *  - bikeId     : filter reviews by this bike
 *  - refreshKey : increment this to force a re-read of localStorage
 */
export default function ReviewList({ bikeId, refreshKey }) {
  const [reviews, setReviews] = useState([])

  // Load reviews from localStorage whenever bikeId or refreshKey changes
  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('bikerent_reviews') || '[]')
    const filtered = all.filter((r) => r.bikeId === bikeId)
    // Sort newest first
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
    setReviews(filtered)
  }, [bikeId, refreshKey])

  // Compute average rating
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null

  return (
    <div>
      {/* Header with average */}
      <div className="flex items-center gap-3 mb-4">
        <h4 className="font-bold text-gray-800 text-lg">Customer Reviews</h4>
        {avgRating && (
          <div className="flex items-center gap-1 bg-yellow-50 border border-yellow-200 px-3 py-1 rounded-full">
            <span className="text-yellow-500 font-bold">{avgRating}</span>
            <span className="text-yellow-400">★</span>
            <span className="text-gray-500 text-sm">({reviews.length} reviews)</span>
          </div>
        )}
      </div>

      {/* Review Items */}
      {reviews.length === 0 ? (
        <p className="text-gray-400 text-sm italic">
          No reviews yet. Be the first to review this bike!
        </p>
      ) : (
        <ul className="space-y-3">
          {reviews.map((review) => (
            <li key={review.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
              {/* Reviewer name + date */}
              <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
                <span className="font-semibold text-gray-800 text-sm">👤 {review.userName}</span>
                <span className="text-gray-400 text-xs">
                  {new Date(review.date).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'short', day: 'numeric',
                  })}
                </span>
              </div>

              {/* Stars */}
              <RatingStars rating={review.rating} readOnly size="sm" />

              {/* Comment */}
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                {review.comment}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
