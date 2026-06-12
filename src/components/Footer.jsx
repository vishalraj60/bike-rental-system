import { Link } from 'react-router-dom'

/**
 * Footer.jsx — Simple footer with links and copyright.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand Column */}
          <div>
            <h3 className="text-white text-lg font-bold mb-2">🏍️ BikeRent</h3>
            <p className="text-sm text-gray-400">
              Rent premium sport motorcycles at affordable prices. KTM Duke 390,
              Bajaj Pulsar NS200 &amp; NS400Z — available daily.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/"            className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/bikes"       className="hover:text-blue-400 transition-colors">Browse Bikes</Link></li>
              <li><Link to="/my-bookings" className="hover:text-blue-400 transition-colors">My Bookings</Link></li>
              <li><Link to="/login"       className="hover:text-blue-400 transition-colors">Login</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 support@bikerent.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 123 Pedal Street, Cycle City</li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-700 my-6" />
        <p className="text-center text-gray-500 text-sm">
          © {currentYear} BikeRent. All rights reserved. Made with ❤️ for college portfolio.
        </p>
      </div>
    </footer>
  )
}
