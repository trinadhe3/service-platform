import { AnimatePresence } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import AdminRoute from "@/components/routes/AdminRoute";
import ProtectedRoute from "@/components/routes/ProtectedRoute";
import ProviderRoute from "@/components/routes/ProviderRoute";
import BookingSuccess from "@/pages/BookingSuccess";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import MyBookings from "@/pages/MyBookings";
import OAuth2Callback from "@/pages/OAuth2Callback";
import PaymentPage from "@/pages/PaymentPage";
import Profile from "@/pages/Profile";
import Register from "@/pages/Register";
import ServiceDetail from "@/pages/ServiceDetail";
import Services from "@/pages/Services";
import AdminBookings from "@/pages/admin/AdminBookings";
import AdminCoupons from "@/pages/admin/AdminCoupons";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminOverview from "@/pages/admin/AdminOverview";
import AdminProviders from "@/pages/admin/AdminProviders";
import AdminServices from "@/pages/admin/AdminServices";
import AdminUsers from "@/pages/admin/AdminUsers";
import ProviderBookings from "@/pages/provider/ProviderBookings";
import ProviderCalendar from "@/pages/provider/ProviderCalendar";
import ProviderEarnings from "@/pages/provider/ProviderEarnings";
import ProviderLayout from "@/pages/provider/ProviderLayout";
import ProviderOverview from "@/pages/provider/ProviderOverview";

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/oauth2/callback" element={<OAuth2Callback />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/payment/:bookingId" element={<PaymentPage />} />
            <Route path="/booking-success/:bookingId" element={<BookingSuccess />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/bookings" element={<MyBookings />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/overview" replace />} />
                <Route path="overview" element={<AdminOverview />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="providers" element={<AdminProviders />} />
                <Route path="coupons" element={<AdminCoupons />} />
              </Route>
            </Route>

            <Route element={<ProviderRoute />}>
              <Route path="/provider" element={<ProviderLayout />}>
                <Route index element={<Navigate to="/provider/overview" replace />} />
                <Route path="overview" element={<ProviderOverview />} />
                <Route path="bookings" element={<ProviderBookings />} />
                <Route path="calendar" element={<ProviderCalendar />} />
                <Route path="earnings" element={<ProviderEarnings />} />
              </Route>
            </Route>
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
