import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Navbar.jsx — Top navigation bar shown on every page.
 *
 * Features:
 *  - Brand logo/name linking to home
 *  - Navigation links
 *  - Login/Logout button based on auth state
 *  - Mobile hamburger menu
 */
export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight hover:text-blue-200 transition-colors">
          🏍️ BikeRent
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/"            className="hover:text-blue-200 transition-colors">Home</Link>
          <Link to="/bikes"       className="hover:text-blue-200 transition-colors">All Bikes</Link>
          {user && (
            <Link to="/my-bookings" className="hover:text-blue-200 transition-colors">My Bookings</Link>
          )}
        </div>

        {/* Auth Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-blue-200 text-sm">👤 {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-white text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login"
                className="hover:text-blue-200 text-sm transition-colors">
                Login
              </Link>
              <Link to="/register"
                className="bg-white text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-100 transition-colors">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden p-2 rounded focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium animate-fade-in">
          <Link to="/"            onClick={closeMenu} className="py-1 hover:text-blue-200">Home</Link>
          <Link to="/bikes"       onClick={closeMenu} className="py-1 hover:text-blue-200">All Bikes</Link>
          {user && (
            <Link to="/my-bookings" onClick={closeMenu} className="py-1 hover:text-blue-200">My Bookings</Link>
          )}
          <hr className="border-blue-600" />
          {user ? (
            <>
              <span className="text-blue-300">👤 {user.name}</span>
              <button onClick={handleLogout} className="text-left text-red-300 hover:text-red-200">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    onClick={closeMenu} className="py-1 hover:text-blue-200">Login</Link>
              <Link to="/register" onClick={closeMenu} className="py-1 hover:text-blue-200">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
