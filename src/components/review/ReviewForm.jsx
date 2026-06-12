import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import RatingStars from './RatingStars'

/**
 * ReviewForm.jsx — Form for submitting a bike review.
 *
 * Saves reviews to localStorage under 'bikerent_reviews'.
 * Each review: { id, bikeId, userId, userName, rating, comment, date }
 *
 * Props:
 *  - bikeId    : the bike being reviewed
 *  - onSubmit  : callback called after a review is saved (to refresh list)
 */
export default function ReviewForm({ bikeId, onSubmit }) {
  const { user } = useAuth()
  const [rating, setRating]   = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!user) {
      setError('Please login to write a review.')
      return
    }
    if (rating === 0) {
      setError('Please select a star rating.')
      return
    }
    if (comment.trim().length < 10) {
      setError('Review must be at least 10 characters.')
      return
    }

    // Build review object
    const newReview = {
      id:       Date.now(),
      bikeId:   bikeId,
      userId:   user.id,
      userName: user.name,
      rating,
      comment:  comment.trim(),
      date:     new Date().toISOString(),
    }

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('bikerent_reviews') || '[]')
    existing.push(newReview)
    localStorage.setItem('bikerent_reviews', JSON.stringify(existing))

    // Reset form
    setRating(0)
    setComment('')
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)

    // Notify parent to refresh review list
    if (onSubmit) onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="bg-blue-50 border border-blue-100 rounded-xl p-5">
      <h4 className="font-bold text-gray-800 mb-3 text-lg">Write a Review</h4>

      {/* Star Picker */}
      <div className="mb-3">
        <p className="text-sm text-gray-600 mb-1">Your Rating</p>
        <RatingStars rating={rating} onRate={setRating} size="lg" />
      </div>

      {/* Comment Textarea */}
      <textarea
        id="review-comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience with this bike..."
        rows={3}
        className="w-full border border-gray-200 rounded-lg p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
      />

      {/* Error / Success Messages */}
      {error   && <p className="text-red-500 text-sm mt-2">{error}</p>}
      {success && <p className="text-green-600 text-sm mt-2 font-medium">✓ Review submitted!</p>}

      {/* Submit Button */}
      <button
        type="submit"
        className="mt-3 bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
      >
        Submit Review
      </button>

      {/* Login prompt if not authenticated */}
      {!user && (
        <p className="text-gray-400 text-xs mt-2">
          You must be logged in to leave a review.
        </p>
      )}
    </form>
  )
}
