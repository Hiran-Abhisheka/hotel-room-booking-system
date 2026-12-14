// Unit tests for the auth session: login stores it, logout clears it and an
// expired token found in sessionStorage is discarded on load.
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '../../src/context/AuthContext';
import { login as apiLogin } from '../../src/services/authApi';

jest.mock('../../src/services/authApi');

function base64Url(value) {
  return btoa(value).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function makeToken(secondsFromNow) {
  const payload = {
    sub: 'user-1',
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + secondsFromNow,
  };
  return `${base64Url(JSON.stringify({ alg: 'HS256' }))}.${base64Url(
    JSON.stringify(payload),
  )}.signature`;
}

function Probe() {
  const { status, user, login, logout } = useAuth();

  return (
    <div>
      <span data-testid="status">{status}</span>
      <span data-testid="user">{user ? user.name : ''}</span>
      <button onClick={() => login('admin@example.com', 'password123')}>login</button>
      <button onClick={logout}>logout</button>
    </div>
  );
}

beforeEach(() => {
  sessionStorage.clear();
  apiLogin.mockReset();
});

describe('AuthContext', () => {
  it('logs in and stores the session in sessionStorage', async () => {
    const token = makeToken(3600);
    const user = { id: 'user-1', name: 'Ada', role: 'admin' };
    apiLogin.mockResolvedValue({ token, user });

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    fireEvent.click(screen.getByText('login'));

    await waitFor(() => expect(screen.getByTestId('status')).toHaveTextContent('authenticated'));
    expect(screen.getByTestId('user')).toHaveTextContent('Ada');
    expect(JSON.parse(sessionStorage.getItem('hotel.auth'))).toEqual({ token, user });
  });

  it('clears the session on logout', async () => {
    const token = makeToken(3600);
    const user = { id: 'user-1', name: 'Ada', role: 'admin' };
    sessionStorage.setItem('hotel.auth', JSON.stringify({ token, user }));

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    await waitFor(() => expect(screen.getByTestId('status')).toHaveTextContent('authenticated'));

    fireEvent.click(screen.getByText('logout'));

    expect(screen.getByTestId('status')).toHaveTextContent('anonymous');
    expect(sessionStorage.getItem('hotel.auth')).toBeNull();
  });

  it('ignores an expired stored token on load', () => {
    const token = makeToken(-60);
    const user = { id: 'user-1', name: 'Ada', role: 'admin' };
    sessionStorage.setItem('hotel.auth', JSON.stringify({ token, user }));

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    expect(screen.getByTestId('status')).toHaveTextContent('anonymous');
    expect(sessionStorage.getItem('hotel.auth')).toBeNull();
  });
});
