/**
 * availabilityUtils.js — Functions to check if a bike is available
 * on given dates, using existing bookings.
 */

/**
 * getBookedDateRanges — extracts start/end date pairs from active bookings.
 * @param {Array} bookings  - bookings for a specific bike
 * @returns {Array<{start: Date, end: Date}>}
 */
export const getBookedDateRanges = (bookings) => {
  return bookings
    .filter((b) => b.status === 'active')
    .map((b) => ({
      start: new Date(b.startDate),
      end:   new Date(b.endDate),
    }))
}

/**
 * isDateRangeAvailable — checks if a desired date range overlaps
 * with any existing booking.
 *
 * Returns true  if the bike IS available for the requested dates.
 * Returns false if there is a conflict.
 *
 * Overlap logic: two ranges [A,B] and [C,D] overlap when A <= D && C <= B.
 *
 * @param {Array}  bookings  - active bookings for the bike
 * @param {string} startDate - desired start 'YYYY-MM-DD'
 * @param {string} endDate   - desired end   'YYYY-MM-DD'
 */
export const isDateRangeAvailable = (bookings, startDate, endDate) => {
  if (!startDate || !endDate) return true

  const desiredStart = new Date(startDate)
  const desiredEnd   = new Date(endDate)

  const bookedRanges = getBookedDateRanges(bookings)

  for (const range of bookedRanges) {
    // Check for overlap
    if (desiredStart <= range.end && range.start <= desiredEnd) {
      return false // conflict found
    }
  }
  return true // no conflicts
}

/**
 * isDateDisabled — determines if a single calendar date falls within
 * any booked range. Used to disable dates in the date picker.
 *
 * @param {Date}   date     - the date to check
 * @param {Array}  bookings - active bookings for the bike
 * @returns {boolean}
 */
export const isDateDisabled = (date, bookings) => {
  const bookedRanges = getBookedDateRanges(bookings)
  return bookedRanges.some(
    (range) => date >= range.start && date <= range.end
  )
}

/**
 * formatDate — formats a date string for display.
 * '2024-06-15' → 'Jun 15, 2024'
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year:  'numeric',
    month: 'short',
    day:   'numeric',
  })
}

/**
 * getTodayString — returns today's date as 'YYYY-MM-DD'.
 * Useful for setting the min date on date inputs.
 */
export const getTodayString = () => {
  const today = new Date()
  return today.toISOString().split('T')[0]
}
