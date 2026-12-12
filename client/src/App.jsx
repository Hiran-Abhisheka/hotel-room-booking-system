// Application routes and providers. Public pages load eagerly; the internal
// styleguide and staff portal routes are code-split via React.lazy.
import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { ROLES } from './constants/roles';
import PublicLayout from './components/layout/PublicLayout';
import StaffLayout from './components/layout/StaffLayout';
import ScrollToTop from './components/layout/ScrollToTop';
import ProtectedRoute from './routes/ProtectedRoute';
import Spinner from './components/ui/Spinner';
import ToastViewport from './components/ui/ToastViewport';
import LandingPage from './pages/public/LandingPage';
import RoomsPage from './pages/public/RoomsPage';
import RoomDetailPage from './pages/public/RoomDetailPage';
import BookingConfirmationPage from './pages/public/BookingConfirmationPage';
import StatusPage from './pages/public/StatusPage';
import NotFoundPage from './pages/public/NotFoundPage';

const StyleguidePage = lazy(() => import('./pages/public/StyleguidePage'));
const StaffLoginPage = lazy(() => import('./pages/staff/StaffLoginPage'));
const StaffDashboardPage = lazy(() => import('./pages/staff/StaffDashboardPage'));
const StaffBookingsPage = lazy(() => import('./pages/staff/StaffBookingsPage'));
const UsersPage = lazy(() => import('./pages/staff/UsersPage'));

function RouteLoader() {
  return (
    <div className="route-loader">
      <Spinner size="lg" label="Loading page" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <ScrollToTop />
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route index element={<LandingPage />} />
                <Route path="/rooms" element={<RoomsPage />} />
                <Route path="/rooms/:slug" element={<RoomDetailPage />} />
                <Route path="/booking/confirmation" element={<BookingConfirmationPage />} />
                <Route path="/status" element={<StatusPage />} />
                <Route path="/styleguide" element={<StyleguidePage />} />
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
          </Suspense>
          <ToastViewport />
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
