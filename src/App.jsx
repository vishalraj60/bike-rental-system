import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Bikes from './pages/Bikes'
import BikeDetails from './pages/BikeDetails'
import Booking from './pages/Booking'
import MyBookings from './pages/MyBookings'
import Login from './pages/Login'
import Register from './pages/Register'

/**
 * App.jsx — Root component that defines all the routes.
 * Each route maps a URL path to a page component.
 */
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation bar shown on every page */}
      <Navbar />

      {/* Main content area — grows to fill the screen */}
      <main className="flex-grow">
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/bikes"          element={<Bikes />} />
          <Route path="/bikes/:id"      element={<BikeDetails />} />
          <Route path="/booking/:id"    element={<Booking />} />
          <Route path="/my-bookings"    element={<MyBookings />} />
          <Route path="/login"          element={<Login />} />
          <Route path="/register"       element={<Register />} />
        </Routes>
      </main>

      {/* Footer shown on every page */}
      <Footer />
    </div>
  )
}

export default App
