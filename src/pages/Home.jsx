import { Link } from 'react-router-dom'
import BikeCard from '../components/BikeCard'
import { getFeaturedBikes } from '../services/bikeService'

/**
 * Home.jsx — Landing page of the app.
 *
 * Sections:
 *  1. Hero — big banner with CTA
 *  2. Featured Bikes — top 3 bikes from mock data
 *  3. Why Choose Us — simple feature highlights
 */
export default function Home() {
  const featuredBikes = getFeaturedBikes()

  return (
    <div className="animate-fade-in">

      {/* ── HERO SECTION ─────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-5 leading-tight drop-shadow-md">
            🏍️ Ride Hard,<br />
            <span className="text-yellow-300">Ride Fast</span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            Rent premium sport motorcycles at affordable daily rates.
            KTM Duke 390, Bajaj Pulsar NS200, NS400Z — the best bikes, ready for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/bikes"
              id="hero-browse-bikes"
              className="bg-yellow-400 text-blue-900 font-bold px-8 py-3 rounded-full text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Browse Bikes
            </Link>
            <Link
              to="/register"
              className="bg-white/20 text-white border border-white/40 font-bold px-8 py-3 rounded-full text-lg hover:bg-white/30 transition-colors backdrop-blur-sm"
            >
              Join Free
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────── */}
      <section className="bg-blue-800 text-white py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4 text-center">
          {[
          { value: '3',    label: 'Premium Bikes' },
            { value: '200+',  label: 'Happy Riders' },
            { value: '4.7★', label: 'Average Rating' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-extrabold text-yellow-300">{stat.value}</p>
              <p className="text-blue-200 text-sm mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED BIKES ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">Featured Bikes</h2>
          <p className="text-gray-500 mt-2">Our most popular rentals this week</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/bikes"
            className="inline-block border-2 border-blue-600 text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
          >
            View All Bikes →
          </Link>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            Why Choose BikeRent?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '💰', title: 'Best Prices',      desc: 'Affordable daily rates with no hidden fees. Pay only for what you use.' },
              { icon: '🔒', title: 'Secure Booking',   desc: 'Your bookings are safe and stored securely. Easy cancellation anytime.' },
              { icon: '🚴', title: 'Quality Bikes',    desc: 'All bikes are regularly serviced and maintained for a smooth ride.' },
            ].map((feature) => (
              <div key={feature.title} className="bg-white rounded-2xl p-6 shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────── */}
      <section className="bg-blue-600 text-white py-14 px-4 text-center">
        <h2 className="text-3xl font-bold mb-3">Ready to Roll?</h2>
        <p className="text-blue-100 mb-6">Sign up now and get your first booking sorted in minutes.</p>
        <Link
          to="/register"
          className="bg-white text-blue-700 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-colors shadow-md"
        >
          Create Free Account
        </Link>
      </section>
    </div>
  )
}
