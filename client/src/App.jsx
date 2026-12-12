// Application routes and providers. The public site and the staff portal share
// the theme and toast providers but have separate layouts.
import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { ROLES } from './constants/roles';
import PublicLayout from './components/layout/PublicLayout';
import StaffLayout from './components/layout/StaffLayout';
import ScrollToTop from './components/layout/ScrollToTop';
import ProtectedRoute from './routes/ProtectedRoute';
import ToastViewport from './components/ui/ToastViewport';
import LandingPage from './pages/public/LandingPage';
import RoomsPage from './pages/public/RoomsPage';
import RoomDetailPage from './pages/public/RoomDetailPage';
import BookingConfirmationPage from './pages/public/BookingConfirmationPage';
import StatusPage from './pages/public/StatusPage';
import NotFoundPage from './pages/public/NotFoundPage';
import StaffLoginPage from './pages/staff/StaffLoginPage';
import StaffDashboardPage from './pages/staff/StaffDashboardPage';
import StaffBookingsPage from './pages/staff/StaffBookingsPage';
import UsersPage from './pages/staff/UsersPage';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<LandingPage />} />
              <Route path="/rooms" element={<RoomsPage />} />
              <Route path="/rooms/:slug" element={<RoomDetailPage />} />
              <Route path="/booking/confirmation" element={<BookingConfirmationPage />} />
              <Route path="/status" element={<StatusPage />} />
            </Route>

            <Route path="/staff/login" element={<StaffLoginPage />} />

            <Route
              path="/staff"
              element={
                <ProtectedRoute>
                  <StaffLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<StaffDashboardPage />} />
              <Route path="bookings" element={<StaffBookingsPage />} />
              <Route
                path="users"
                element={
                  <ProtectedRoute roles={[ROLES.ADMIN]}>
                    <UsersPage />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <ToastViewport />
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
