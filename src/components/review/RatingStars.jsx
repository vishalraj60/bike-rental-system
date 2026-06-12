/**
 * RatingStars.jsx — Renders 1-5 stars for displaying OR selecting a rating.
 *
 * Two modes:
 *  1. Display mode (readOnly=true): shows filled/empty stars.
 *  2. Interactive mode (readOnly=false): user can hover/click to pick a rating.
 *
 * Props:
 *  - rating    : current rating value (1–5)
 *  - onRate    : callback(value) — called when user clicks a star (interactive mode)
 *  - readOnly  : boolean (default false)
 *  - size      : 'sm' | 'md' | 'lg' (controls star size)
 */
export default function RatingStars({ rating = 0, onRate, readOnly = false, size = 'md' }) {
  const sizeClass = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-3xl',
  }[size] || 'text-xl'

  return (
    <div className="flex gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onRate && onRate(star)}
          className={`${sizeClass} transition-transform ${
            readOnly
              ? 'cursor-default'
              : 'cursor-pointer hover:scale-125'
          }`}
          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
        >
          {/* Filled star if star ≤ rating, else empty */}
          <span className={star <= rating ? 'text-yellow-400' : 'text-gray-300'}>
            ★
          </span>
        </button>
      ))}
    </div>
  )
}
