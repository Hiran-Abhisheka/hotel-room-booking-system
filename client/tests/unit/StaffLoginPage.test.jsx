// Tests for the staff login page: a server 401 message and a successful redirect.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import StaffLoginPage from '../../src/pages/staff/StaffLoginPage';
import { useAuth } from '../../src/context/AuthContext';
import { ApiError } from '../../src/services/apiClient';

jest.mock('../../src/context/AuthContext', () => ({ useAuth: jest.fn() }));

function renderLogin(initialEntry = '/staff/login') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/staff/login" element={<StaffLoginPage />} />
        <Route path="/staff" element={<div>Staff dashboard</div>} />
        <Route path="/staff/users" element={<div>Users destination</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('StaffLoginPage', () => {
  it('shows the server message when credentials are rejected', async () => {
    const login = jest
      .fn()
      .mockRejectedValue(new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password'));
    useAuth.mockReturnValue({ login, status: 'anonymous', user: null });
    const user = userEvent.setup();

    renderLogin();

    await user.type(screen.getByLabelText(/email/i), 'admin@example.com');
    await user.type(screen.getByLabelText(/^password/i), 'wrong-password');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/invalid email or password/i);
  });

  it('navigates to state.from after a successful login', async () => {
    const login = jest.fn().mockResolvedValue({ user: { id: '1', role: 'admin' } });
    useAuth.mockReturnValue({ login, status: 'anonymous', user: null });
    const user = userEvent.setup();

    renderLogin({ pathname: '/staff/login', state: { from: { pathname: '/staff/users' } } });

    await user.type(screen.getByLabelText(/email/i), 'admin@example.com');
    await user.type(screen.getByLabelText(/^password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText('Users destination')).toBeInTheDocument();
  });
});
