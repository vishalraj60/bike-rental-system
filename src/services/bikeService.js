import { bikes } from '../data/bikes'

/**
 * bikeService.js — Helper functions to work with the bike data.
 *
 * In a real app, these would make API calls.
 * Here, they just filter the local mock data array.
 */

/**
 * getAllBikes — returns the full list of bikes.
 */
export const getAllBikes = () => bikes

/**
 * getBikeById — finds a single bike by its id.
 * Returns the bike object or undefined if not found.
 */
export const getBikeById = (id) => bikes.find((b) => b.id === Number(id))

/**
 * searchBikes — filters bikes by name (case-insensitive substring match).
 */
export const searchBikes = (query) => {
  if (!query) return bikes
  const q = query.toLowerCase()
  return bikes.filter((b) => b.name.toLowerCase().includes(q))
}

/**
 * filterByCategory — returns bikes that match the given category.
 * Pass 'All' to return every bike.
 */
export const filterByCategory = (category) => {
  if (!category || category === 'All') return bikes
  return bikes.filter((b) => b.category === category)
}

/**
 * searchAndFilter — combines name search AND category filter.
 * Used by the Bikes listing page.
 */
export const searchAndFilter = (query, category) => {
  let result = bikes

  if (query) {
    const q = query.toLowerCase()
    result = result.filter((b) => b.name.toLowerCase().includes(q))
  }

  if (category && category !== 'All') {
    result = result.filter((b) => b.category === category)
  }

  return result
}

/**
 * getFeaturedBikes — returns the first 3 bikes to show on the Home page.
 */
export const getFeaturedBikes = () => bikes.slice(0, 3)
