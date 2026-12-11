// Unit tests for ProtectedRoute: redirect, forbidden view and admin pass-through.
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import ProtectedRoute from '../../src/routes/ProtectedRoute';
import { useAuth } from '../../src/context/AuthContext';

jest.mock('../../src/context/AuthContext', () => ({ useAuth: jest.fn() }));

function LoginProbe() {
  const location = useLocation();

  return <div>login from {location.state?.from?.pathname}</div>;
}

function renderRoute(initialEntry, roles) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/staff/login" element={<LoginProbe />} />
        <Route
          path="/staff/users"
          element={
            <ProtectedRoute roles={roles}>
              <div>Secret staff area</div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProtectedRoute', () => {
  it('redirects anonymous users to the login page with state.from', () => {
    useAuth.mockReturnValue({ status: 'anonymous', user: null });

    renderRoute('/staff/users', ['admin']);

    expect(screen.getByText(/login from \/staff\/users/i)).toBeInTheDocument();
  });

  it('shows the forbidden view for a receptionist on an admin route', () => {
    useAuth.mockReturnValue({ status: 'authenticated', user: { role: 'receptionist' } });

    renderRoute('/staff/users', ['admin']);

    expect(screen.getByText(/access denied/i)).toBeInTheDocument();
    expect(screen.queryByText('Secret staff area')).not.toBeInTheDocument();
  });

  it('lets an admin through', () => {
    useAuth.mockReturnValue({ status: 'authenticated', user: { role: 'admin' } });

    renderRoute('/staff/users', ['admin']);

    expect(screen.getByText('Secret staff area')).toBeInTheDocument();
  });

  it('shows a full-page skeleton while the session loads', () => {
    useAuth.mockReturnValue({ status: 'loading', user: null });

    renderRoute('/staff/users', ['admin']);

    expect(screen.getByLabelText('Loading page')).toBeInTheDocument();
  });
});
