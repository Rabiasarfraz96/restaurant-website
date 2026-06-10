import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Navbar from './components/layout/Navbar'
import ProtectedRoute from './components/layout/ProtectedRoute'

import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import ReservationPage from './pages/ReservationPage'
import DeliveryPage from './pages/DeliveryPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'

import DashboardLayout from './pages/dashboard/DashboardLayout'
import DashOverview from './pages/dashboard/DashOverview'
import DashOrders from './pages/dashboard/DashOrders'
import DashReservations from './pages/dashboard/DashReservations'
import DashMenu from './pages/dashboard/DashMenu'
import DashSettings from './pages/dashboard/DashSettings'

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          {/* Public site */}
          <Route element={<PublicLayout />}>
            <Route path="/"            element={<HomePage />} />
            <Route path="/menu"        element={<MenuPage />} />
            <Route path="/reservations" element={<ReservationPage />} />
            <Route path="/delivery"    element={<DeliveryPage />} />
            <Route path="/contact"     element={<ContactPage />} />
          </Route>

          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />

          {/* Admin dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index                  element={<DashOverview />} />
            <Route path="orders"          element={<DashOrders />} />
            <Route path="reservations"    element={<DashReservations />} />
            <Route path="menu"            element={<DashMenu />} />
            <Route path="settings"        element={<DashSettings />} />
          </Route>
        </Routes>
      </CartProvider>
    </AuthProvider>
  )
}

// Wrap public pages with shared Navbar
import { Outlet } from 'react-router-dom'
function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}
