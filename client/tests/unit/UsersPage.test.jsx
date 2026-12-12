// Tests for the Users page: listing, delete confirmation, self-protection and
// surfacing server errors as a toast.
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import UsersPage from '../../src/pages/staff/UsersPage';
import { useAuth } from '../../src/context/AuthContext';
import { useToast } from '../../src/context/ToastContext';
import * as usersApi from '../../src/services/usersApi';
import { ApiError } from '../../src/services/apiClient';

jest.mock('../../src/context/AuthContext', () => ({ useAuth: jest.fn() }));
jest.mock('../../src/context/ToastContext', () => ({ useToast: jest.fn() }));
jest.mock('../../src/services/usersApi');

const toast = { success: jest.fn(), error: jest.fn(), info: jest.fn() };
const admin = { id: 'u1', name: 'Ada Admin', role: 'admin' };

const users = [
  {
    id: 'u1',
    name: 'Ada Admin',
    email: 'ada@example.com',
    role: 'admin',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'u2',
    name: 'Rita Reception',
    email: 'rita@example.com',
    role: 'receptionist',
    createdAt: '2026-01-02T00:00:00.000Z',
  },
];

function renderPage() {
  return render(
    <MemoryRouter>
      <UsersPage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  usersApi.listUsers.mockReset();
  usersApi.removeUser.mockReset();
  usersApi.createUser.mockReset();
  usersApi.updateUser.mockReset();
  toast.success.mockReset();
  toast.error.mockReset();
  toast.info.mockReset();
  useAuth.mockReturnValue({ user: admin, token: 'test-token', status: 'authenticated' });
  useToast.mockReturnValue(toast);
  usersApi.listUsers.mockResolvedValue({
    data: users,
    page: 1,
    limit: 10,
    total: 2,
    totalPages: 1,
  });
});

describe('UsersPage', () => {
  it('renders the rows returned by usersApi', async () => {
    renderPage();

    expect(await screen.findByText('Ada Admin')).toBeInTheDocument();
    expect(screen.getByText('Rita Reception')).toBeInTheDocument();
    expect(screen.getByText('rita@example.com')).toBeInTheDocument();
  });

  it('disables deleting your own row', async () => {
    renderPage();

    const ownDelete = await screen.findByRole('button', { name: /delete ada admin/i });

    expect(ownDelete).toBeDisabled();
  });

  it('requires confirmation before deleting another user', async () => {
    usersApi.removeUser.mockResolvedValue(null);
    const user = userEvent.setup();
    renderPage();

    await user.click(await screen.findByRole('button', { name: /delete rita reception/i }));

    expect(screen.getByText(/delete staff account/i)).toBeInTheDocument();
    expect(usersApi.removeUser).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /^delete$/i }));

    await waitFor(() => expect(usersApi.removeUser).toHaveBeenCalledWith('u2', 'test-token'));
  });

  it('cancels a delete without calling the API', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(await screen.findByRole('button', { name: /delete rita reception/i }));
    await user.click(screen.getByRole('button', { name: /cancel/i }));

    expect(usersApi.removeUser).not.toHaveBeenCalled();
  });

  it('shows a server error as a toast when delete fails', async () => {
    usersApi.removeUser.mockRejectedValue(
      new ApiError(409, 'LAST_ADMIN', 'The last admin cannot be deleted'),
    );
    const user = userEvent.setup();
    renderPage();

    await user.click(await screen.findByRole('button', { name: /delete rita reception/i }));
    await user.click(screen.getByRole('button', { name: /^delete$/i }));

    await waitFor(() =>
      expect(toast.error).toHaveBeenCalledWith('The last admin cannot be deleted'),
    );
  });
});
